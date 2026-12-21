import {
  PHASES,
  FACTIONS,
  CARDS,
  INGREDIENT_TIPS,
  OILS,
  LOOT_DATABASE,
  roadmap,
  SKILL_STEPS,
  SKILL_CATALOG,
  QUADRANTS,
} from "./continent.ts";
import { distinct, lines, type Game, type Entry } from "../model.ts";

const base = (name: string) =>
  name.replace(/\s*\(Copy\s*\d+\/\d+\)$/i, "").trim();
const icons: Record<string, string> = {
  "Close Combat": "⚔",
  Ranged: "➶",
  Siege: "♜",
  Agile: "⇄",
  Leader: "♛",
  Special: "✦",
  Weather: "☁",
};
// The Canvas saves each physical copy separately, including different merchants.
export const cards: Entry[] = FACTIONS.flatMap((deck) => {
  const pool = CARDS.filter((c) => c.faction === deck.id);
  return distinct(pool.map((c) => base(c.name))).map((name) => {
    const copies = pool.filter((c) => base(c.name) === name);
    const c = copies[0];
    const risk = copies.some((x) => x.missable);
    return {
      id: c.id,
      name,
      filter: deck.name,
      group: deck.name + " · " + c.group,
      risk,
      copies: copies.map((x) => ({ id: x.id, location: x.location })),
      tags: distinct([
        icons[c.row] + " " + c.row,
        String(c.strength),
        ...c.abilities,
        ...copies.map((x) => x.source),
        ...(risk ? ["MISSABLE"] : []),
      ]),
      detail: lines(
        ...distinct(
          copies.flatMap((x) => [
            x.abilityDesc,
            x.location,
            x.missable?.note ?? "",
          ]),
        ),
      ),
    };
  });
});
export const snapshot = {
  Region: "text",
  Level: 100,
  "Ability points": 999,
  Crowns: 99999999,
  "Steel sword": "text",
  "Silver sword": "text",
  Armor: "text",
  Roach: "text",
  Notes: "notes",
  "Next steps": "notes",
} as const;
export const skills = Object.values(SKILL_CATALOG).map((x) => x.name);
export const mutagens = ["Red", "Green", "Blue"].flatMap((color) =>
  ["Lesser ", "", "Greater "].map((size) => size + color + " Mutagen"),
);
export const witcher: Game = {
  slug: "witcher-3",
  short: "Witcher 3",
  name: "The Witcher 3: Wild Hunt",
  meta: "Complete Edition · Switch",
  fields: {
    ...snapshot,
    ...Object.fromEntries(
      QUADRANTS.flatMap((q) => [
        [q.id, mutagens],
        ...q.slots.map((s) => ["slot" + s.index, skills]),
      ]),
    ),
  },
  tabs: [
    {
      key: "quests",
      chip: "Quests",
      name: "Missable Quests",
      items: PHASES.flatMap((p) =>
        p.groups.flatMap((g) =>
          g.items.map(
            (i: {
              id: string;
              title: string;
              level?: string;
              type: string;
              note: string;
              cutoff?: string;
              isleOfMists?: boolean;
              location?: string;
            }) => {
              const branch =
                /choice|choose|side with|shove|romance|decision|branch|side w\//i.test(
                  lines(i.note, i.cutoff),
                );
              const risk = Boolean(
                i.cutoff ||
                  i.isleOfMists ||
                  branch ||
                  /missable|permanently|one shot/i.test(i.note),
              );
              return {
                id: i.id,
                name: i.title,
                group: g.title,
                filter: p.short + " · " + p.label,
                risk,
                tags: [
                  i.type,
                  i.level ?? "",
                  i.cutoff ? "CUTOFF" : "",
                  branch ? "STORY BRANCH" : "",
                  risk ? "MISSABLE" : "",
                ].filter(Boolean),
                detail: lines(i.cutoff, i.location, i.note),
              };
            },
          ),
        ),
      ),
    },
    { key: "gwent", chip: "Gwent", name: "Gwent Cards", items: cards },
    {
      key: "oils",
      chip: "Oils",
      name: "Blade Oils",
      items: OILS.flatMap((o) =>
        Object.entries(o.tiers).map(([tier, t]) => ({
          id: o.id + ":" + tier,
          group: o.name,
          name: tier[0].toUpperCase() + tier.slice(1) + " " + o.name,
          filter: o.sword,
          tags: [o.sword, t.bonus, o.targetGroup],
          detail: lines(
            t.recipeLocation,
            t.ingredients.join(" · "),
            o.enemies,
            o.whyPriority,
            ...Object.entries(INGREDIENT_TIPS)
              .filter(([key]) => t.ingredients.some((i) => i.includes(key)))
              .map(([key, v]) => key + " — " + v),
          ),
        })),
      ),
    },
    {
      key: "loot",
      chip: "Loot & Build",
      name: "Loot Guide & Roadmap",
      items: [
        ...LOOT_DATABASE.map((i, n) => ({
          id: "loot" + n,
          name: i.title,
          group: "Merchant Loot Guide",
          filter:
            i.status === "safe"
              ? "Safe to Sell"
              : i.status === "keep"
                ? "Keep"
                : "Dismantle",
          detail: lines(i.merchant, i.desc, i.keywords.join(", ")),
        })),
        ...roadmap.flatMap((p) =>
          p.tasks.map((t) => ({
            id: t.id,
            name: t.text,
            group: p.title,
            filter: p.badge,
            detail: lines(p.subtitle, t.tip),
          })),
        ),
      ],
    },
    {
      key: "skills",
      name: "Build & Skills",
      items: [
        ...Array.from({ length: 6 }, (_, n) => ({
          id: "power" + n,
          name: "Place of Power " + (n + 1),
          filter: "White Orchard",
          group: "White Orchard · Places of Power",
          detail: "+1 ability point",
        })),
        ...SKILL_STEPS.map((s) => ({
          id: s.id,
          name: s.pointNum + " · " + s.title,
          filter: "Upgrade order",
          group: s.phase,
          detail: lines(s.phaseSubtitle, s.row, s.why, s.howToUse),
        })),
      ],
    },
  ],
};
