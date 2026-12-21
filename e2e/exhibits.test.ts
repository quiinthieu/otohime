import test from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { site } from "../content/site.ts";

test("each exhibit loads independently and has a way back", async (t) => {
  const baseURL = process.env.BASE_URL!;
  assert.ok(["localhost", "127.0.0.1"].includes(new URL(baseURL).hostname));
  const browser = await chromium.launch({ channel: "chrome", args: ["--mute-audio"] });
  t.after(() => browser.close());
  const errors: string[] = [];
  const paths = [...site.projectList.map((p) => p.href), "/zine", "/ryugu"];
  assert.equal(new Set(paths).size, 13);
  for (const path of paths) {
    const page = await browser.newPage({ baseURL });
    page.on("pageerror", (e) => errors.push(path + " " + e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(path + " " + m.text());
    });
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(path + " " + r.url());
    });
    assert.equal((await page.goto(path, { waitUntil: "networkidle" }))?.status(), 200, path);
    await page.locator('a[href="/"], a[href="/projects"]').first().waitFor({timeout: 5000});
    await page.close();
  }
  assert.deepEqual(errors, []);
});
