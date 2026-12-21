import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { chromium, type Page } from "playwright-core";
import { Pool } from "pg";
import { parseImport } from "../lib/games/import-parsers.ts";

const baseURL = process.env.BASE_URL!;
const dbURL = process.env.DATABASE_URL!;
for (const url of [baseURL, dbURL])
  assert.ok(
    ["localhost", "127.0.0.1"].includes(new URL(url).hostname),
    "Use disposable local services only",
  );
const paths = ["/", "/games/botw", "/games/oot", "/games/witcher-3"];
const studio = async (page: Page, path: string) => {
  const res = await page.goto(path);
  assert.equal(res?.status(), 200);
  await page.locator(".topbar").waitFor();
  await page.waitForLoadState("networkidle");
};
async function writes(page: Page, status: number) {
  for (const [method, path] of [
    ["PATCH", "botw/progress"],
    ["POST", "import"],
    ["POST", "oot/reset"],
  ]) {
    const r = await page.request.fetch("/api/games/" + path, {
      method,
      data: {},
      headers: { Origin: baseURL },
    });
    assert.equal(r.status(), status, path);
  }
}

test("public archive, owner saves and Canvas migration", async (t) => {
  const db = new Pool({ connectionString: dbURL });
  const email = randomUUID() + "@example.test",
    password = randomUUID();
  t.after(async () => {
    try {
      await db.query(
        'delete from game_progress where updated_by_user_id in (select id from "user" where email=$1)',
        [email],
      );
      await db.query('delete from "user" where email=$1', [email]);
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
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
  }
  for (const width of [1280, 390]) {
    const page = await browser.newPage({
      baseURL,
      viewport: { width, height: width === 390 ? 844 : 920 },
      deviceScaleFactor: 2,
    });
    observe(page);
    for (const theme of ["Light", "Dark"]) {
      await studio(page, "/");
      await page.getByLabel("Theme").selectOption(theme);
      for (const path of paths) {
        await studio(page, path);
        assert.equal(
          await page
            .locator("html")
            .evaluate((e) => e.classList.contains("dark")),
          theme === "Dark",
        );
        assert.ok(
          await page
            .getByText("Public Read-Only", { exact: true })
            .first()
            .isVisible(),
        );
        assert.equal(
          await page.evaluate(() => document.documentElement.scrollWidth),
          width,
          path,
        );
        if (path !== "/") {
          assert.ok(await page.locator(".entry input").first().isDisabled());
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
          await page.locator(".seg-item").nth(1).click();
          await page
            .locator(".seg-item.on")
            .filter({ hasText: /Upgrades|Fairy|Gwent/ })
            .waitFor();
          assert.equal(
            await page.evaluate(() => document.documentElement.scrollWidth),
            width,
          );
        }
        const shot =
          width === 1280
            ? theme === "Light"
              ? "/"
              : paths[1]
            : theme === "Light"
              ? paths[2]
              : paths[3];
        if (path === shot && process.env.SCREENSHOTS) {
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.screenshot({
            path:
              process.env.SCREENSHOTS +
              "/" +
              (width === 1280 ? "desktop" : "mobile") +
              "-" +
              theme.toLowerCase() +
              ".png",
          });
        }
      }
    }
    await page.keyboard.press("Control+k");
    await page.getByLabel("Search all games").fill("Meat Skewer");
    await page
      .getByRole("dialog")
      .getByText("Meat Skewer", { exact: true })
      .first()
      .click();
    await page
      .getByRole("checkbox", { name: "Meat Skewer", exact: true })
      .waitFor();
    await writes(page, 401);
    await page.close();
  }
  assert.deepEqual(errors, []);
  for (const path of ["/work", "/projects", "/notes", "/ryugu", "/shore"])
    assert.equal((await fetch(baseURL + path)).status, 404);
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 1280, height: 900 },
  });
  observe(page);
  const created = await page.request.post("/api/auth/sign-up/email", {
    headers: { Origin: baseURL },
    data: { email, password, name: "Archive test" },
  });
  assert.equal(created.status(), 200);
  await writes(page, 403);
  await page.context().clearCookies();
  await db.query("update \"user\" set role='owner' where email=$1", [email]);
  await page.goto("/sign-in");
  await page.locator("[name=email]").fill(email);
  await page.locator("[name=password]").fill(password);
  await page.getByRole("button", { name: /Log in/ }).click();
  await page.getByText("Owner · Synced").waitFor();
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
  await clickSave("Old Shirt", "checkbox");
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
  await page.getByLabel("Region", { exact: true }).fill("Novigrad");
  await clickSave("Save snapshot");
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
  await studio(page, "/");
  for (const raw of codes) {
    await page
      .getByRole("button", { name: "Import Code", exact: true })
      .click();
    await page.locator("textarea").fill(raw);
    await clickSave("Confirm import");
  }
  await page.reload();
  const pending = page.waitForEvent("download");
  await page.getByText("Export All JSON").first().click();
  const data = parseImport(
    await readFile(await (await pending).path(), "utf8"),
  ).games;
  assert.equal(data.botw["old-shirt"], 1);
  assert.equal(data.botw["star:hylian-hood"], 3);
  assert.equal(data.botw["rec-meat-skewer"], 1);
  assert.equal(data.oot.skulltulas, 7);
  assert.equal(data.oot.s7_bean_zr, 1);
  assert.equal(data.oot["s7_bean_zr:bugs"], 1);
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
  await page.goto("/account");
  await page.getByRole("heading", { name: "Account" }).waitFor();
  await page.getByRole("button", { name: "Sign Out", exact: true }).click();
  await page.getByText("Public Read-Only", { exact: true }).first().waitFor();
  await writes(page, 401);
  assert.deepEqual(errors, []);
});
