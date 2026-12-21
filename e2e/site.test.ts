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
    site.lines.map((l) => l.href),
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
      await page.locator('.g-name[href="/games/botw"]').click();
      await page.getByLabel("Search tracker").waitFor();
      await page.locator('nav[aria-label=Games] a[href="/games"]').click();
      await page.locator(".ledger:visible").waitFor();
    }
    await page.locator('nav a[href="/"]').click();
    await page.waitForURL(baseURL + "/");
    await home.waitFor();
    await checkGeneralContent(page);
    assert.equal(await page.locator(".reading-page:visible").count(), 0);
  }
}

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
        if (path === "/games")
          assert.equal(
            await page
              .getByRole("link", { name: "Sign In" })
              .getAttribute("href"),
            "/sign-in?next=%2Fgames",
          );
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
    await page.locator("[name=password]").waitFor();
    await page.close();
  }
  assert.deepEqual(errors, []);
});
