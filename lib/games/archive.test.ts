import assert from "node:assert/strict";
import test from "node:test";
import { archiveFromRows, sameOrigin } from "./archive.ts";

test("public archive keeps dates and public data without modifying private saves", () => {
  const updatedAt = new Date("2026-11-30T23:59:00Z");
  const rows = [
    {
      gameSlug: "witcher-3",
      updatedAt,
      progress: { Region: "Velen", Notes: "private", "Next steps": "later" },
    },
    { gameSlug: "oot", updatedAt, progress: { song: "LA" } },
    { gameSlug: "unknown", updatedAt, progress: {} },
  ];
  const { archive, updatedAt: dates } = archiveFromRows(rows, "public");
  assert.deepEqual(archive, {
    botw: {},
    oot: { song: "LA" },
    "witcher-3": { Region: "Velen" },
  });
  assert.deepEqual(dates, {
    oot: updatedAt.toISOString(),
    "witcher-3": updatedAt.toISOString(),
  });
  assert.deepEqual(archiveFromRows(rows, "owner").archive["witcher-3"], {
    Region: "Velen",
    Notes: "private",
    "Next steps": "later",
  });
  assert.deepEqual(archiveFromRows([], "public").updatedAt, {});
});

test("origin takes priority and only missing Origin permits a same-origin fetch fallback", () => {
  const origin = "https://example.test";
  const accepts = (headers: Record<string, string>) =>
    sameOrigin(new Request(origin + "/api/games/import", { headers }));
  assert.ok(accepts({ origin }));
  assert.ok(accepts({ "sec-fetch-site": "same-origin" }));
  assert.ok(!accepts({}));
  assert.ok(!accepts({ "sec-fetch-site": "same-site" }));
  for (const value of [
    "",
    "null",
    "http://example.test",
    origin + ":8080",
    "https://other.test",
  ])
    assert.ok(!accepts({ origin: value, "sec-fetch-site": "same-origin" }));
});
