import test from "node:test";
import assert from "node:assert/strict";
import { armory, decks, oilTier, summarize } from "./cabinet.ts";
import { empty, games, tracked } from "./registry.ts";
import { keys } from "./model.ts";

test("an empty cabinet counts tracked entries only, with no unearned trophies", () => {
  const summary = summarize(empty());
  assert.deepEqual(
    [
      summary.total,
      summary.completed,
      summary.percent,
      summary.copies,
      summary.stars,
      summary.skulls,
    ],
    [688, 0, 0, 0, 0, 0],
  );
  assert.deepEqual(
    summary.worlds.map((w) => w.total),
    [258, 65, 365],
  );
  assert.ok(summary.worlds.every((w) => w.percent === 0 && !w.earned.length));
  assert.deepEqual(summary.featured, []);
  assert.equal(summary.earnedCount, 0);
  assert.equal(oilTier({}, "beast"), "Uncrafted");
  assert.equal(
    armory({})
      .flatMap((g) => g.pieces)
      .filter((i) => i.rank !== null).length,
    70,
  );
});

test("the shelf distinguishes partial stars, bean pairs and individual Gwent copies", () => {
  const archive = {
    botw: { "star:hylian-hood": 3, "hylian-hood": 1, "master-sword": 1 },
    oot: { skulltulas: 20, s7_bean_zr: 1 },
    "witcher-3": {
      "nr-14": 1,
      "nr-16": 1,
      "beast:basic": 1,
      "beast:enhanced": 1,
      Notes: "private",
      "Next steps": "hidden",
    },
  };
  const summary = summarize(archive);
  assert.deepEqual(
    summary.worlds.map((w) => w.completed),
    [2, 0, 2],
  );
  assert.deepEqual(
    summary.worlds.map((w) => w.earned),
    [["Master Sword"], ["Adult's Wallet", "Stone of Agony"], []],
  );
  assert.equal(summary.earnedCount, 3);
  assert.deepEqual(
    summary.featured.map((item) => item.name),
    ["Master Sword", "Adult's Wallet", "Stone of Agony"],
  );
  assert.equal(summary.stars, 3);
  assert.equal(summary.maxed, 0);
  assert.equal(summary.copies, 2);
  assert.equal(summary.worlds[1].disciplines["Beans planted"], "1/8");
  assert.equal(decks(archive["witcher-3"])[0].unique, 1);
  assert.equal(oilTier(archive["witcher-3"], "beast"), "Enhanced +25%");
  assert.doesNotMatch(
    JSON.stringify(summary.worlds.map((w) => w.description)),
    /private|hidden/,
  );
});

test("every catalog milestone has a path to completion", () => {
  const archive = empty();
  for (const g of games) {
    for (const item of g.tabs.flatMap(tracked))
      for (const key of keys(item)) archive[g.slug][key] = item.tiers ? 4 : 1;
  }
  archive.oot.skulltulas = 100;
  const full = summarize(archive);
  assert.deepEqual(
    [
      full.completed,
      full.percent,
      full.maxed,
      full.stars,
      full.copies,
      full.superior,
    ],
    [688, 100, 24, 280, 255, 12],
  );
  assert.equal(
    armory(archive.botw)
      .flatMap((g) => g.pieces)
      .filter((i) => i.maxed).length,
    70,
  );
  assert.equal(full.earnedCount, 61);
  assert.deepEqual(
    full.featured.map(({ game }) => game.slug),
    ["botw", "oot", "witcher-3", "botw", "oot", "witcher-3"],
  );
  assert.ok(full.worlds.every((w) => w.percent === 100));
  assert.equal(full.worlds[2].disciplines["Missables Cleared"], "51/51");
  assert.equal(full.worlds[2].earned.length, 18);
  assert.equal(full.worlds[1].earned.length, 8);
  assert.ok(
    decks(archive["witcher-3"]).every(
      (d) => d.unique === d.names && d.copies === d.total,
    ),
  );
});

test("rating and review are independent of all 688 milestones", () => {
  const archive = empty();
  for (const { slug } of games)
    archive[slug] = { rating: 10, review: "Loved it" };
  const summary = summarize(archive);
  assert.equal(summary.total, 688);
  assert.equal(summary.completed, 0);
  assert.ok(summary.worlds.every((w) => !w.percent && !w.earned.length));
});
