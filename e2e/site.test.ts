import test from "node:test";
import assert from "node:assert/strict";
import { chromium, type Page } from "playwright-core";
import { site } from "../content/site.ts";

const baseURL = process.env.BASE_URL!;
assert.ok(["localhost", "127.0.0.1"].includes(new URL(baseURL).hostname));
const sections = ["/work", "/projects", "/notes", "/games"];

function luminance(color: string) {
  const [r, g, b] = color.match(/\d+/g)!.map((part) => {
    const value = Number(part) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

async function checkHome(page: Page, width: number) {
  const home = page.locator("main");
  assert.equal(
    await home.locator(":scope > section, :scope > footer").count(),
    5,
  );
  assert.equal(
    await home.getByRole("group", { name: "Explore the observatory" }).count(),
    1,
  );
  assert.equal(
    await home
      .getByRole("link", { name: /Explore Games Archive/ })
      .getAttribute("href"),
    "/games",
  );
  assert.equal(await home.locator("#about .story-body p").count(), 3);
  assert.deepEqual(await home.locator(".orbit-row h3").allTextContents(), [
    "Architecting",
    "Tinkering",
    "Unwinding",
  ]);
  assert.deepEqual(await home.locator(".rooms h3").allTextContents(), [
    "Work & Data Stack",
    "Projects & Curiosities",
    "Field Notes",
    "Games Archive",
  ]);
  const text = await home.innerText();
  for (const heading of [
    /Chapter 01 · About/i,
    /Chapter 02 · Currently in Orbit/i,
    /Chapter 03 · Four Rooms of the Observatory/i,
    /Elsewhere · Direct Channels/i,
  ])
    assert.match(text, heading);
  assert.doesNotMatch(text, /Option 3/i);

  const { height, columns, rows, scroll } = await page.evaluate(() => {
    const cards = [...document.querySelectorAll(".rooms a")];
    return {
      height: document.documentElement.scrollHeight,
      columns: new Set(cards.map((el) => el.getBoundingClientRect().x)).size,
      rows: new Set(cards.map((el) => el.getBoundingClientRect().y)).size,
      scroll: getComputedStyle(document.documentElement).scrollBehavior,
    };
  });
  if (width === 1280) assert.ok(height > 2200, "spacious desktop layout");
  assert.deepEqual([columns, rows], width === 1280 ? [2, 2] : [1, 4]);
  assert.equal(scroll, width === 390 ? "auto" : "smooth");

  if (width === 390) {
    const ctas = await home.locator(".cta-row").boundingBox();
    const orrery = await home.locator(".orrery-svg").boundingBox();
    assert.ok(ctas && orrery && orrery.y >= ctas.y + ctas.height);
  }

  const { colors, backgrounds } = await home.evaluate((main) => {
    // Resolve custom properties in Chrome, including minified colors like #fff.
    const probe = main.appendChild(document.createElement("span"));
    const token = (name: string) => {
      probe.style.color = "var(--" + name + ")";
      return getComputedStyle(probe).color;
    };
    const palette = ["accent", "indigo", "gold", "blue", "muted"].map(token);
    const backgrounds = [token("bg"), token("surface")];
    probe.remove();
    const labels = main.querySelectorAll(
      ".dest-card :is(span,h3,p,b), .sm-title, .mono, .coord, footer a",
    );
    return {
      colors: [
        ...palette,
        ...new Set([...labels].map((el) => getComputedStyle(el).color)),
      ],
      backgrounds,
    };
  });
  for (const color of colors) {
    for (const background of backgrounds) {
      const a = luminance(color);
      const b = luminance(background);
      const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      assert.ok(
        ratio >= 4.5,
        `${color} on ${background} has contrast ${ratio}`,
      );
    }
  }

  const story = home.getByRole("link", { name: /Read the story/ });
  assert.equal(await story.getAttribute("href"), "#about");
  await story.click();
  await page.waitForURL(baseURL + "/#about");
  await page.waitForFunction(() => {
    const about = document.querySelector("#about")!;
    const top = about.getBoundingClientRect().top;
    return (
      top >=
        document.querySelector(".topbar")!.getBoundingClientRect().bottom &&
      Math.abs(top - parseFloat(getComputedStyle(about).scrollMarginTop)) < 1
    );
  });
}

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
      deviceScaleFactor: 2,
      reducedMotion: width === 390 ? "reduce" : "no-preference",
    });
    page.setDefaultTimeout(10000);
    page.on("pageerror", (e) => errors.push(page.url() + " " + e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(page.url() + " " + m.text());
    });
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    for (const theme of ["dark", "light"] as const) {
      await page.emulateMedia({ colorScheme: theme });
      for (const path of ["/", ...sections, "/orrery", "/shore", "/elements"]) {
        assert.equal(
          (await page.goto(path, { waitUntil: "networkidle" }))?.status(),
          200,
          path,
        );
        if (path === "/" || sections.includes(path)) {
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
          if (process.env.SCREENSHOTS) {
            const name =
              path === "/"
                ? "home"
                : path === "/games"
                  ? "games-hub"
                  : path.slice(1);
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
        }
        if (path === "/") {
          await checkHome(page, width);
          if (theme === "light") {
            const notes = page.locator('.dest-card[href="/notes"] b');
            assert.equal(
              await notes.evaluate((el) => getComputedStyle(el).color),
              "rgb(138, 97, 14)",
              "Use the accessible light gold for small Notes text",
            );
          }
          const body = await page.locator("body").innerText();
          assert.doesNotMatch(
            body,
            /Breath of the Wild|Ocarina of Time|Witcher|Hades II|Factorio|BOTW|\bOOT\b|Tracked items|Public Read-Only|\d+ of \d+|\d+ (?:completed|checked|items)|\d+\s*\/\s*\d+|\d+%/i,
          );
          assert.match(
            body,
            /Staff Data Platform Architect and Systems Engineer/,
          );
          assert.deepEqual(
            await page
              .locator("footer a")
              .evaluateAll((links) => links.map((l) => l.getAttribute("href"))),
            site.lines.map((l) => l.href),
          );
          if (width === 390) {
            assert.equal(
              await page
                .locator(".orbit")
                .evaluate((el) => getComputedStyle(el).animationName),
              "none",
            );
          }
          for (const selector of [".planet", ".dest-card"]) {
            const links = page.locator(selector);
            assert.equal(await links.count(), 4);
            for (const [i, href] of sections.entries()) {
              const link = links.nth(i);
              assert.equal(await link.getAttribute("href"), href);
              if (width === 390) await link.click();
              else {
                await link.focus();
                await page.keyboard.press("Enter");
              }
              await page.waitForURL(baseURL + href);
              await page.locator("main h1").first().waitFor();
              await page
                .locator(`nav a[href="${href}"][aria-current]`)
                .waitFor();
              assert.equal(
                await page.evaluate(
                  () =>
                    getComputedStyle(document.documentElement).scrollBehavior,
                ),
                "auto",
                "Only the home page should scroll smoothly",
              );
              await page.goto("/", { waitUntil: "networkidle" });
            }
          }
        }
        if (path === "/work") {
          await page.getByRole("button", { name: "Pause" }).click();
          await page.getByRole("button", { name: "Backfill" }).click();
          await page.getByText(/Queue 8 · Lag 8/).waitFor();
          await page.getByRole("button", { name: "Resume" }).click();
          await page.getByText(/Lag 0 · Shown 8/).waitFor();
        }
        if (path === "/projects")
          assert.equal(await page.locator("main .dest-card").count(), 13);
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
      await page.getByText(note.title, { exact: false }).first().click();
      await page.waitForURL(baseURL + "/notes/" + note.slug);
      await page.getByText(note.body, { exact: true }).waitFor();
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
    await page.keyboard.press("Escape");
    await page.goto("/account");
    await page.waitForURL(baseURL + "/sign-in?next=%2Faccount");
    await page.locator("[name=password]").waitFor();
    await page.close();
  }
  assert.deepEqual(errors, []);
});
