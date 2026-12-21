import assert from "node:assert/strict";
import test from "node:test";
import { rooms, sections } from "../content/sections.ts";
import { site } from "../content/site.ts";

test("the four rooms match the main navigation in orrery order", () => {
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
    ...rooms.map((room) => room.description),
  ]) {
    assert.doesNotMatch(
      text,
      /Breath of the Wild|Ocarina of Time|Witcher|\bBOTW\b|\bOOT\b|Hades II|Factorio|\d+\s*\/\s*\d+|\d+%/i,
    );
  }
});
