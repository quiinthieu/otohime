import test from "node:test";
import assert from "node:assert/strict";
import { chromium, type Page } from "playwright-core";
import sharp from "sharp";
import { site } from "../content/site.ts";
import { checkContrast } from "./contrast.ts";

const baseURL = process.env.BASE_URL!;
assert.ok(["localhost", "127.0.0.1"].includes(new URL(baseURL).hostname));
const sections = ["/work", "/projects", "/notes", "/games"];

async function checkGeneralContent(page: Page) {
  const content = await page.evaluate(() =>
    [
      document.title,
      document.body.innerText,
      ...[...document.querySelectorAll("main,footer")].map(
        (el) => el.textContent,
      ),
      ...[
        ...document.querySelectorAll(
          "html,head meta,head link,body *:not(script,style)",
        ),
      ].flatMap((el) => [...el.attributes].map((a) => a.value)),
    ].join(" "),
  );
  assert.doesNotMatch(
    content,
    /Breath of the Wild|Ocarina of Time|Witcher|Zelda|Gwent|Hades II|Factorio|BOTW|\bOOT\b|Tracked items|Public Read-Only|\d+ of \d+|\d+ (?:completed|checked|items)|\d+\s*\/\s*\d+|\d+\s*%/i,
  );
  assert.match(content, /Staff Data Platform Architect and Systems Engineer/);
}

async function checkHome(page: Page, width: number) {
  const home = page.locator("main.home:visible");
  assert.deepEqual(await home.locator(".room h2").allTextContents(), [
    "Work & Data Stack",
    "Projects & Exhibits",
    "Field Notes",
    "Games Archive",
  ]);
  assert.deepEqual(await home.locator(".orbit-row h3").allTextContents(), [
    "Architecting",
    "Tinkering",
    "Unwinding",
  ]);
  assert.equal(await home.locator(".room svg").count(), 4);
  const { height, scroll, axis, knots } = await home.evaluate((el) => ({
    height: el.scrollHeight,
    scroll: getComputedStyle(document.documentElement).scrollBehavior,
    axis: el.querySelector(".star")!.getBoundingClientRect().x,
    knots: [...el.querySelectorAll(".room")].map(
      (room) => getComputedStyle(room, "::before").left,
    ),
  }));
  assert.ok(height > 2200);
  assert.equal(scroll, width === 390 ? "auto" : "smooth");
  assert.ok(width === 390 ? axis < 30 : Math.abs(axis - width / 2) < 15);
  assert.equal(new Set(knots).size, 1);
  const system = await page.evaluate(
    () => matchMedia("(prefers-color-scheme: dark)").matches,
  );
  for (const theme of ["Light", "Dark", "System"]) {
    await page.getByLabel("Theme").selectOption(theme);
    const dark = theme === "Dark" || (theme === "System" && system);
    assert.equal(await page.locator("html.dark").count(), Number(dark));
    const images = await home.locator("img").evaluateAll((images) =>
      images.map((img) => {
        const el = img as HTMLImageElement;
        return [
          el.complete && el.naturalWidth > 0,
          el.offsetWidth > 0,
          getComputedStyle(el).maskImage !== "none",
          el.getAttribute("src"),
        ];
      }),
    );
    assert.deepEqual(images, [
      [true, !dark, true, "/portrait-atelier-light.webp"],
      [true, dark, true, "/portrait-atelier-dark.webp"],
    ]);
    if (dark) {
      const shot = await home
        .locator("img:visible")
        .screenshot({ scale: "css" });
      const { channels } = await sharp(shot)
        .extract({ left: 0, top: 0, width: 12, height: 12 })
        .png()
        .toBuffer()
        .then((buf) => sharp(buf).stats());
      assert.ok(
        channels.every((c) => c.mean < 85),
        "No light rectangle at the portrait edge",
      );
    }
  }
  await checkGeneralContent(page);
  assert.deepEqual(
    await home
      .locator("footer a")
      .evaluateAll((links) => links.map((l) => l.getAttribute("href"))),
    [...site.lines.map((l) => l.href), "/sign-in"],
  );
  await page.keyboard.press("Meta+k");
  await page.getByLabel("Search the site").fill("Gwent");
  assert.equal(await page.locator('dialog a[href^="/games/"]').count(), 0);
  await page.getByLabel("Search the site").clear();
  await page.keyboard.press("Escape");
  await page.locator("dialog").waitFor({ state: "detached" });
  const links = home.locator(".room a");
  for (const [i, href] of sections.entries()) {
    const link = links.nth(i);
    assert.equal(await link.getAttribute("href"), href);
    if (width === 390) await link.click();
    else {
      await link.focus();
      await page.keyboard.press("Enter");
    }
    await page.waitForURL(baseURL + href);
    await page.locator(".reading-page:visible main h1").first().waitFor();
    await page.locator('nav a[aria-current][href="' + href + '"]').waitFor();
    assert.equal(
      await page.evaluate(
        () => getComputedStyle(document.documentElement).scrollBehavior,
      ),
      "auto",
    );
    if (href === "/games") {
      await page.locator('.world-plate a[href="/games/botw"]').click();
      await page.locator(".armory:visible").waitFor();
      await page.locator('nav[aria-label=Games] a[href="/games"]').click();
      await page.locator(".world-plates:visible").waitFor();
    }
    await page.locator('nav a[href="/"]').click();
    await page.waitForURL(baseURL + "/");
    await home.waitFor();
    await checkGeneralContent(page);
    assert.equal(await page.locator(".reading-page:visible").count(), 0);
  }
}

const pieces = ".home [data-reveal], .home .room a, .home .room svg";

async function finishThread(page: Page, gap = 0) {
  await page.evaluate((gap) => {
    window.scrollTo({
      top: document.documentElement.scrollHeight - innerHeight - gap,
      behavior: "instant",
    });
  }, gap);
  await page
    .locator('.home [data-reveal]:not([data-reveal=""])')
    .first()
    .waitFor({ state: "detached", timeout: 5000 });
}

async function checkThreadVisible(page: Page) {
  const hidden = await page.locator(pieces).evaluateAll((els) =>
    els
      .filter((el) => {
        const style = getComputedStyle(el);
        return style.opacity !== "1" || style.transform !== "none";
      })
      .map((el) => el.outerHTML.slice(0, 80)),
  );
  assert.deepEqual(hidden, []);
  assert.equal(await page.locator('.home [data-reveal=""]').count(), 15);
}

test("the home thread is readable without JavaScript", async (t) => {
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--mute-audio"],
  });
  t.after(() => browser.close());
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await page.goto("/");
  await checkThreadVisible(page);
});

test("home reveals once along the thread in both themes and motion modes", async (t) => {
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--mute-audio"],
  });
  t.after(() => browser.close());
  const errors: string[] = [];
  for (const width of [1280, 899, 390]) {
    for (const colorScheme of ["light", "dark"] as const) {
      const page = await browser.newPage({
        baseURL,
        colorScheme,
        viewport: { width, height: width === 390 ? 844 : 920 },
        reducedMotion: "no-preference",
      });
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      await page.goto("/", { waitUntil: "networkidle" });
      assert.equal(
        await page.locator("html.dark").count(),
        Number(colorScheme === "dark"),
      );
      await checkGeneralContent(page);
      const hero = page.locator(
        ".opening, .opening img:visible, .introduction, .introduction h1",
      );
      assert.deepEqual(
        await hero.evaluateAll((els) =>
          els.map((el) => getComputedStyle(el).opacity),
        ),
        ["1", "1", "1", "1"],
      );
      const waiting = page.locator('[data-reveal="waiting"]');
      const staged = await waiting.count();
      assert.ok(staged >= 13);
      assert.ok(
        await waiting.evaluateAll((els) =>
          els.every(
            (el) =>
              el.getBoundingClientRect().top >= innerHeight * 0.94 &&
              getComputedStyle(el).opacity === "0",
          ),
        ),
      );

      // Read the actual delays before the entrance declarations are removed.
      const metrics = await page.locator(".metrics").evaluateHandle((el) => {
        const delays: number[] = [];
        el.addEventListener(
          "animationstart",
          () => {
            for (const child of el.children)
              delays.push(parseFloat(getComputedStyle(child).animationDelay));
          },
          { once: true },
        );
        return delays;
      });

      // Bring each row just across the trigger line, leaving the next one staged.
      const rows = page.locator(".orbit-row");
      for (const [i, item] of [
        page.locator(".room").nth(1),
        ...(await rows.all()),
      ].entries()) {
        await item.evaluate((el) =>
          window.scrollBy({
            top: el.getBoundingClientRect().top - innerHeight * 0.89,
            behavior: "instant",
          }),
        );
        await item.and(page.locator('[data-reveal="entering"]')).waitFor();
        assert.ok((await waiting.count()) < staged);
        if (i < 3)
          assert.equal(
            await rows.nth(i).getAttribute("data-reveal"),
            "waiting",
          );
        assert.equal(
          await page.evaluate(() => document.documentElement.scrollWidth),
          width,
        );
      }
      // The compact footer fits entirely below the trigger on a tall tablet.
      if (width === 899) await page.setViewportSize({ width, height: 1200 });
      await finishThread(page, width === 899 ? 5 : 0);
      const delays = await metrics.jsonValue();
      assert.ok(delays[0] < delays[1] && delays[1] < delays[2]);
      if (width === 899) {
        assert.equal(
          await page.evaluate(
            () => document.documentElement.scrollHeight - innerHeight - scrollY,
          ),
          5,
        );
        assert.equal(await page.locator(".colophon a:visible").count(), 5);
      }
      await checkThreadVisible(page);
      await page.evaluate(() =>
        window.scrollTo({ top: 0, behavior: "instant" }),
      );
      await checkThreadVisible(page);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.reload({ waitUntil: "networkidle" });
      await checkThreadVisible(page);
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      await page.close();
    }
  }
  assert.deepEqual(errors, []);
});

test("widening the settled home never replays the room motifs", async (t) => {
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--mute-audio"],
  });
  t.after(() => browser.close());
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 800, height: 920 },
    reducedMotion: "no-preference",
  });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.locator('.room[data-reveal="waiting"]').first().waitFor();
  await finishThread(page);
  await checkThreadVisible(page);
  await page.setViewportSize({ width: 1280, height: 920 });
  const motifs = page.locator(".room svg:visible");
  assert.equal(await motifs.count(), 4);
  assert.deepEqual(
    await motifs.evaluateAll((els) =>
      els.map((el) => [
        getComputedStyle(el).opacity,
        el.getAnimations().length,
      ]),
    ),
    Array(4).fill(["1", 0]),
  );
  // A full-page capture can repaint otherwise visible SVGs as blank paper.
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  const shot = await page.screenshot({
    fullPage: true,
    animations: "disabled",
  });
  for (const motif of await motifs.all()) {
    const box = await motif.boundingBox();
    assert.ok(box);
    const crop = await sharp(shot)
      .extract({
        left: Math.round(box.x),
        top: Math.round(box.y),
        width: Math.round(box.width),
        height: Math.round(box.height),
      })
      .png()
      .toBuffer();
    const { channels } = await sharp(crop).stats();
    assert.ok(
      channels.some((channel) => channel.stdev > 5),
      "blank room motif",
    );
  }
});

test("all four rooms align with the introduction at 899px", async (t) => {
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--mute-audio"],
  });
  t.after(() => browser.close());
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 899, height: 920 },
  });
  await page.goto("/", { waitUntil: "networkidle" });
  const left = await page
    .locator(".introduction h1")
    .evaluate((el) => el.getBoundingClientRect().left);
  const rooms = await page
    .locator(".room a")
    .evaluateAll((links) => links.map((el) => el.getBoundingClientRect().left));
  assert.deepEqual(rooms, [left, left, left, left]);
});

test("observatory destinations, search, pipeline and reading", async (t) => {
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--mute-audio"],
  });
  t.after(() => browser.close());
  const errors: string[] = [];
  for (const width of [1280, 390]) {
    const page = await browser.newPage({
      baseURL,
      viewport: { width, height: width === 390 ? 844 : 920 },
      deviceScaleFactor: 1,
      reducedMotion: width === 390 ? "reduce" : "no-preference",
    });
    page.setDefaultTimeout(15000);
    page.on("pageerror", (e) => errors.push(page.url() + " " + e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(page.url() + " " + m.text());
    });
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    for (const theme of ["dark", "light"] as const) {
      await page.emulateMedia({ colorScheme: theme });
      for (const path of [
        "/",
        ...sections,
        "/games/botw",
        "/sign-in",
        "/forgot-password",
        "/reset-password",
      ]) {
        assert.equal(
          (await page.goto(path, { waitUntil: "networkidle" }))?.status(),
          200,
          path,
        );
        assert.equal(
          await page.locator("html.dark").count(),
          Number(theme === "dark"),
        );
        assert.equal(
          await page.evaluate(() => document.documentElement.scrollWidth),
          width,
          path,
        );
        assert.deepEqual(
          await page.locator("nav[aria-label=Main] a").allTextContents(),
          ["Bio", "Work", "Projects", "Notes", "Games"],
        );
        if (path === "/" || sections.includes(path) || path === "/games/botw")
          await checkContrast(page);
        if (process.env.SCREENSHOTS) {
          if (path === "/") {
            await finishThread(page);
            await page.evaluate(() =>
              window.scrollTo({ top: 0, behavior: "instant" }),
            );
          }
          const name =
            path === "/"
              ? "home"
              : path === "/games"
                ? "games-hub"
                : path.slice(1).replaceAll("/", "-");
          await page.screenshot({
            path:
              process.env.SCREENSHOTS +
              "/" +
              name +
              "-" +
              theme +
              "-" +
              (width === 390 ? "mobile" : "desktop") +
              ".png",
            fullPage: true,
            animations: "disabled",
          });
        }
        if (path === "/") {
          await checkHome(page, width);
        }
        if (path === "/work") {
          await page.getByRole("button", { name: "Pause" }).click();
          await page.getByRole("button", { name: "Backfill" }).click();
          await page.getByText(/Queue 8 · Lag 8/).waitFor();
          await page.getByRole("button", { name: "Resume" }).click();
          await page.getByText(/Lag 0 · Shown 8/).waitFor();
        }
        if (path === "/projects")
          assert.equal(await page.locator("main .catalog a").count(), 13);
        assert.equal(
          await page
            .locator('.topbar a[href^="/sign-in"], .topbar a[href="/account"]')
            .count(),
          0,
        );
        if (path === "/games")
          await page.locator('footer a[href="/sign-in"]').waitFor();
        if (path === "/sign-in") {
          assert.equal(await page.locator("[name=password]").count(), 0);
          assert.match(
            await page.locator("main").innerText(),
            /Continue with Google|Google sign-in is awaiting OAuth setup/,
          );
        }
      }
    }
    for (const note of site.notes) {
      await page.goto("/notes");
      await page
        .locator(".note-row")
        .getByRole("heading", { name: note.title, exact: true })
        .click();
      await page.waitForURL(baseURL + "/notes/" + note.slug);
      await page
        .locator("article:visible")
        .getByText(note.body, { exact: true })
        .waitFor();
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
    }
    await page.waitForLoadState("networkidle");
    await page.keyboard.press("Meta+k");
    const input = page.getByLabel("Search the site");
    for (const [q, href] of [
      ["backfills", "/notes/backfills-are-a-feature"],
      ["Shore", "/shore"],
      ["Work", "/work"],
      ["Gwent", "/games/witcher-3"],
      ["Blade Oils", "/games/witcher-3"],
      ["Pre-Temple", "/games/oot"],
      ["Cookbook", "/games/botw"],
    ]) {
      await input.fill(q);
      await page.locator(`dialog a[href^="${href}"]`).first().waitFor();
    }
    await page.getByLabel("Search the site").clear();
    await page.keyboard.press("Escape");
    await page.goto("/account");
    await page.waitForURL(baseURL + "/sign-in?next=%2Faccount");
    await page.locator("[data-google-sign-in]").waitFor();
    await page.close();
  }
  assert.deepEqual(errors, []);
});
