import test from "node:test";
import assert from "node:assert/strict";
import { games, empty, milestones, rules } from "./registry.ts";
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
import { distinct, keys, stats } from "./model.ts";
import {
  armor,
  counters,
  fabrics,
  keyItems,
  medals,
  tears,
  towers,
  totk,
} from "./data/totk.ts";
import { fairies } from "./import-parsers.ts";
import { reviewLimit } from "./rating.ts";
import pr50 from "./fixtures/totk-pr50-rules.json" with { type: "json" };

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
  assert.equal(gear.length, 135);
  assert.equal(new Set(gear.map((i) => i.id)).size, 135);
  assert.equal(gear.filter((i) => i.upgrade).length, 103);
  const count = (list: string[]) =>
    Object.fromEntries(
      distinct(list).map((v) => [v, list.filter((x) => x === v).length]),
    );
  assert.deepEqual(count(gear.map((i) => i.slot!)), {
    Body: 38,
    Legs: 38,
    Head: 58,
    "Full Set": 1,
  });
  assert.equal(
    gear.find((i) => i.slot === "Full Set")?.name,
    "Ancient Hero’s Aspect",
  );
  // Great Fairies cannot upgrade these, so they have no star key at all.
  const fixed = gear.filter((i) => !i.upgrade).map((i) => i.id);
  assert.equal(fixed.length, 32);
  for (const id of [
    "archaic-tunic",
    "mystic-robe",
    "majoras-mask",
    "korok-mask",
    "dark-hood",
    "island-lobster-shirt",
    "bokoblin-mask",
  ])
    assert.ok(fixed.includes(id), id);
  // Amiibo only repeat in-game armor; nothing in the armory is amiibo-only.
  const amiibo = gear.filter((i) => i.source === "In-Game + Amiibo");
  assert.equal(amiibo.length, 26);
  assert.deepEqual(count(gear.map((i) => i.source!)), {
    "In-Game": 109,
    "In-Game + Amiibo": 26,
  });
  assert.ok(amiibo.every((i) => i.upgrade && / amiibo\.$/.test(i.detail)));
  assert.match(
    gear.find((i) => i.id === "cap-of-twilight")!.detail,
    /Link \(Twilight Princess\) or Link \(Super Smash Bros\.\)/,
  );
  assert.equal(
    gear.find((i) => i.id === "tunic-of-the-wild")?.source,
    "In-Game",
  );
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
      [54, 50, 12, 135, 58, 58, 0],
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
  // TotK reuses catalog entries on the gear and progression tabs.
  for (const g of games)
    assert.equal(
      rules.get(g.slug)?.size,
      new Set(
        g.tabs
          .flatMap((t) => t.items)
          .filter((i) => !i.id.startsWith("loot"))
          .flatMap(keys),
      ).size + Object.keys(g.fields ?? {}).length,
    );
  assert.equal(rules.get("totk")?.size, 420);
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
    maps: 31,
    stones: 12,
    schematics: 34,
    compendium: 509,
    "tower:landing": 1,
    "tear:12": 1,
    "glide-mask": 1,
    "star:glide-mask": 4,
    "majoras-mask": 1,
    "fabric:sage-of-spirit": 1,
    "horse:epona": 1,
    "arm:biggoron": 1,
  };
  for (const [id, max] of Object.entries(bounds)) {
    assert.equal(rules.get("totk")?.get(id), max);
    for (const value of [-1, max + 1, 0.5, Infinity, NaN, String(max)])
      assert.throws(() => validate("totk", { [id]: value }));
  }
  for (const id of [
    "star:archaic-tunic",
    "star:majoras-mask",
    "star:dark-hood",
    "star:fabric:pixel",
    "tear:13",
    "tower:unknown",
  ])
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

test("TotK fabrics separate 29 in-game finds from 29 amiibo exclusives", () => {
  assert.equal(fabrics.length, 58);
  assert.equal(new Set(fabrics.map((i) => i.id)).size, 58);
  const inGame = fabrics.filter((i) => i.source === "In-Game");
  const amiibo = fabrics.filter((i) => i.source === "Amiibo-Exclusive");
  assert.deepEqual([inGame.length, amiibo.length], [29, 29]);
  assert.ok(fabrics.every((i) => i.name.endsWith(" Fabric") && i.detail));
  assert.ok(
    amiibo.every(
      (i) => i.id === "fabric:sage-of-spirit" || i.detail.endsWith(" amiibo"),
    ),
  );
  assert.ok(inGame.every((i) => !/amiibo/i.test(i.detail)));
  for (const [id, figure] of [
    ["fabric:gerudo-king", "Ganondorf (Tears of the Kingdom)"],
    ["fabric:sage-of-wind", "Tulin"],
    ["fabric:mirror-of-twilight", "Wolf Link"],
    ["fabric:demon-king", "Ganondorf (Super Smash Bros.)"],
  ])
    assert.ok(fabrics.find((i) => i.id === id)?.detail.includes(figure), id);
  assert.equal(
    amiibo.find((i) => i.id === "fabric:demon-king")?.name,
    "Demon King Fabric",
  );
  const spirit = amiibo.find((i) => i.id === "fabric:sage-of-spirit")!;
  assert.equal(spirit.name, "Sage of Spirit Fabric");
  assert.equal(
    spirit.detail,
    "Scan the Tears of the Kingdom series amiibo for the fifth Sage",
  );
  assert.ok(inGame.some((i) => i.id === "fabric:ordinary"));
  // Three squads each run two “Bring Peace” adventures.
  assert.match(
    fabrics.find((i) => i.id === "fabric:monster-control-crew")!.detail,
    /all six “Bring Peace” adventures/,
  );
});

test("TotK key items cover abilities, vows, legendary, amiibo and horse gear", () => {
  const ids = new Set(keyItems.map((i) => i.id));
  for (const id of [
    "paraglider",
    "camera",
    "autobuild",
    "key:compendium",
    "key:heros-path",
    "key:sensor",
    "key:medallion-1",
    "key:medallion-2",
    "key:medallion-3",
    "key:earthwake",
    "vow:fifth",
    "solemn:fifth",
    "master-sword",
    "arm:hylian-shield",
    "arm:daybreaker",
    "keep:hestu",
    "keep:wells",
    "horse:epona",
    "horse:royal-saddle",
  ])
    assert.ok(ids.has(id), id);
  const legacy = keyItems.filter((i) => i.group === "Legacy & Amiibo Arms");
  assert.equal(legacy.length, 8);
  assert.ok(
    legacy
      .find((i) => i.id === "arm:dusk-claymore")
      ?.detail.endsWith("Ganondorf (Super Smash Bros.) amiibo"),
  );
  // Each legacy arm has an in-game source before its amiibo.
  assert.ok(
    legacy.every(
      (i) => i.source === "In-Game + Amiibo" && / · .+ amiibo$/.test(i.detail),
    ),
  );
  // Bargainer Statues restock six of them; the Dusk Bow is not for sale.
  assert.deepEqual(
    legacy
      .filter((i) => i.detail.includes("Bargainer Statues"))
      .map((i) => i.id),
    [
      "arm:biggoron",
      "arm:hero-sword",
      "arm:fierce-deity-sword",
      "arm:dusk-claymore",
      "arm:boomerang",
      "arm:sea-breeze-shield",
    ],
  );
  assert.deepEqual(
    keyItems.filter((i) => i.source === "Amiibo-Exclusive").map((i) => i.id),
    ["horse:epona"],
  );
  // Vows stay spoiler-safe: no sage names beyond the four temple companions.
  assert.ok(
    keyItems
      .filter((i) => i.group === "Sages’ Vows")
      .every((i) => !/Zelda|Ganondorf/.test(i.name + i.detail)),
  );
  // Shared entries reuse their original keys and count once.
  const shared = keyItems.filter((i) =>
    totk.tabs.some(
      (t) =>
        !["items", "progression"].includes(t.key) &&
        t.items.some((j) => j.id === i.id),
    ),
  );
  assert.deepEqual(
    shared.map((i) => i.id),
    [
      "paraglider",
      "camera",
      "autobuild",
      "master-sword",
      "fabric:koltins",
      "fabric:robbies",
      "fabric:addisons",
    ],
  );
  assert.equal(milestones(totk).length, 313);
});

test("every PR #50 TotK key keeps its bound so live saves load unchanged", () => {
  const saved = rules.get("totk")!;
  assert.equal(Object.keys(pr50).length, 118);
  for (const [id, bound] of Object.entries(pr50))
    assert.deepEqual(saved.get(id), bound, id);
  // A fully populated PR #50 row validates and survives a replace import.
  const row = Object.fromEntries(
    Object.entries(pr50).map(([id, bound]) => [
      id,
      typeof bound === "number"
        ? bound
        : bound === "rating"
          ? 9.5
          : "kept " + id,
    ]),
  );
  assert.deepEqual(validate("totk", row), row);
  assert.deepEqual(apply("totk", {}, row, "replace"), row);
  assert.deepEqual(apply("totk", row, {}, "merge"), row);
  assert.deepEqual(parseImport(exportCode({ totk: row })).games.totk, row);
});

test("a full four-world archive stays under the import limit and round trips", () => {
  const value = (id: string, bound: unknown) =>
    typeof bound === "number"
      ? bound
      : bound === "rating"
        ? 10
        : bound === "review"
          ? "r".repeat(reviewLimit)
          : bound === "notes"
            ? "n".repeat(3000)
            : Array.isArray(bound)
              ? bound.at(-1)
              : id === "song"
                ? "LRYXALRY"
                : id === "order"
                  ? fairies.join(",")
                  : "t".repeat(160);
  const archive = Object.fromEntries(
    games.map((g) => [
      g.slug,
      Object.fromEntries(
        [...rules.get(g.slug)!].map(([id, bound]) => [id, value(id, bound)]),
      ),
    ]),
  );
  const raw = exportCode(archive);
  const bytes = new TextEncoder().encode(raw).length;
  assert.ok(bytes < LIMIT / 2, bytes + " bytes");
  const body = JSON.stringify({ raw, mode: "replace" });
  assert.ok(new TextEncoder().encode(body).length < LIMIT);
  const plan = parseImport(raw);
  assert.deepEqual(plan.games, archive);
  for (const g of games) {
    assert.deepEqual(
      apply(g.slug, {}, plan.games[g.slug], "replace"),
      archive[g.slug],
    );
    assert.deepEqual(
      apply(g.slug, archive[g.slug], plan.games[g.slug], "merge"),
      archive[g.slug],
    );
  }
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
