import assert from "node:assert/strict";
import test from "node:test";
import sharp from "sharp";
import { rooms, sections } from "../content/sections.ts";
import { site } from "../content/site.ts";

test("the four rooms match the main navigation in thread order", () => {
  assert.deepEqual(
    rooms.map(({ title, href }) => [title, href]),
    [
      ["Work", "/work"],
      ["Projects", "/projects"],
      ["Notes", "/notes"],
      ["Games", "/games"],
    ],
  );
  assert.deepEqual(
    sections.slice(1),
    rooms.map(({ title, href, note }) => ({ title, href, note })),
  );
});

test("the seasonal focus and room descriptions stay general", () => {
  assert.deepEqual(
    site.focus.map((item) => item.label),
    ["Work", "Craft", "Off-clock"],
  );
  for (const text of [
    ...site.focus.map((item) => item.description),
    ...rooms.flatMap(Object.values),
    ...sections.flatMap(Object.values),
  ]) {
    assert.doesNotMatch(
      text,
      /Tears of the Kingdom|\bTOTK\b|Breath of the Wild|Ocarina of Time|Witcher|Gwent|Zelda|\bBOTW\b|\bOOT\b|Hades II|Factorio|\d+\s*\/\s*\d+|\d+\s*%|\d+ (?:worlds|milestones)|\d+ of \d+|\d+ (?:complete|checked|items)/i,
    );
  }
});

test("both Atelier portraits retain their full-resolution canvas and matching ground", async () => {
  for (const mode of ["light", "dark"]) {
    const portrait = sharp("public/portrait-atelier-" + mode + ".webp");
    const { width, height, format } = await portrait.metadata();
    assert.deepEqual([width, height, format], [864, 1152, "webp"]);
    const corner = await portrait
      .extract({ left: 0, top: 0, width: 20, height: 20 })
      .resize(1, 1)
      .raw()
      .toBuffer();
    assert.ok(
      corner.every((value) => (mode === "light" ? value > 190 : value < 65)),
      mode,
    );
  }
});
