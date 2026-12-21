import test from "node:test";
import assert from "node:assert/strict";
import { games, empty, rules } from "./registry.ts";
import {
  apply,
  denied,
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
import { keys } from "./model.ts";

test("complete Canvas catalogs with distinct progress keys", () => {
  assert.deepEqual(
    games.map((g) => g.tabs.map((t) => t.items.length)),
    [
      [135, 70, 53, 0],
      [65, 0, 0],
      [101, 180, 36, 38, 21],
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
test("only Better Auth owners write", () => {
  assert.equal(denied(null), 401);
  for (const role of ["admin", "user", "owner,user", null])
    assert.equal(denied({ user: { role } }), 403);
  assert.equal(denied({ user: { role: "owner" } }), 0);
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
