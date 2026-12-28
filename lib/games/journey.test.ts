import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import { journeySteps, phases, totk } from "./data/totk.ts";
import { journey, readouts } from "./journey.ts";
import { summarize } from "./cabinet.ts";
import { validate } from "./import-parsers.ts";
import { empty, rules } from "./registry.ts";

test("all 413 PR #51 IDs, field types and limits are unchanged", () => {
  // Sorted [ID, rule] pairs from cbbc943, before adding the seven road keys.
  const original = [...rules.get("totk")!]
    .filter(([id]) => !id.startsWith("road:"))
    .sort(([a], [b]) => (a < b ? -1 : 1));
  assert.equal(original.length, 413);
  assert.equal(
    createHash("sha256").update(JSON.stringify(original)).digest("hex"),
    "f3e2fddc631a917e68fb729d1af88006422542e9c9a7b2bf3bf70f1634dbe525",
  );
});

test("the seven phases follow wall order and keep later identities out of the catalog", () => {
  assert.deepEqual(
    phases.map((phase) => phase.steps.length),
    [4, 14, 4, 13, 7, 7, 5],
  );
  assert.deepEqual(
    phases[2].steps.map((s) => s.id),
    ["rito", "goron", "zora", "gerudo"],
  );
  assert.deepEqual(
    phases[3].steps.map((s) => s.id),
    [
      "road:impa-temple",
      ...Array.from({ length: 12 }, (_, i) => "tear:" + (i + 1)),
    ],
  );
  assert.equal(new Set(journeySteps.map((s) => s.id)).size, 54);
  assert.ok(journeySteps.every((s) => s.name && s.detail));
  const copy = [...totk.tabs.flatMap((t) => t.items), ...journeySteps]
    .flatMap(({ name, detail, group }) => [name, detail, group])
    .concat(phases.flatMap(({ title, subtitle }) => [title, subtitle]));
  assert.doesNotMatch(
    copy.join(" "),
    /Mineru|Ganondorf|Demon (King|Dragon)|Light Dragon|draconification/i,
  );
});

test("Next Up takes the earliest gap, skips readouts and ends after all steps", () => {
  const p: Record<string, number> = {
    "great-sky-island": 1,
    paraglider: 1,
    rito: 1,
  };
  assert.equal(journey(p).active?.next?.id, "tower:landing");
  p["tower:landing"] = 1;
  assert.equal(journey(p).active?.next?.id, "road:hestu");
  for (const phase of phases) {
    for (const step of phase.steps) {
      if (p[step.id]) continue;
      const { active } = journey(p);
      assert.equal(active?.number, phase.number);
      assert.equal(active?.next?.id, step.id);
      p[step.id] = 1;
    }
  }
  assert.equal(journey(p).active, undefined);
  assert.equal(journey(p).completed, 54);
  delete p.camera;
  assert.equal(journey(p).active?.next?.id, "camera");
});

test("readouts follow existing counters, ownership and stars independently", () => {
  const meters = readouts({
    "tower:landing": 1,
    energy: 12,
    "glide-mask": 1,
    "star:glide-mask": 3,
    shrines: 7,
    lightroots: 5,
    wills: 4,
    "medal:flux": 1,
    "fabric:koltins": 1,
  });
  assert.deepEqual(
    Object.values(meters)
      .flat()
      .map((m) => [m.value, m.total]),
    [
      [1, 15],
      [12, 45],
      [3, 412],
      [7, 152],
      [5, 120],
      [4, 20],
      [1, 6],
      [1, 135],
      [1, 58],
    ],
  );
});

test("the default tab reuses 47 keys and adds exactly seven boolean stops", () => {
  assert.deepEqual(
    totk.tabs.map((tab) => tab.key),
    [
      "progression",
      "journey",
      "exploration",
      "armory",
      "fabrics",
      "items",
      "journal",
    ],
  );
  const ids = journeySteps.map((s) => s.id);
  const previous = new Set(
    totk.tabs.slice(1).flatMap((tab) => tab.items.map((i) => i.id)),
  );
  const added = ids.filter((id) => !previous.has(id));
  assert.deepEqual(added, [
    "road:hestu",
    "road:gazette",
    "road:fairy-tera",
    "road:fairy-mija",
    "road:fairy-cotera",
    "road:fairy-kaysa",
    "road:impa-temple",
  ]);
  assert.equal(previous.size, 306);
  for (const id of ids) assert.equal(rules.get("totk")!.get(id), 1);
  for (const id of added) {
    for (const value of [0, 1, true, false])
      assert.deepEqual(validate("totk", { [id]: value }), {
        [id]: Number(value),
      });
    for (const value of [-1, 2, 0.5, "1", null, {}, [], NaN, Infinity])
      assert.throws(() => validate("totk", { [id]: value }));
  }
  assert.throws(() => validate("totk", { "road:unknown": true }));
  assert.throws(() => validate("totk", { rito: true }));
  const saved = Object.fromEntries(ids.map((id) => [id, 1]));
  const summary = summarize({ ...empty(), totk: saved });
  assert.equal(summary.completed, 54);
  assert.equal(summary.worlds[3].completed, 54);
  assert.equal(summary.worlds[3].total, 313);
  assert.equal(summary.total, 1001);
});
