import { checkContrast } from "./contrast.ts";
import { makeSignature } from "better-auth/crypto";
import { ownerEmail } from "../lib/owner.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { chromium, type Page, type Request } from "playwright-core";
import { Pool } from "pg";
import { games } from "../lib/games/registry.ts";
import { totkSpoilers } from "../lib/games/fixtures/totk-spoilers.ts";
import { parseImport } from "../lib/games/import-parsers.ts";

const baseURL = process.env.BASE_URL!;
const dbURL = process.env.DATABASE_URL!;
for (const url of [baseURL, dbURL])
  assert.ok(
    ["localhost", "127.0.0.1"].includes(new URL(url).hostname),
    "Use disposable local services only",
  );
const paths = ["/games", ...games.map((g) => "/games/" + g.slug)];
const kingdom = "/games/totk";
const privateValues = /private (journal|plans|sky|dive) 515/;
const studio = async (page: Page, path: string) => {
  const res = await page.goto(path);
  assert.equal(res?.status(), 200);
  await page.locator(".topbar").waitFor();
  await page.waitForLoadState("networkidle");
};
// Keep one response in flight while the user continues editing.
async function holdResponse(page: Page, path: string) {
  const handle = await page.evaluateHandle((url) => {
    const fetch = window.fetch;
    let release!: () => void;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    window.fetch = async (...args) => {
      if (String(args[0]) !== url) return fetch(...args);
      window.fetch = fetch;
      const response = await fetch(...args);
      await gate;
      return response;
    };
    return release;
  }, "/api/games/" + path);
  return () => handle.evaluate((release) => release());
}
const focusWindow = (page: Page) =>
  page.evaluate(() => window.dispatchEvent(new Event("focus")));

async function writes(
  page: Page,
  status: number,
  origin: string | null = baseURL,
) {
  for (const [method, path] of [
    ["PATCH", "botw/progress"],
    ["PATCH", "totk/progress"],
    ["PATCH", "progress"],
    ["POST", "import"],
    ["POST", "oot/reset"],
  ]) {
    const r = await page.request.fetch("/api/games/" + path, {
      method,
      data: {},
      headers: origin === null ? {} : { Origin: origin },
    });
    assert.equal(r.status(), status, path);
  }
}

test("public archive, owner saves and Canvas migration", async (t) => {
  const db = new Pool({ connectionString: dbURL });
  assert.ok(
    !process.env.VERCEL && !process.env.VERCEL_ENV,
    "Local test database only",
  );
  const id = randomUUID();
  const email = randomUUID() + "@example.test";
  t.after(async () => {
    try {
      await db.query("delete from game_progress where updated_by_user_id=$1", [
        id,
      ]);
      await db.query('delete from "user" where id=$1', [id]);
    } finally {
      await db.end();
    }
  });
  assert.equal(
    (await db.query("select count(*) from game_progress")).rows[0].count,
    "0",
    "Requires an empty archive",
  );
  const browser = await chromium.launch({
    channel: "chrome",
    headless: true,
    args: ["--mute-audio"],
  });
  t.after(() => browser.close());
  const errors: string[] = [];
  function observe(page: Page) {
    page.setDefaultTimeout(10000);
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("requestfailed", (request) => {
      const reason = request.failure()?.errorText;
      if (reason !== "net::ERR_ABORTED")
        errors.push(request.url() + " " + reason);
    });
    page.on("response", (response) => {
      if (response.status() >= 400)
        errors.push(response.status() + " " + response.url());
    });
    page.on("console", (m) => {
      if (m.type() === "error" || /hydration|did not match/i.test(m.text()))
        errors.push(m.text());
    });
  }
  async function checkView(
    page: Page,
    mode: string,
    width: number,
    theme: string,
    path: string,
  ) {
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
      mode + path,
    );
    for (const button of await page.locator(".rating-choice button").all()) {
      assert.ok(
        await button.evaluate((element) => {
          const range = document.createRange();
          range.selectNodeContents(element);
          return range.getClientRects().length === 1;
        }),
        "Clear rating should fit on one line",
      );
    }
    if (path === kingdom) {
      const rows = page.locator(
        ".road-spot, .road-step, .road-phase header, .road-meter, .road-exhibit, .road-exhibit li",
      );
      const collisions = await rows.evaluateAll((rows) =>
        rows
          .filter((row) => {
            const boxes = Array.from(row.children, (child) =>
              child.getBoundingClientRect(),
            );
            return boxes.some((a, i) =>
              boxes
                .slice(i + 1)
                .some(
                  (b) =>
                    a.left < b.right &&
                    b.left < a.right &&
                    a.top < b.bottom &&
                    b.top < a.bottom,
                ),
            );
          })
          .map((row) => row.textContent),
      );
      assert.deepEqual(collisions, [], mode + " " + width + " " + theme);
    }
    await checkContrast(page);
    if (process.env.SCREENSHOTS)
      await page.screenshot({
        path:
          process.env.SCREENSHOTS +
          "/" +
          mode +
          "-" +
          width +
          "-" +
          theme +
          "-" +
          path.split("/").pop() +
          ".png",
        fullPage: true,
        scale: "css",
      });
  }
  for (const width of [1280, 390]) {
    const page = await browser.newPage({
      baseURL,
      viewport: { width, height: width === 390 ? 844 : 920 },
      deviceScaleFactor: 2,
    });
    observe(page);
    assert.deepEqual(
      (await (await page.request.get("/api/games/progress")).json()).totk,
      {},
    );
    let polls = 0;
    page.on("request", (r) => {
      if (r.url().endsWith("/api/games/progress")) polls++;
    });
    for (const theme of ["Light", "Dark"]) {
      await studio(page, paths[0]);
      await page.getByLabel("Theme").selectOption(theme);
      for (const path of paths) {
        await studio(page, path);
        assert.equal(
          await page
            .locator("html")
            .evaluate((e) => e.classList.contains("dark")),
          theme === "Dark",
        );
        await page.locator("main.cabinet").waitFor();
        await focusWindow(page);
        assert.equal(
          await page
            .locator("main input,main textarea,.game-bar,.preview-ribbon")
            .count(),
          0,
        );
        assert.doesNotMatch(
          await page.locator("main").innerText(),
          /Import archive|Export|Reset game|Public Read-Only|Quick Targets|Upcoming Missables/i,
        );
        assert.equal(
          await page
            .locator(".atelier-score,.public-verdict,.plate-verdict")
            .count(),
          0,
        );
        await checkView(page, "visitor", width, theme, path);
        if (path === paths[0]) {
          const plates = page.locator(".world-plate");
          assert.equal(await plates.count(), games.length);
          await page.getByText(/4 Worlds · 1,001 Milestones/i).waitFor();
          await page.locator('[data-world="totk"] .playing').waitFor();
          const boxes = await plates.evaluateAll((items) =>
            items.map((item) => item.getBoundingClientRect().toJSON()),
          );
          assert.equal(
            new Set(boxes.map((b) => b.left)).size,
            width === 390 ? 1 : 2,
          );
          assert.equal(
            new Set(boxes.map((b) => b.top)).size,
            width === 390 ? 4 : 2,
          );
          assert.ok(Math.abs(boxes[0].width - boxes[3].width) < 1);
        } else if (path === kingdom) {
          await page.locator("header .playing").waitFor();
          assert.equal(await page.locator(".layer-entry").count(), 13);
          assert.equal(await page.locator(".relic.awaiting").count(), 9);
          assert.equal(
            await page.locator('.topbar a[href="/sign-in"]').count(),
            0,
          );
          await page.locator('footer a[href="/sign-in"]').waitFor();
          assert.doesNotMatch(
            await page.locator("main").innerText(),
            /Notes|Next steps|Import|Export/i,
          );
          // Each exhibit has its own filters; whole cases match a source.
          const shelf = async (group: string, name: string) => {
            await page
              .getByRole("group", { name: group })
              .getByRole("button", { name, exact: true })
              .click();
          };
          for (const [name, cases] of [
            ["Amiibo", 9],
            ["In-Game Only", 35],
            ["All", 44],
          ] as const) {
            await shelf("Armory filter", name);
            assert.equal(await page.locator(".armory .case").count(), cases);
          }
          assert.equal(await page.locator(".armory .piece").count(), 135);
          assert.equal(
            await page.locator(".armory .rank[aria-label]").count(),
            103,
          );
          await shelf("Armory filter", "Collected");
          await page.getByText("The first find will appear here.").waitFor();
          await shelf("Armory filter", "All");
          for (const [name, pieces] of [
            ["Amiibo-Exclusive", 29],
            ["In-Game", 29],
            ["All", 58],
          ] as const) {
            await shelf("Fabric filter", name);
            assert.equal(await page.locator(".fabrics .piece").count(), pieces);
          }
          await page
            .getByText("0 of 58 · In-Game 0/29 · Amiibo-Exclusive 0/29")
            .waitFor();
          assert.equal(await page.locator(".gear-pedestal .case").count(), 7);
          await page.getByText("0 of 51 keepsakes").waitFor();
        } else if (path === paths[1]) {
          assert.equal(await page.locator(".relic").count(), 11);
          for (const name of ["Base", "DLC", "Amiibo", "Maxed ★★★★", "All"]) {
            await page.getByRole("button", { name, exact: true }).click();
            assert.equal(
              await page.locator(".armory section").count(),
              { Base: 21, DLC: 8, Amiibo: 8, "Maxed ★★★★": 0, All: 38 }[name],
            );
          }
          await page.locator(".cookbook summary").first().click();
          await page.locator("details[open] .recipe").first().waitFor();
          await checkContrast(page);
        } else if (path === paths[2]) {
          await page
            .locator(".disciplines")
            .getByText(/Beans planted/)
            .waitFor();
          await page.getByText("7. Beans & Bugs").waitFor();
          assert.equal(await page.locator(".staff span").count(), 8);
          assert.equal(await page.locator(".plots .case").count(), 8);
        } else {
          assert.equal(
            await page
              .locator(".dossier div")
              .filter({ hasText: "Level & Coin" })
              .locator("dd")
              .innerText(),
            "—",
          );
          assert.equal(await page.locator(".vial").count(), 12);
          assert.equal(await page.locator(".chronicle .case").count(), 7);
          assert.equal(
            await page.locator(".quadrants").first().locator(".case").count(),
            4,
          );
        }
      }
    }
    assert.equal(polls, 0);
    await page.evaluate(() => localStorage.setItem("theme", "dark"));
    await page.reload();
    await page.waitForFunction(
      () =>
        document.querySelector<HTMLSelectElement>('[aria-label="Theme"]')
          ?.value === "Dark",
    );
    assert.ok(await page.locator("html.dark").count());
    await page.keyboard.press("Control+k");
    await page.getByLabel("Search the site").fill("Meat Skewer");
    await page
      .getByRole("dialog")
      .getByText("Meat Skewer", { exact: true })
      .first()
      .click();
    await page
      .locator(".catalog-match")
      .getByText("Meat Skewer", { exact: true })
      .waitFor();
    await writes(page, 401);
    await page.close();
  }
  assert.deepEqual(errors, []);

  const ownerContext = await browser.newContext({
    baseURL,
    viewport: { width: 1280, height: 900 },
  });
  const page = await ownerContext.newPage();
  observe(page);
  await page.addInitScript(() => {
    for (const method of ["getItem", "setItem"] as const) {
      const original = Storage.prototype[method];
      Object.defineProperty(Storage.prototype, method, {
        value(this: Storage, ...args: string[]) {
          if (args[0] === "theme") throw new DOMException("Storage blocked");
          return Reflect.apply(original, this, args);
        },
      });
    }
  });
  await studio(page, paths[0]);
  assert.equal(await page.getByLabel("Theme").inputValue(), "System");
  await page.getByLabel("Theme").selectOption("Dark");
  await page.locator("html.dark").waitFor();
  for (const address of [email, ownerEmail]) {
    const created = await page.request.post("/api/auth/sign-up/email", {
      headers: { Origin: baseURL },
      data: { email: address, password: randomUUID(), name: "Archive test" },
    });
    assert.ok(
      [400, 403, 404].includes(created.status()),
      String(created.status()),
    );
  }

  // Real Better Auth sessions, seeded only in the loopback test database.
  // No test route, provider or credential in the deployed application.
  await db.query(
    `insert into "user" (id,name,email,role,email_verified) values ($1,'Archive test',$2,'owner',true)`,
    [id, ownerEmail],
  );
  // A live owner row is required to catch reset emails and token creation.
  const reset = await page.request.post("/api/auth/request-password-reset", {
    headers: { Origin: baseURL },
    data: { email: ownerEmail },
  });
  assert.equal(reset.status(), 400);
  assert.equal((await reset.json()).code, "RESET_PASSWORD_DISABLED");
  assert.equal(
    (
      await db.query(
        "select id from verification where identifier like 'reset-password:%'",
      )
    ).rowCount,
    0,
  );
  const redeem = await page.request.post("/api/auth/reset-password", {
    headers: { Origin: baseURL },
    data: { token: randomUUID(), newPassword: randomUUID() },
  });
  assert.equal(redeem.status(), 404);
  await db.query('update "user" set email=$1 where id=$2', [email, id]);

  const token = randomUUID();
  await db.query(
    `insert into "session" (id,token,user_id,expires_at,updated_at) values ($1,$2,$3,now()+interval '1 hour',now())`,
    [randomUUID(), token, id],
  );
  const signature = await makeSignature(token, process.env.BETTER_AUTH_SECRET!);
  await page.context().addCookies([
    {
      url: baseURL,
      name: "better-auth.session_token",
      value: encodeURIComponent(token + "." + signature),
      httpOnly: true,
    },
  ]);
  await writes(page, 403);
  await db.query('update "user" set email=$1 where id=$2', [ownerEmail, id]);
  await writes(page, 403, null);
  await writes(page, 403, "https://other.example");
  await studio(page, paths[1]);
  await page.locator('.topbar a[href="/account"]').waitFor();
  await page.getByText("Owner · Synced").waitFor();
  assert.equal(new URL(page.url()).pathname, paths[1]);
  const clickSave = async (
    name: string,
    role: "button" | "checkbox" = "button",
  ) => {
    const response = page.waitForResponse(
      (r) => r.url().includes("/api/games/") && r.request().method() !== "GET",
    );
    await page.getByRole(role, { name, exact: true }).first().click();
    assert.equal((await response).status(), 200, name);
    await page.getByText("Owner · Synced").waitFor();
  };
  await studio(page, paths[1]);
  const synced = page.getByText("Owner · Synced");
  await page.route(
    "**/api/games/progress",
    (route) =>
      route.fulfill({
        headers: { "X-Archive-Access": "owner" },
        body: "invalid",
      }),
    { times: 1 },
  );
  await focusWindow(page);
  await page.getByText("Sync error").waitFor();
  await focusWindow(page);
  await synced.waitFor();
  const releaseRefresh = await holdResponse(page, "progress");
  const stale = page.waitForResponse("**/api/games/progress");
  await focusWindow(page);
  await stale;
  const releaseSave = await holdResponse(page, "botw/progress");
  const shirt = page.getByRole("checkbox", { name: "Old Shirt", exact: true });
  const trousers = page.getByRole("checkbox", {
    name: "Well-Worn Trousers",
    exact: true,
  });
  try {
    await shirt.check();
    assert.ok(await trousers.isEnabled());
    await trousers.check();
    assert.ok(await shirt.isChecked());
  } finally {
    await releaseSave();
  }
  await synced.waitFor();
  await releaseRefresh();
  await page.evaluate(
    () =>
      new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      ),
  );
  assert.ok(await shirt.isChecked());
  assert.ok(await trousers.isChecked());
  await page.reload();
  await shirt.waitFor();
  assert.ok(await shirt.isChecked());
  assert.ok(await trousers.isChecked());
  await page.getByText("★ Upgrades", { exact: false }).first().click();
  await clickSave("Hylian Hood ★3");
  await page.reload();
  await page.getByText(/3 \/ 280/).waitFor();
  await studio(page, paths[2] + "?tab=song");
  await clickSave("L");
  await clickSave("A");
  await page.reload();
  await page.getByText(/L A –/).waitFor();
  await studio(page, paths[3] + "?tab=gwent");
  await clickSave("Increase Blue Stripes Commando");
  await page.reload();
  await page.getByText("1/3", { exact: true }).first().waitFor();
  await studio(page, paths[2]);
  await clickSave("Increase Gold Skulltulas");
  await clickSave("Bean", "checkbox");
  await clickSave("Bugs", "checkbox");
  await studio(page, paths[3] + "?tab=loot");
  const region = page.getByLabel("Region", { exact: true });
  await region.fill("Novigrad");
  await page.locator(".entry input[type=checkbox]").first().check();
  await synced.waitFor();
  assert.equal(await region.inputValue(), "Novigrad");
  const otherDevice = await page.request.patch(
    "/api/games/witcher-3/progress",
    {
      headers: { Origin: baseURL },
      data: { Level: 7 },
    },
  );
  assert.equal(otherDevice.status(), 200);
  await focusWindow(page);
  await page.waitForFunction(
    () =>
      document.querySelector<HTMLInputElement>('[name="Level"]')?.value === "7",
  );
  assert.equal(await region.inputValue(), "Novigrad");
  const snapshot = page.waitForRequest("**/api/games/witcher-3/progress");
  await clickSave("Save snapshot");
  assert.deepEqual((await snapshot).postDataJSON(), { Region: "Novigrad" });
  await page.getByLabel("Notes", { exact: true }).fill("private journal 515");
  await page
    .getByLabel("Next steps", { exact: true })
    .fill("private plans 515");
  await clickSave("Save snapshot");
  await studio(page, kingdom);
  for (const data of [
    { "road:hestu": 2 },
    { "road:fairy-kaysa": "1" },
    { "road:unknown": true },
    { shrines: 153 },
    { "tear:13": 1 },
    { "star:glide-mask": 5 },
    { "star:majoras-mask": 1 },
    { "star:fabric:pixel": 1 },
    { "fabric:unknown": 1 },
    { rating: 9.1 },
    { review: "x".repeat(281) },
  ]) {
    const invalid = await page.request.patch("/api/games/totk/progress", {
      headers: { Origin: baseURL },
      data,
    });
    assert.equal(invalid.status(), 400);
  }
  const invalidRoad = await page.request.patch("/api/games/progress", {
    headers: { Origin: baseURL, "X-Game-Slug": "totk" },
    data: { "road:gazette": "false" },
  });
  assert.equal(invalidRoad.status(), 400);
  const tabs = page.locator(".seg");
  const current = page.locator(".seg-item.on");
  const spotlight = page.locator(".road-spot h2");
  const phaseNumbers = page.locator(".road-number");
  const island = page.getByRole("checkbox", {
    name: "Great Sky Island",
    exact: true,
  });
  assert.match(await current.innerText(), /Progression Journey/);
  assert.equal(await phaseNumbers.count(), 7);
  assert.equal(await spotlight.innerText(), "Great Sky Island");
  assert.match(
    await island.evaluate(
      (el) =>
        document.getElementById(el.getAttribute("aria-describedby")!)!
          .innerText,
    ),
    /four shrines/,
  );
  const journeyWrites: unknown[] = [];
  const recordStep = (req: Request) => {
    if (req.method() === "PATCH" && req.url().endsWith("/api/games/progress"))
      journeyWrites.push(req.postDataJSON());
  };
  page.on("request", recordStep);
  const stepSaved = page.waitForResponse("**/api/games/progress");
  await page
    .getByRole("button", { name: "Mark Great Sky Island done" })
    .dblclick();
  assert.equal((await stepSaved).status(), 200);
  await synced.waitFor();
  page.off("request", recordStep);
  assert.deepEqual(journeyWrites, [{ "great-sky-island": 1 }]);
  assert.equal(await spotlight.innerText(), "Lookout Landing Skyview Tower");
  assert.ok(await island.isChecked());
  for (const [name, key] of [
    ["Lookout Landing Skyview Tower", "Enter"],
    ["Paraglider", "Space"],
  ]) {
    const response = page.waitForResponse("**/api/games/progress");
    await page
      .getByRole("button", { name: "Mark " + name + " done" })
      .press(key);
    assert.equal((await response).status(), 200);
    await synced.waitFor();
    assert.ok(await page.getByRole("checkbox", { name }).isChecked());
  }
  await clickSave("Lookout Landing Skyview Tower", "checkbox");
  await clickSave("First Hestu Bag Upgrade", "checkbox");
  assert.equal(await spotlight.innerText(), "Lookout Landing Skyview Tower");
  await clickSave("Mark Lookout Landing Skyview Tower done");
  assert.equal(await spotlight.innerText(), "Camera Work in the Depths");
  await page.getByText("1 / 15 mapped").waitFor();
  await page.getByRole("button", { name: "Up Next" }).click();
  assert.deepEqual(await phaseNumbers.allTextContents(), ["02"]);
  await page.getByRole("button", { name: "Completed" }).click();
  assert.deepEqual(await phaseNumbers.allTextContents(), ["01"]);
  await page.getByRole("button", { name: "All Phases" }).click();
  assert.equal(await phaseNumbers.count(), 7);
  await page
    .locator(".road-meter")
    .filter({ hasText: "Regional Skyview Towers" })
    .getByRole("link")
    .click();
  await page.getByLabel("Hide Completed").waitFor();
  assert.match(await current.innerText(), /Main Journey & Relics/);
  const skyview = page.getByRole("checkbox", { name: /Skyview Tower/ });
  await skyview.first().waitFor();
  assert.equal(await skyview.count(), 15);
  assert.ok(
    await page
      .getByRole("checkbox", { name: "Lookout Landing Skyview Tower" })
      .isChecked(),
  );
  assert.equal(await island.count(), 0);
  await page.getByLabel("Search tracker").clear();
  assert.ok(await island.isChecked());
  await clickSave("Great Sky Island", "checkbox");
  await tabs.getByText("Progression Journey").click();
  await spotlight.waitFor();
  assert.equal(await island.isChecked(), false);
  assert.equal(await spotlight.innerText(), "Great Sky Island");
  await clickSave("Lookout Landing Skyview Tower", "checkbox");
  await tabs.getByText("Main Journey & Relics").click();
  await page.getByLabel("Hide Completed").waitFor();
  await clickSave("Great Sky Island", "checkbox");
  await page.getByLabel("Hide Completed").check();
  assert.equal(
    await page.getByRole("checkbox", { name: "Great Sky Island" }).count(),
    0,
  );
  await page.getByLabel("Search tracker").fill("Lookout Landing Skyview Tower");
  await clickSave("Lookout Landing Skyview Tower", "checkbox");
  await page.getByRole("link", { name: /Exploration Counters/ }).click();
  for (const [name, input, expected] of [
    ["Shrines of Light", "999", "152"],
    ["Shrines of Light", "-1", "0"],
    ["Shrines of Light", "12", "12"],
    ["Korok Seeds", "2000", "1000"],
    ["Korok Seeds", "31", "31"],
  ]) {
    const field = page.getByRole("spinbutton", { name });
    await field.fill(input);
    const response = page.waitForResponse("**/api/games/totk/progress");
    await field.press("Enter");
    assert.equal((await response).status(), 200);
    await synced.waitFor();
    assert.equal(await field.inputValue(), expected);
  }
  await clickSave("Increase Lightroots");
  // Wait for each tab to render before using its filters.
  const tab = async (name: RegExp) => {
    await page.getByRole("link", { name }).click();
    await page.locator(".seg-item.on").filter({ hasText: name }).waitFor();
  };
  await tab(/^Armory/);
  await page.getByText("0 collected · 0 / 412 ★ · 0 / 135 complete").waitFor();
  await page.getByLabel("Search tracker").fill("Glide");
  await clickSave("Collect set");
  await clickSave("Max set");
  assert.equal(await page.locator(".star-btn.lit").count(), 12);
  await page.getByLabel("Search tracker").clear();
  const pill = (name: string) =>
    page.locator(".filters").getByRole("button", { name, exact: true }).click();
  await pill("Amiibo");
  assert.equal(await page.locator(".armor-card").count(), 9);
  assert.equal(await page.locator(".entry").count(), 26);
  assert.equal(
    await page
      .locator(".entry")
      .filter({ hasText: "In-Game + Amiibo" })
      .count(),
    26,
  );
  await clickSave("Cap of Twilight ★2");
  await page.getByText("1 collected · 2 / 12 ★").waitFor();
  await pill("Non-upgradeable");
  assert.equal(await page.locator(".entry").count(), 32);
  assert.equal(await page.locator(".entry .star-btn").count(), 0);
  assert.equal(await page.locator(".entry .fixed-mark").count(), 32);
  await clickSave("Majora’s Mask", "checkbox");
  await pill("Maxed ★★★★");
  assert.equal(await page.locator(".entry").count(), 3);
  await pill("Owned");
  assert.equal(await page.locator(".entry").count(), 5);
  // At desktop width the source badge sits between the name and detail.
  const badgeBesideName = async () => {
    assert.equal(page.viewportSize()?.width, 1280);
    const rows = await page.locator(".entry:visible").evaluateAll((entries) =>
      entries.map((entry) => {
        const box = (s: string) =>
          entry.querySelector(":scope > .grow > " + s)!.getBoundingClientRect();
        const [name, badge, detail] = [box("strong"), box("span"), box("p")];
        return (
          badge.top < name.bottom &&
          badge.bottom > name.top &&
          badge.top < detail.bottom &&
          badge.left >= name.right &&
          badge.right <= detail.left
        );
      }),
    );
    assert.ok(rows.length && rows.every(Boolean), String(rows));
  };
  await tab(/^Paraglider Fabrics/);
  await badgeBesideName();
  await pill("Amiibo-Exclusive");
  assert.equal(await page.locator(".entry").count(), 29);
  await clickSave("Sage of Spirit Fabric", "checkbox");
  await pill("In-Game");
  assert.equal(await page.locator(".entry").count(), 29);
  await tab(/^Key Items/);
  await badgeBesideName();
  await pill("Amiibo-Exclusive");
  assert.equal(await page.locator(".entry").count(), 1);
  await clickSave("Epona", "checkbox");
  await pill("Amiibo");
  assert.equal(await page.locator(".entry").count(), 9);
  await clickSave("Biggoron’s Sword", "checkbox");
  await page.getByRole("link", { name: /Private Notes/ }).click();
  await page.getByLabel("Notes", { exact: true }).fill("private sky 515");
  await page.getByLabel("Next steps", { exact: true }).fill("private dive 515");
  await clickSave("Save notes");
  const verdicts = [
    ["oot", "The forest still feels like home. Every song takes me back."],
    ["witcher-3", "Even the smallest contracts\nhave a story to tell."],
    ["totk", "I could spend hours gliding between islands."],
  ] as const;
  const readProgress = async () =>
    (await page.request.get("/api/games/progress")).json();
  for (const [slug, review] of verdicts) {
    await studio(page, "/games/" + slug);
    const score = page.getByLabel("Atelier Score", { exact: true });
    const verdict = page.getByLabel("Public Verdict", { exact: true });
    assert.match(
      (await verdict.getAttribute("aria-describedby")) ?? "",
      /verdict-count/,
    );
    assert.equal(
      await page.locator("#verdict-count").getAttribute("aria-live"),
      null,
    );
    const publish = () => clickSave("Save rating & verdict");
    assert.equal(await score.locator("option").count(), 20);
    await score.selectOption("9.5");
    await verdict.fill("x".repeat(281));
    await page.getByText("280 / 280", { exact: true }).waitFor();
    await verdict.fill(review);
    await publish();
    await score.selectOption("8");
    await publish();
    await studio(page, "/games/" + slug);
    assert.equal(await score.inputValue(), "8");
    assert.equal(await verdict.inputValue(), review);
    await page.getByRole("button", { name: "Clear rating" }).click();
    await verdict.clear();
    await publish();
    const cleared = (await readProgress())[slug];
    assert.ok(!("rating" in cleared) && !("review" in cleared));
    await score.selectOption("9.5");
    await verdict.fill(review);
    await publish();
  }
  await studio(page, paths[0]);
  assert.equal(await page.locator(".hub-score").count(), verdicts.length);
  await page.locator('.game-row[data-world="totk"] .playing').waitFor();
  const saved = await readProgress();
  assert.equal(saved["witcher-3"].Notes, "private journal 515");
  assert.equal(saved["witcher-3"]["Next steps"], "private plans 515");
  assert.equal(saved.totk.Notes, "private sky 515");
  assert.equal(saved.totk["Next steps"], "private dive 515");
  assert.equal(saved.totk["road:hestu"], 1);
  assert.equal(saved.totk["tower:landing"], 1);
  assert.equal(saved.totk["great-sky-island"], 1);
  assert.equal(saved.totk["star:glide-mask"], 4);
  assert.equal(saved.totk["star:cap-of-twilight"], 2);
  assert.equal(saved.totk["cap-of-twilight"], 1);
  assert.equal(saved.totk["majoras-mask"], 1);
  assert.ok(!("star:majoras-mask" in saved.totk));
  assert.equal(saved.totk["fabric:sage-of-spirit"], 1);
  assert.equal(saved.totk["horse:epona"], 1);
  assert.equal(saved.totk["arm:biggoron"], 1);
  assert.equal(saved.totk.shrines, 12);
  assert.equal(saved.totk.koroks, 31);
  const guest = await browser.newPage({ baseURL });
  observe(guest);
  const publicRead = await guest.request.get("/api/games/progress");
  assert.equal(publicRead.headers()["x-archive-access"], "public");
  const publicData = await publicRead.json();
  assert.doesNotMatch(JSON.stringify(publicData), totkSpoilers);
  const visible = { ...saved.totk };
  delete visible.Notes;
  delete visible["Next steps"];
  assert.deepEqual(publicData.totk, visible);
  assert.equal(publicData["witcher-3"].Region, "Novigrad");
  assert.ok(
    !("Notes" in publicData["witcher-3"]) &&
      !("Next steps" in publicData["witcher-3"]),
  );
  for (const [slug, review] of verdicts) {
    assert.equal(publicData[slug].rating, 9.5);
    assert.equal(publicData[slug].review, review);
  }
  async function publicJourney(view: Page) {
    const phases = view.locator(".road-exhibit li");
    assert.equal(await phases.count(), 7);
    assert.equal(await phases.locator(".cabinet-rule").count(), 7);
    assert.match(
      (await phases.first().textContent()) ?? "",
      /01 · Completed.*4 \/ 4/,
    );
    assert.equal(
      await view.locator(".road-spot, main input, main textarea").count(),
      0,
    );
    const html = await view.content();
    assert.doesNotMatch(html, /Mark done|Private Notes|private (sky|dive) 515/);
    assert.doesNotMatch(html, totkSpoilers);
  }
  async function checkVerdicts(view: Page) {
    for (const path of [paths[0], paths[2], paths[3], kingdom]) {
      await studio(view, path);
      assert.equal(await view.locator(".rating-editor").count(), 0);
      assert.equal(await view.getByText("Mark 100% complete").count(), 0);
      for (const [slug, review] of verdicts) {
        if (path !== paths[0] && !path.endsWith(slug)) continue;
        const container = view.locator('[data-world="' + slug + '"]');
        assert.equal(
          await container.locator(".atelier-score strong").textContent(),
          "9.5 / 10",
        );
        const quote = container.locator("blockquote");
        assert.equal(await quote.textContent(), review);
        assert.equal(
          await quote.evaluate((el) => getComputedStyle(el).whiteSpace),
          "pre-line",
        );
      }
      assert.doesNotMatch(await view.content(), privateValues);
      if (path === kingdom) {
        await publicJourney(view);
        await view.getByText("12 / 152", { exact: true }).waitFor();
        assert.equal(
          await view.locator('.rank[aria-label="4 of 4 stars"]').count(),
          3,
        );
        // Closed cases keep their pieces in the DOM.
        assert.equal(
          await view.locator('.rank[aria-label="2 of 4 stars"]').count(),
          1,
        );
        await view
          .getByText("5 of 135 pieces collected · 3 at four stars")
          .waitFor();
        await view
          .getByText("1 of 58 · In-Game 0/29 · Amiibo-Exclusive 1/29")
          .waitFor();
        await view.getByText("2 of 51 keepsakes").waitFor();
        await view
          .getByRole("group", { name: "Gear filter" })
          .getByRole("button", { name: "Collected", exact: true })
          .click();
        assert.deepEqual(
          await view.locator(".gear-pedestal .piece").allInnerTexts(),
          ["✦ Biggoron’s Sword", "✦ Epona"],
        );
        assert.equal(
          await view.locator("main .star-btn,main .btn-sm.fp").count(),
          0,
        );
        const html = await view.request.get(kingdom + "?tab=journal");
        assert.doesNotMatch(await html.text(), privateValues);
      }
      const rsc = await view.request.get(path, { headers: { RSC: "1" } });
      assert.ok(rsc.headers()["content-type"].includes("text/x-component"));
      const payload = await rsc.text();
      assert.doesNotMatch(payload, privateValues);
      if (path === kingdom) assert.doesNotMatch(payload, totkSpoilers);
    }
  }
  await checkVerdicts(guest);
  for (const path of paths) {
    for (const rsc of ["0", "1"]) {
      const response = await guest.request.get(path + "?tab=loot", {
        headers: { RSC: rsc },
      });
      assert.equal(response.status(), 200);
      const payload = await response.text();
      assert.doesNotMatch(payload, privateValues);
      if (path === kingdom) assert.doesNotMatch(payload, totkSpoilers);
    }
  }
  for (const [code, expected] of [
    ["owner_only", "This Google account cannot open the editor."],
    ["untrusted-value", "Google sign-in did not finish. Please try again."],
  ]) {
    await studio(
      guest,
      "/sign-in?error=" + code + "&error_description=untrusted-value",
    );
    assert.equal(
      await guest.locator('main [role="alert"]').innerText(),
      expected,
    );
    assert.doesNotMatch(
      await guest.locator("main").innerText(),
      /untrusted-value/,
    );
  }
  await studio(guest, paths[3]);
  await guest.keyboard.press("Control+k");
  await guest.getByLabel("Search the site").fill("private journal 515");
  await guest.getByText("0 results").waitFor();
  await guest.close();
  await studio(page, kingdom + "?tab=journal");
  await page.getByRole("button", { name: "Preview as Visitor" }).click();
  await page.locator(".preview-ribbon").waitFor();
  assert.doesNotMatch(await page.content(), privateValues);
  await publicJourney(page);
  for (const RSC of ["0", "1"]) {
    const response = await page.request.get(kingdom, { headers: { RSC } });
    assert.equal(response.status(), 200);
    const payload = await response.text();
    assert.doesNotMatch(payload, privateValues);
    assert.doesNotMatch(payload, totkSpoilers);
  }
  const preview = await page.request.get("/api/games/progress");
  assert.equal(preview.headers()["x-archive-access"], "public");
  const previewData = await preview.json();
  assert.doesNotMatch(JSON.stringify(previewData), totkSpoilers);
  assert.deepEqual(previewData.totk, visible);
  await page.getByRole("button", { name: "Return to Editor" }).click();
  await synced.waitFor();
  assert.equal(
    await page.locator('textarea[name="Notes"]').inputValue(),
    saved.totk.Notes,
  );
  assert.equal(
    await page.locator('textarea[name="Next steps"]').inputValue(),
    saved.totk["Next steps"],
  );
  // Start with both saved fields in the editor's inline server payload.
  await studio(page, paths[3] + "?tab=loot");
  const editor = await page.content();
  assert.match(editor, /private journal 515/);
  assert.match(editor, /private plans 515/);

  // Preview cookies are shared by every tab in the owner's browser.
  const otherTab = await ownerContext.newPage();
  observe(otherTab);
  await studio(otherTab, paths[2]);
  await otherTab.getByRole("button", { name: "Preview as Visitor" }).click();
  await otherTab.locator(".preview-ribbon").waitFor();
  const refresh = page.waitForResponse("**/api/games/progress");
  await focusWindow(page);
  const projection = await refresh;
  await page.waitForFunction(
    () =>
      document.querySelector(".preview-ribbon") ||
      document.querySelector<HTMLTextAreaElement>('textarea[name="Notes"]')
        ?.value === "",
  );
  assert.equal(
    await page.locator(".preview-ribbon").count(),
    1,
    "A public refresh must enter preview without blanking the editor",
  );
  assert.equal(projection.headers()["x-archive-access"], "public");
  assert.doesNotMatch(await page.content(), privateValues);
  await otherTab.close();
  await page.getByRole("button", { name: "Return to Editor" }).click();
  await synced.waitFor();
  for (const name of ["Notes", "Next steps"]) {
    assert.equal(
      await page.locator(`textarea[name="${name}"]`).inputValue(),
      saved["witcher-3"][name],
    );
  }
  const ownerRead = await page.request.get("/api/games/progress");
  assert.equal(ownerRead.headers()["x-archive-access"], "owner");
  assert.deepEqual(await ownerRead.json(), saved);
  const exported = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export JSON", exact: true }).click();
  assert.deepEqual(
    parseImport(await readFile(await (await exported).path(), "utf8")).games,
    { "witcher-3": saved["witcher-3"] },
  );

  await page.getByRole("button", { name: "Preview as Visitor" }).click();
  await page.locator(".preview-ribbon").waitFor();
  assert.doesNotMatch(await page.content(), privateValues);
  await page.locator(".dossier").getByText("Novigrad").waitFor();
  await page.locator(".dossier").getByText("Lv 7", { exact: true }).waitFor();
  assert.equal(await page.locator("main textarea,main input").count(), 0);
  const previewCookie = (await page.context().cookies()).find(
    (c) => c.name === "otohime_games_mode" && c.path === "/games",
  );
  assert.equal(previewCookie?.path, "/games");
  assert.equal(previewCookie?.sameSite, "Lax");
  assert.deepEqual(
    await (await page.request.get("/api/games/progress")).json(),
    publicData,
  );
  await checkVerdicts(page);
  const previewResponse = await page.request.get(paths[3]);
  assert.doesNotMatch(await previewResponse.text(), privateValues);
  await page.getByRole("link", { name: "All Worlds" }).click();
  await page.locator(".world-plates").waitFor();
  await page.getByRole("button", { name: "Return to Editor" }).click();
  await synced.waitFor();
  await studio(page, paths[3] + "?tab=loot&preview=visitor");
  await page.getByRole("button", { name: "Return to Editor" }).click();
  await synced.waitFor();
  assert.equal(new URL(page.url()).searchParams.has("preview"), false);
  assert.equal(
    await page.locator('textarea[name="Notes"]').inputValue(),
    "private journal 515",
  );
  await studio(page, paths[3] + "?tab=skills");
  await clickSave("Place of Power 1", "checkbox");
  const codes = [
    btoa(JSON.stringify({ c: ["rec-meat-skewer"], u: { "hylian-hood": 2 } })),
    btoa(
      JSON.stringify({
        v: 1,
        c: { s1_kokiri_sword: true },
        b: {},
        f: [],
        sc: [],
        sk: 7,
        ft: 0,
      }),
    ),
    ...[
      { app: "W3_QUEST_TRACKER", doneIds: ["q-p0-01"] },
      { app: "W3_GWENT_TRACKER", collectedIds: ["nr-01"] },
      { app: "W3_BLADE_OILS_TRACKER", craftedKeys: ["necrophage:superior"] },
    ].map((x) => JSON.stringify({ version: 1, ...x })),
  ];
  await studio(page, paths[0]);
  for (const raw of codes) {
    await page
      .getByRole("button", { name: "Import archive", exact: true })
      .click();
    await page.locator("textarea").fill(raw);
    if (raw === codes[0]) {
      const release = await holdResponse(page, "import");
      try {
        await page.getByRole("button", { name: "Confirm import" }).click();
        const saving = page.getByRole("button", {
          name: "Saving...",
          exact: true,
        });
        await saving.waitFor();
        assert.ok(await saving.isDisabled());
        assert.equal(
          await page.getByText(/Only the owner can save/).count(),
          0,
        );
      } finally {
        await release();
      }
      await synced.waitFor();
      await page.getByRole("dialog").waitFor({ state: "hidden" });
    } else {
      await clickSave("Confirm import");
    }
  }
  await page.reload();
  const pending = page.waitForEvent("download");
  await page.getByText("Export All JSON").first().click();
  const data = parseImport(
    await readFile(await (await pending).path(), "utf8"),
  ).games;
  assert.deepEqual(data.totk, saved.totk);
  await page.getByRole("button", { name: "Import archive" }).click();
  await page
    .getByLabel("Upload JSON")
    .setInputFiles(await (await pending).path());
  await page.getByLabel("Import mode").selectOption("replace");
  await clickSave("Confirm import");
  assert.deepEqual(await readProgress(), data);
  assert.equal(data.botw["old-shirt"], 1);
  assert.equal(data.botw["star:hylian-hood"], 3);
  assert.equal(data.botw["rec-meat-skewer"], 1);
  assert.equal(data.oot.skulltulas, 7);
  assert.equal(data.oot.s7_bean_zr, 1);
  assert.equal(data.oot["s7_bean_zr:bugs"], 1);
  assert.equal(data["witcher-3"].Level, 7);
  assert.equal(data["witcher-3"].Region, "Novigrad");
  assert.equal(data["witcher-3"].power0, 1);
  assert.equal(data.oot.song, "LA");
  for (const id of [
    "q-p0-01",
    "nr-01",
    "necrophage:basic",
    "necrophage:superior",
  ])
    assert.equal(data["witcher-3"][id], 1);
  await studio(page, paths[2]);
  const skulls = page.getByRole("spinbutton", { name: "Gold Skulltulas" });
  const thoughts = page.getByRole("spinbutton", { name: "Fairy Thoughts" });
  const patches: Record<string, unknown>[] = [];
  page.on("request", (request) => {
    if (
      request.method() === "PATCH" &&
      request.url().endsWith("/api/games/oot/progress")
    )
      patches.push(request.postDataJSON());
  });
  async function enterCount(
    input: typeof skulls,
    text: string,
    expected: number,
    key = "Enter",
  ) {
    const before = patches.length;
    await input.fill("");
    await input.pressSequentially(text);
    assert.equal(patches.length, before);
    const result = page.waitForResponse("**/api/games/oot/progress");
    await input.press(key);
    assert.equal((await result).status(), 200);
    await synced.waitFor();
    assert.equal(patches.length, before + 1);
    assert.equal(await input.inputValue(), String(expected));
    if (key === "Enter")
      assert.ok(await input.evaluate((el) => el.matches(":focus-visible")));
  }
  await enterCount(skulls, "100", 100);
  await enterCount(skulls, "-5", 0, "Tab");
  await enterCount(skulls, "150", 100);
  await enterCount(thoughts, "1200", 999);
  await studio(page, paths[2]);
  assert.equal(await skulls.inputValue(), "100");
  assert.equal(await thoughts.inputValue(), "999");
  await skulls.fill("");
  await skulls.pressSequentially("garbage");
  await skulls.press("Tab");
  assert.equal(await skulls.inputValue(), "100");
  assert.equal(patches.length, 4);
  await enterCount(skulls, "20", 20);
  const complete = page.getByRole("button", { name: "Mark 100% complete" });
  await complete.click();
  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  assert.equal(patches.length, 5);
  await complete.click();
  await clickSave("Confirm completion");
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  await studio(page, paths[2]);
  assert.equal(patches.length, 6);
  assert.equal(patches[5].skulltulas, 100);
  assert.equal(Object.values(patches[5]).filter((v) => v === 1).length, 73);
  await page.getByText("65 / 65 complete", { exact: true }).waitFor();
  assert.equal(await skulls.inputValue(), "100");
  const finished = (await readProgress()).oot;
  assert.equal(finished.rating, 9.5);
  assert.equal(finished.review, verdicts[0][1]);
  assert.equal(finished.thoughts, 999);
  assert.equal(finished.song, "LA");
  assert.equal(new Set(finished.order.split(",")).size, 3);

  const visitor = await browser.newPage({ baseURL });
  observe(visitor);
  for (const width of [1280, 390]) {
    await visitor.setViewportSize({ width, height: width === 390 ? 844 : 920 });
    for (const theme of ["Light", "Dark"]) {
      for (const path of [paths[0], paths[2]]) {
        await studio(visitor, path);
        await visitor.getByLabel("Theme").selectOption(theme);
        await visitor
          .locator('[data-world="oot"] .orbit-dial')
          .getByText("100%")
          .waitFor();
        await visitor.getByText(verdicts[0][1]).waitFor();
        assert.equal(await visitor.getByText("Mark 100% complete").count(), 0);
        if (path === paths[2]) {
          await visitor
            .locator(".relic.earned")
            .getByText("Echo Gem")
            .waitFor();
          await visitor.locator(".disciplines").getByText("65/65").waitFor();
          await visitor.locator(".disciplines").getByText("100/100").waitFor();
        }
        await checkView(visitor, "completed", width, theme, path);
      }
    }
  }
  await visitor.close();
  const inspector = await browser.newPage({
    baseURL,
    storageState: await page.context().storageState(),
  });
  observe(inspector);
  for (const width of [1280, 390]) {
    await inspector.setViewportSize({
      width,
      height: width === 390 ? 844 : 920,
    });
    for (const theme of ["Light", "Dark"]) {
      for (const path of paths) {
        await studio(inspector, path);
        await inspector.getByLabel("Theme").selectOption(theme);
        await inspector.locator(".archive").waitFor();
        await checkView(inspector, "editor", width, theme, path);
        await inspector.getByText("Preview as Visitor").click();
        await inspector.locator(".preview-ribbon").waitFor();
        await inspector.locator(".cabinet").waitFor();
        await checkView(inspector, "preview", width, theme, path);
        await inspector
          .getByRole("button", { name: "Return to Editor" })
          .click();
        await inspector.locator(".archive").waitFor();
        if (path !== paths[0] && theme === "Light") {
          if (path === kingdom)
            await studio(inspector, kingdom + "?tab=journey");
          await checkEditor(inspector, path, width);
        }
        if (path === kingdom) {
          for (const tab of [
            "journey",
            "exploration",
            "armory",
            "fabrics",
            "items",
            "journal",
          ]) {
            await studio(inspector, path + "?tab=" + tab);
            await checkView(inspector, "editor-" + tab, width, theme, path);
          }
        }
      }
    }
  }
  await inspector.close();
  await page.getByRole("button", { name: "Reset game" }).click();
  await clickSave("Confirm reset");
  assert.deepEqual((await readProgress()).oot, {});
  assert.equal((await readProgress())["witcher-3"].rating, 9.5);
  async function checkEditor(page: Page, path: string, width: number) {
    const filters = await page.locator(".filters").evaluate((el) => {
      const header = document.querySelector(".topbar")!;
      window.scrollBy(0, el.getBoundingClientRect().bottom + 100);
      const { top, bottom } = el.getBoundingClientRect();
      const headerBottom = header.getBoundingClientRect().bottom;
      const position = getComputedStyle(el).position;
      window.scrollTo(0, 0);
      return { top, bottom, headerBottom, position };
    });
    if (width === 390) {
      assert.equal(filters.position, "static");
      assert.ok(filters.bottom <= 0, "Filters should scroll out of view");
    } else {
      assert.equal(filters.position, "sticky");
      assert.equal(filters.top, filters.headerBottom);
    }
    assert.ok(await page.locator(".entry input").first().isEnabled());
    await page.getByLabel("Search tracker").fill("abcdef-no-match");
    await page.getByText(/No results/).waitFor();
    await page.getByLabel("Search tracker").clear();
    if (path.endsWith("witcher-3")) {
      await page.getByText("Cutoffs Guide", { exact: true }).click();
      await page
        .getByRole("dialog")
        .getByText(/Isle of Mists/)
        .first()
        .waitFor();
      await page.keyboard.press("Escape");
    }
    await page
      .locator(".seg-item")
      .nth(path === kingdom ? 2 : 1)
      .click();
    await page
      .locator(".seg-item.on")
      .filter({ hasText: /Upgrades|Fairy|Gwent|Exploration/ })
      .waitFor();
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
  }

  await page.goto("/account", { waitUntil: "networkidle" });
  await page.getByRole("heading", { name: "Account" }).waitFor();
  await page.getByText("This device").waitFor();
  assert.deepEqual(
    await page
      .locator(".card")
      .evaluateAll((cards) =>
        cards.map((card) => getComputedStyle(card).borderTopWidth),
      ),
    ["1px", "1px", "1px"],
  );
  if (process.env.SCREENSHOTS)
    await page.screenshot({
      path: process.env.SCREENSHOTS + "/account.png",
      fullPage: true,
    });
  await page.getByRole("button", { name: "Sign Out", exact: true }).click();
  await page.waitForURL(baseURL + "/");
  await page.locator('footer a[href="/sign-in"]').waitFor();
  await writes(page, 401);
  assert.deepEqual(errors, []);
});
