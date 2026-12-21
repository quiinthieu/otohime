import test from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { site } from "../content/site.ts";

const baseURL = process.env.BASE_URL!;
assert.ok(["localhost", "127.0.0.1"].includes(new URL(baseURL).hostname));
const sections = ["/work", "/projects", "/notes", "/games"];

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
            /Breath of the Wild|Ocarina of Time|Witcher|BOTW|\bOOT\b|Tracked items|Public Read-Only|\d+\s*\/\s*\d+|\d+%/i,
          );
          assert.match(
            body,
            /Staff Data Platform Architect & Systems Engineer/,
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
