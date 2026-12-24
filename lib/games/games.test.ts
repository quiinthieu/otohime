import test from "node:test";
import assert from "node:assert/strict";
import { games, empty, rules } from "./registry.ts";
import {
  apply,
  exportCode,
  parseImport,
  validate,
  LIMIT,
} from "./import-parsers.ts";
import { BOTW_DATA, BOTW_UPGRADES, BOTW_RECIPES } from "./data/hyrule.ts";
import { SECTIONS } from "./data/temple.ts";
import {
  PHASES,
  CARDS,
  OILS,
  FACTIONS,
  roadmap,
  LOOT_DATABASE,
  SKILL_STEPS,
  QUADRANTS,
} from "./data/continent.ts";
import { cards } from "./data/witcher.ts";
import { keys, stats } from "./model.ts";
import { armor, counters, medals, tears, towers, totk } from "./data/totk.ts";

test("TotK tracks sets, full exploration targets and the separate final Tear", () => {
  assert.equal(totk.meta, "The Legend of Zelda · Switch 2");
  assert.equal(towers.length, 15);
  assert.equal(new Set(towers.map((i) => i.name)).size, 15);
  assert.equal(tears.length, 12);
  assert.equal(tears[11].name, "Final Tear");
  assert.deepEqual(
    medals.map((i) => parseInt(i.detail)),
    [87, 69, 4, 35, 40, 14],
  );
  const gear = armor.flatMap((g) => g.pieces);
  assert.equal(gear.filter((i) => i.upgrade).length, 25);
  const targets = [gear[0], counters[0]];
  assert.deepEqual(
    stats(targets, { "glide-mask": 1, "star:glide-mask": 3, shrines: 152 }),
    { completed: 1, total: 2, percent: 50 },
  );
});

test("complete Canvas catalogs with distinct progress keys", () => {
  assert.deepEqual(
    games.map((g) => g.tabs.map((t) => t.items.length)),
    [
      [135, 70, 53, 0],
      [65, 0, 0],
      [101, 180, 36, 38, 21],
      [50, 11, 28, 0],
    ],
  );
  assert.deepEqual(
    [
      BOTW_DATA.length,
      BOTW_UPGRADES.length,
      new Set(BOTW_RECIPES.map((i) => i.category)).size,
      SECTIONS.length,
      PHASES.length,
      FACTIONS.length,
      OILS.length,
      roadmap.length,
      LOOT_DATABASE.length,
      QUADRANTS.length,
      SKILL_STEPS.length,
    ],
    [40, 24, 6, 10, 7, 6, 12, 4, 11, 4, 15],
  );
  assert.ok(BOTW_UPGRADES.every((g) => g.tiers.length === 4));
  assert.equal(cards.filter((c) => !isNeutralSpecial(c.id)).length, 173);
  function isNeutralSpecial(id: string) {
    return CARDS.some(
      (c) =>
        c.id === id &&
        c.faction === "neutral" &&
        ["Weather", "Special"].includes(c.row),
    );
  }
  assert.equal(new Set(cards.flatMap(keys)).size, 255);
  for (const g of games)
    assert.equal(
      rules.get(g.slug)?.size,
      g.tabs
        .flatMap((t) => t.items)
        .filter((i) => !i.id.startsWith("loot"))
        .flatMap(keys).length + Object.keys(g.fields ?? {}).length,
    );
});
test("TotK bounds and four-world backups include only catalogued fields", () => {
  const bounds = {
    shrines: 152,
    lightroots: 120,
    wills: 20,
    energy: 45,
    caves: 147,
    wells: 58,
    signs: 81,
    koroks: 1000,
    stones: 12,
    schematics: 34,
    compendium: 509,
    "tower:landing": 1,
    "tear:12": 1,
    "glide-mask": 1,
    "star:glide-mask": 4,
  };
  for (const [id, max] of Object.entries(bounds)) {
    assert.equal(rules.get("totk")?.get(id), max);
    for (const value of [-1, max + 1, 0.5, Infinity, NaN, String(max)])
      assert.throws(() => validate("totk", { [id]: value }));
  }
  for (const id of ["star:archaic-tunic", "tear:13", "tower:unknown"])
    assert.throws(() => validate("totk", { [id]: 1 }));
  const archive = {
    botw: { "old-shirt": 1 },
    oot: { skulltulas: 14 },
    "witcher-3": { Level: 3 },
    totk: {
      ...bounds,
      Notes: "sky",
      "Next steps": "dive",
      rating: 8.5,
      review: "Beautiful",
    },
  };
  assert.deepEqual(parseImport(exportCode(archive)).games, archive);
  assert.deepEqual(apply("totk", {}, { "star:glide-mask": 3 }, "merge"), {
    "glide-mask": 1,
    "star:glide-mask": 3,
  });
  assert.deepEqual(
    apply("totk", archive.totk, { "glide-mask": 0 }, "patch")[
      "star:glide-mask"
    ],
    undefined,
  );
});

const code = (v: unknown) => btoa(JSON.stringify(v));
test("BOTW array, hash, upgrades, recipes and archive round trip", () => {
  assert.equal(parseImport(code(["old-shirt"])).games.botw["old-shirt"], 1);
  const games = parseImport(
    "https://local/#" +
      code({ c: ["rec-meat-skewer"], u: { "hylian-hood": 4 } }),
  ).games;
  assert.equal(games.botw["star:hylian-hood"], 4);
  for (const v of [games, { ...empty(), ...games }])
    assert.deepEqual(parseImport(exportCode(v)).games, v);
});
test("OOT code and full state", () => {
  const c = { s4_fairy_dmt: true },
    b = { s7_bean_zr: { bean: true, bugs: false } },
    f = ["s4_fairy_dmt"],
    sc = ["L", "L", "R"];
  const p = parseImport(code({ v: 1, c, b, f, sc, sk: 25, ft: 1 })).games.oot;
  assert.deepEqual(
    p,
    parseImport(
      JSON.stringify({
        checked: c,
        beans: b,
        fairyOrder: f,
        skulltulas: 25,
        fairyThoughts: 1,
        scarecrow: sc,
      }),
    ).games.oot,
  );
  assert.equal(p.song, "LLR");
  assert.equal(p["s7_bean_zr:bugs"], 0);
});
test("Witcher JSON targets one tracker, keeps copy IDs and infers oils", () => {
  for (const [kind, key, id] of [
    ["QUEST", "doneIds", "q-p0-01"],
    ["GWENT", "collectedIds", "nr-01"],
    ["BLADE_OILS", "craftedKeys", "necrophage:superior"],
  ]) {
    const plan = parseImport(
      JSON.stringify({
        version: 1,
        app: "W3_" + kind + "_TRACKER",
        [key]: [id],
      }),
    );
    const p = apply(
      "witcher-3",
      { Level: 3 },
      plan.games["witcher-3"],
      "replace",
      plan.scope,
    );
    assert.equal(p.Level, 3);
    assert.equal(p[id], 1);
    if (kind === "BLADE_OILS") {
      assert.equal(p["necrophage:basic"], 1);
      assert.equal(
        apply("witcher-3", p, { "necrophage:enhanced": 0 }, "patch")[id],
        undefined,
      );
    }
  }
});
test("reject malformed, polluted, oversize, out of range and cross-tracker data", () => {
  for (const raw of [
    "?",
    " ".repeat(LIMIT + 1),
    '{"c":[],"u":{"__proto__":{}}}',
    code(["constructor"]),
    code({ c: [], u: { "hylian-hood": 5 } }),
    code({ c: ["no"] }),
    code({ app: "W3_GWENT_TRACKER", version: 1, collectedIds: ["q-p0-01"] }),
    code({ app: "OTOHIME", version: 1, games: { oot: { song: "LLLLLLLLL" } } }),
  ])
    assert.throws(() => parseImport(raw));
  for (const p of [
    { skulltulas: 101 },
    { skulltulas: 1.5 },
    { song: "Q" },
    { order: "bogus" },
    { constructor: 1 },
  ])
    assert.throws(() => validate("oot", p));
});
test("reject malformed OOT preferences, merge stars, replace only Gwent", () => {
  const full = {
    checked: {},
    beans: {},
    fairyOrder: [],
    skulltulas: 0,
    fairyThoughts: 0,
    scarecrow: [],
  };
  for (const extra of [
    { theme: "pink" },
    { collapsed: { s9: 1 } },
    { muted: 3 },
  ]) {
    assert.throws(() => parseImport(JSON.stringify({ ...full, ...extra })));
  }
  assert.equal(
    apply(
      "botw",
      { "star:hylian-hood": 4 },
      { "star:hylian-hood": 2 },
      "merge",
    )["star:hylian-hood"],
    4,
  );
  const plan = parseImport(
    JSON.stringify({
      app: "W3_GWENT_TRACKER",
      version: 1,
      collectedIds: ["nr-01"],
    }),
  );
  assert.deepEqual(
    apply(
      "witcher-3",
      { "nr-02": 1, "q-p0-01": 1 },
      plan.games["witcher-3"],
      "replace",
      plan.scope,
    ),
    { "nr-01": 1, "q-p0-01": 1 },
  );
});

test("personal scores and verdicts validate, round trip and clear independently", () => {
  for (const { slug } of games) {
    for (let rating = 1; rating <= 10; rating += 0.5)
      assert.deepEqual(validate(slug, { rating }), { rating });
    for (const rating of [
      -1,
      0,
      0.5,
      9.3,
      10.5,
      NaN,
      Infinity,
      -Infinity,
      true,
      false,
      null,
      "9.5",
      "bad",
      [],
      {},
    ])
      assert.throws(() => validate(slug, { rating }));
    for (const review of [0, null, false, "x".repeat(281), "bad\0"])
      assert.throws(() => validate(slug, { review }));
    const verdict = { rating: 9.5, review: "世".repeat(280) };
    const archive = { [slug]: verdict };
    assert.deepEqual(parseImport(exportCode(archive)).games, archive);
    const lower = parseImport(exportCode({ [slug]: { rating: 8 } }));
    for (const mode of ["patch", "merge"] as const)
      assert.deepEqual(apply(slug, verdict, lower.games[slug], mode), {
        ...verdict,
        rating: 8,
      });
    const trimmed = validate(slug, { review: "  " + verdict.review + " " });
    assert.equal(trimmed.review, verdict.review);
    const unrated = apply(
      slug,
      verdict,
      validate(slug, { rating: "" }),
      "patch",
    );
    assert.deepEqual(unrated, { review: verdict.review });
    assert.deepEqual(
      apply(slug, unrated, validate(slug, { review: "  " }), "patch"),
      {},
    );
  }
});

test("legacy replacement clears only the original trackers", () => {
  const personal = { rating: 9, review: "A keeper" };
  for (const raw of [
    code({ v: 1, c: {}, b: {}, f: [], sc: [], sk: 0, ft: 0 }),
    code({
      checked: {},
      beans: {},
      fairyOrder: [],
      scarecrow: [],
      skulltulas: 0,
      fairyThoughts: 0,
    }),
    code([]),
  ]) {
    const plan = parseImport(raw);
    const [slug] = Object.keys(plan.games);
    const prior =
      slug === "oot"
        ? {
            ...personal,
            s7_bean_zr: 1,
            "s7_bean_zr:bugs": 1,
            thoughts: 3,
            song: "LA",
          }
        : { ...personal, "old-shirt": 1, "star:hylian-hood": 4 };
    assert.deepEqual(
      apply(slug, prior, plan.games[slug], "replace", plan.scope),
      personal,
    );
  }
  for (const key of ["rating", "review"])
    assert.throws(() => parseImport(code([key])));
});
