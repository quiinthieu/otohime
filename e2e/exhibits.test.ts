import test from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { site } from "../content/site.ts";

test("each exhibit loads independently and has a way back", async (t) => {
  const baseURL = process.env.BASE_URL!;
  assert.ok(["localhost", "127.0.0.1"].includes(new URL(baseURL).hostname));
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--mute-audio"],
  });
  t.after(() => browser.close());
  const errors: string[] = [];
  const paths = [...site.projectList.map((p) => p.href), "/zine", "/ryugu"];
  assert.equal(new Set(paths).size, 13);
  for (const width of [1280, 390])
    for (const path of paths) {
      const page = await browser.newPage({
        baseURL,
        viewport: { width, height: 900 },
        reducedMotion: width === 390 ? "reduce" : "no-preference",
      });
      page.on("pageerror", (e) => errors.push(path + " " + e.message));
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(path + " " + m.text());
      });
      page.on("response", (r) => {
        if (r.status() >= 400) errors.push(path + " " + r.url());
      });
      await page.goto("/projects", { waitUntil: "networkidle" });
      const loaded = page.waitForResponse(
        (r) =>
          r.request().isNavigationRequest() &&
          new URL(r.url()).pathname === path,
      );
      await page.locator(`main a[href="${path}"]`).click();
      assert.equal((await loaded).status(), 200, path);
      await page.waitForURL(baseURL + path, { waitUntil: "networkidle" });
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        path,
      );
      if (path === "/zine")
        assert.ok(await page.locator(".zine-layout").count());
      const back = page.locator('a[href="/"], a[href="/projects"]').first();
      await back.waitFor({ timeout: 5000 });
      const target = await back.getAttribute("href");
      await back.click({ timeout: 5000 });
      await page.waitForURL(baseURL + target);
      await page.getByRole("navigation", { name: "Main" }).waitFor();
      await page.close();
    }
  assert.deepEqual(errors, []);
});
