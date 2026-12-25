import assert from "node:assert/strict";
import test from "node:test";
import { rules } from "./registry.ts";
import { archiveFromRows, archiveResponse, sameOrigin } from "./archive.ts";

test("progress responses identify the projection used to filter private notes", async () => {
  const progress = { Notes: "private", review: "public" };
  const rows = [{ gameSlug: "witcher-3", updatedAt: new Date(), progress }];
  for (const access of ["owner", "public"] as const) {
    const response = archiveResponse(archiveFromRows(rows, access));
    assert.equal(response.headers.get("x-archive-access"), access);
    assert.equal(response.headers.get("cache-control"), "private, no-store");
    assert.deepEqual(
      (await response.json())["witcher-3"],
      access === "owner" ? progress : { review: "public" },
    );
  }
});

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
    totk: {},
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

test("TotK notes stay in the owner projection only", async () => {
  const shown = {
    rating: 9.5,
    review: "Above the clouds",
    shrines: 4,
    maps: 31,
    "glide-mask": 1,
    "star:glide-mask": 4,
    "majoras-mask": 1,
    "fabric:sage-of-spirit": 1,
    "horse:epona": 1,
    "solemn:fifth": 1,
  };
  const progress = { ...shown, Notes: "private", "Next steps": "later" };
  const rows = [{ gameSlug: "totk", updatedAt: new Date(), progress }];
  const guest = archiveFromRows(rows, "public");
  assert.deepEqual(guest.archive.totk, shown);
  assert.deepEqual((await archiveResponse(guest).json()).totk, shown);
  assert.deepEqual(archiveFromRows(rows, "owner").archive.totk, progress);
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

test("public projection removes every notes rule across the registry", () => {
  for (const [gameSlug, fields] of rules) {
    // Simulate a private field added to any game, outside the Witcher snapshot.
    fields.set("journal", "notes");
    try {
      const shared = { rating: 8.5, review: "Worth a second visit." };
      const progress = { ...shared, journal: "secret" };
      const rows = [{ gameSlug, progress, updatedAt: new Date() }];
      assert.deepEqual(
        archiveFromRows(rows, "public").archive[gameSlug],
        shared,
      );
      assert.deepEqual(
        archiveFromRows(rows, "owner").archive[gameSlug],
        progress,
      );
    } finally {
      fields.delete("journal");
    }
  }
});
