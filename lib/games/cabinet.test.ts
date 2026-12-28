import test from "node:test";
import assert from "node:assert/strict";
import { armory, decks, oilTier, summarize } from "./cabinet.ts";
import { empty, games, tracked, rules } from "./registry.ts";
import { keys } from "./model.ts";
import { apply, completeChild, fairies, validate } from "./import-parsers.ts";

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
    [1001, 0, 0, 0, 0, 0],
  );
  assert.deepEqual(
    summary.worlds.map((w) => w.total),
    [258, 65, 365, 313],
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
    totk: {},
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
    [2, 0, 2, 0],
  );
  assert.deepEqual(
    summary.worlds.map((w) => w.earned),
    [["Master Sword"], ["Adult's Wallet", "Echo Gem"], [], []],
  );
  assert.equal(summary.earnedCount, 3);
  assert.deepEqual(
    summary.featured.map((item) => item.name),
    ["Master Sword", "Adult's Wallet", "Echo Gem"],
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
      for (const key of keys(item))
        archive[g.slug][key] = Number(rules.get(g.slug)!.get(key));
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
    [1001, 100, 24, 692, 255, 12],
  );
  assert.equal(
    armory(archive.botw)
      .flatMap((g) => g.pieces)
      .filter((i) => i.maxed).length,
    70,
  );
  assert.equal(full.earnedCount, 117);
  assert.deepEqual(
    full.featured.map(({ game }) => game.slug),
    ["botw", "oot", "witcher-3", "totk", "botw", "oot"],
  );
  assert.ok(full.worlds.every((w) => w.percent === 100));
  assert.equal(full.worlds[2].disciplines["Missables Cleared"], "51/51");
  const kingdom = full.worlds[3].earned;
  assert.ok(kingdom.includes("Skyview Towers · 15/15"));
  assert.ok(kingdom.includes("Dragon’s Tears"));
  assert.ok(kingdom.includes("All 1,000 Korok Seeds"));
  assert.ok(kingdom.includes("All 31 Old Maps"));
  assert.ok(kingdom.includes("Paraglider Fabrics · 58/58"));
  // Fixed armor groups count once collected but never earn a star trophy.
  assert.equal(kingdom.filter((name) => name.endsWith(" ★★★★")).length, 35);
  assert.ok(!kingdom.includes("Mystic ★★★★"));
  assert.deepEqual(full.worlds[3].disciplines, {
    Journey: "54/54",
    Armory: "135/135",
    Fabrics: "58/58",
    Towers: "15/15",
    Tears: "12/12",
    Medals: "6/6",
  });
  assert.equal(kingdom.filter((name) => name.endsWith(" Medal")).length, 6);
  assert.equal(full.worlds[2].earned.length, 18);
  assert.equal(full.worlds[1].earned.length, 8);
  assert.ok(
    decks(archive["witcher-3"]).every(
      (d) => d.unique === d.names && d.copies === d.total,
    ),
  );
});

test("rating and review are independent of all milestones", () => {
  const archive = empty();
  for (const { slug } of games)
    archive[slug] = { rating: 10, review: "Loved it" };
  const summary = summarize(archive);
  assert.equal(summary.total, 1001);
  assert.equal(summary.completed, 0);
  assert.ok(summary.worlds.every((w) => !w.percent && !w.earned.length));
});

test("TotK counts completed targets once and only awards finished groups", () => {
  const p = {
    shrines: 151,
    lightroots: 120,
    "medal:flux": 1,
    "glide-mask": 1,
    "star:glide-mask": 3,
  };
  const partial = summarize({ ...empty(), totk: p });
  const world = partial.worlds[3];
  assert.deepEqual([world.completed, world.total, world.percent], [2, 313, 1]);
  assert.equal(partial.stars, 3);
  assert.equal(partial.starLimit, 692);
  assert.equal(world.disciplines.Armory, "1/135");
  assert.equal(world.disciplines.Fabrics, "0/58");
  assert.deepEqual(world.earned, [
    "All 120 Lightroots",
    "Flux Construct Medal",
  ]);
  const full = summarize({
    ...empty(),
    totk: { ...p, shrines: 152, "star:glide-mask": 4 },
  });
  assert.equal(full.worlds[3].completed, 4);
  assert.equal(full.worlds[3].percent, 1);
  assert.ok(full.worlds[3].earned.includes("All 152 Shrines of Light"));
});

test("one OoT patch finishes all 73 keys and preserves the playthrough", () => {
  const prior = {
    thoughts: 42,
    song: "LA",
    rating: 8.5,
    review: "A classic",
    [fairies[1]]: 1,
    order: fairies[1],
  };
  const delta = validate("oot", completeChild);
  assert.equal(Object.keys(delta).length, 74);
  const oot = apply("oot", prior, delta, "patch");
  const keysToComplete = games[1].tabs.flatMap(tracked).flatMap(keys);
  assert.equal(keysToComplete.length, 73);
  assert.ok(keysToComplete.every((key) => oot[key] === 1));
  assert.deepEqual(oot, {
    ...prior,
    ...delta,
    order: [fairies[1], ...fairies.filter((id) => id !== fairies[1])].join(","),
  });
  const world = summarize({ ...empty(), oot }).worlds[1];
  assert.deepEqual(
    [world.completed, world.total, world.percent],
    [65, 65, 100],
  );
  assert.equal(world.earned.length, 8);
  assert.equal(world.earned[1], "Echo Gem");
  assert.equal(world.disciplines.Skulltulas, "100/100");
});
