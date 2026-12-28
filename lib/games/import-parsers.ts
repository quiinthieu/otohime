import { armor } from "./data/totk.ts";
import { SECTIONS } from "./data/temple.ts";
import { isRating, reviewLimit } from "./rating.ts";
import { gameFor, rules, tracked } from "./registry.ts";
import { keys, type Archive, type Progress } from "./model.ts";

export const LIMIT = 128 * 1024;
export function ensure(value: unknown): asserts value {
  if (!value) throw new Error("Invalid save format, ID or value.");
}
export function object(
  x: unknown,
  allowed?: string[],
): Record<string, unknown> {
  ensure(
    x &&
      typeof x === "object" &&
      !Array.isArray(x) &&
      Object.getPrototypeOf(x) === Object.prototype,
  );
  for (const key of Object.keys(x))
    ensure(
      !["constructor", "prototype", "__proto__"].includes(key) &&
        (!allowed || allowed.includes(key)),
    );
  return x as Record<string, unknown>;
}
function strings(value: unknown, unique = true): string[] {
  ensure(
    Array.isArray(value) &&
      value.every((i) => typeof i === "string") &&
      (!unique || new Set(value).size === value.length),
  );
  return value;
}
const children = gameFor("oot")!.tabs[0].items;
export const fairies = children.filter((i) => i.fairy).map((i) => i.id);
// apply() retains the saved fairy visit order and appends missing fountains.
export const completeChild: Progress = {
  ...Object.fromEntries(children.flatMap(keys).map((id) => [id, 1])),
  skulltulas: 100,
};
export function validate(slug: string, value: unknown) {
  const allowed = rules.get(slug);
  ensure(allowed);
  const p = { ...object(value) };
  for (const [id, v] of Object.entries(p)) {
    const bound = allowed.get(id);
    ensure(bound !== undefined);
    // Empty strings explicitly unset fields on PATCH and never persist.
    if (slug === "totk" && id.startsWith("road:") && typeof v === "boolean")
      p[id] = Number(v);
    else if (bound === "rating") ensure(v === "" || isRating(v));
    else if (bound === "review") {
      ensure(
        typeof v === "string" &&
          !v.includes("\0") &&
          v.trim().length <= reviewLimit,
      );
      p[id] = v.trim();
    } else if (typeof bound === "number")
      ensure(
        typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= bound,
      );
    else {
      ensure(
        typeof v === "string" &&
          v.length <= (bound === "notes" ? 3000 : 160) &&
          !v.includes("\0"),
      );
      if (Array.isArray(bound)) ensure(!v || bound.includes(v));
      if (id === "song") ensure(/^[LRYXA]{0,8}$/.test(v));
      if (id === "order" && v)
        ensure(strings(v.split(",")).every((f) => fairies.includes(f)));
    }
  }
  return p as Progress;
}
export function exportCode(games: Archive) {
  return JSON.stringify({ app: "OTOHIME", version: 1, games }, null, 2);
}
export type ImportPlan = { title: string; games: Archive; scope?: string[] };
function decode(raw: string) {
  ensure(new TextEncoder().encode(raw).length <= LIMIT);
  let source = raw.trim();
  if (!/^[{[]/.test(source)) {
    const hash = source.indexOf("#");
    if (hash >= 0) source = decodeURIComponent(source.slice(hash + 1));
    source = new TextDecoder("utf-8", { fatal: true }).decode(
      Uint8Array.from(atob(source), (c) => c.charCodeAt(0)),
    );
  }
  return JSON.parse(source, (key, value) => {
    ensure(!["__proto__", "constructor", "prototype"].includes(key));
    return value;
  });
}
function ootSave(x: Record<string, unknown>): ImportPlan {
  const short = x.v === 1;
  object(
    x,
    short
      ? ["v", "c", "b", "f", "sk", "ft", "sc"]
      : [
          "checked",
          "beans",
          "fairyOrder",
          "skulltulas",
          "fairyThoughts",
          "scarecrow",
          "muted",
          "collapsed",
          "bannerDismissed",
          "theme",
        ],
  );
  if (!short) {
    for (const flag of ["muted", "bannerDismissed"])
      if (flag in x) ensure(typeof x[flag] === "boolean");
    if ("theme" in x)
      ensure(["system", "dark", "light"].some((theme) => theme === x.theme));
    if ("collapsed" in x) {
      const sections = object(
        x.collapsed,
        SECTIONS.map((s) => s.id),
      );
      ensure(Object.values(sections).every((v) => typeof v === "boolean"));
    }
  }
  const p: Progress = {};
  for (const [id, v] of Object.entries(
    object(
      short ? x.c : x.checked,
      children.map((i) => i.id),
    ),
  )) {
    ensure(typeof v === "boolean");
    p[id] = Number(v);
    if (children.find((i) => i.id === id)?.bean) p[id + ":bugs"] = Number(v);
  }
  const beans = object(
    short ? x.b : x.beans,
    children.filter((i) => i.bean).map((i) => i.id),
  );
  for (const [id, v] of Object.entries(beans)) {
    const pair = object(v, ["bean", "bugs"]);
    for (const k of ["bean", "bugs"]) {
      ensure(typeof pair[k] === "boolean");
      p[k === "bean" ? id : id + ":bugs"] = Number(pair[k]);
    }
  }
  const notes = strings(short ? x.sc : x.scarecrow, false);
  ensure(notes.every((n) => n.length === 1));
  const order = strings(short ? x.f : x.fairyOrder);
  ensure(order.every((id) => fairies.includes(id)));
  return {
    title: "OOT · Pre-Temple",
    scope: [
      ...children.flatMap(keys),
      "order",
      "song",
      "skulltulas",
      "thoughts",
    ],
    games: {
      oot: validate("oot", {
        ...p,
        order: order.join(","),
        song: notes.join(""),
        skulltulas: short ? x.sk : x.skulltulas,
        thoughts: short ? x.ft : x.fairyThoughts,
      }),
    },
  };
}
export function parseImport(raw: string): ImportPlan {
  const data: unknown = decode(raw);
  const x = Array.isArray(data) ? { c: data } : object(data);
  if ("v" in x || "checked" in x) return ootSave(x);
  if ("app" in x) {
    ensure(x.version === 1);
    if (x.app === "OTOHIME") {
      object(x, ["app", "version", "games"]);
      const games = object(x.games);
      ensure(Object.keys(games).length);
      for (const [slug, p] of Object.entries(games))
        games[slug] = validate(slug, p);
      return { title: "Otohime archive", games: games as Archive };
    }
    const spec = [
      ["W3_QUEST_TRACKER", "quests", "doneIds"],
      ["W3_GWENT_TRACKER", "gwent", "collectedIds"],
      ["W3_BLADE_OILS_TRACKER", "oils", "craftedKeys"],
    ].find(([app]) => app === x.app);
    ensure(spec);
    const [, tab, field] = spec;
    object(x, ["app", "version", "exportedAt", field]);
    if ("exportedAt" in x)
      ensure(
        typeof x.exportedAt === "string" &&
          Number.isFinite(Date.parse(x.exportedAt)),
      );
    const t = gameFor("witcher-3")!.tabs.find((t) => t.key === tab)!;
    const scope = t.items.flatMap(keys);
    const ids = strings(x[field]);
    ensure(ids.every((id) => scope.includes(id)));
    return {
      title: "Witcher 3 · " + t.name,
      scope,
      games: { "witcher-3": Object.fromEntries(ids.map((id) => [id, 1])) },
    };
  }
  object(x, ["c", "u"]);
  const scope = gameFor("botw")!.tabs.flatMap(tracked).flatMap(keys);
  const p: Progress = {};
  for (const id of strings(x.c)) {
    ensure(!id.startsWith("star:") && scope.includes(id));
    p[id] = 1;
  }
  if ("u" in x)
    for (const [id, v] of Object.entries(object(x.u))) {
      ensure(typeof v === "number");
      p["star:" + id] = v;
    }
  return {
    title: "BOTW · Gear, upgrades & recipes",
    scope,
    games: { botw: validate("botw", p) },
  };
}

// A patch clears higher tiers when a prerequisite is removed. Imports can
// contain only a higher tier, in which case infer its prerequisites.
export function apply(
  slug: string,
  previous: Progress,
  delta: Progress,
  mode: "patch" | "merge" | "replace",
  scope?: string[],
) {
  const p = { ...previous };
  if (mode === "replace")
    for (const id of scope ?? Object.keys(p)) delete p[id];
  for (const [id, value] of Object.entries(delta)) {
    if (mode === "merge" && typeof value === "number" && id !== "rating")
      p[id] = Math.max(Number(p[id] || 0), value);
    else if (mode !== "merge" || value) p[id] = value;
  }
  if (slug === "totk") {
    for (const { pieces } of armor) {
      for (const { id, upgrade } of pieces) {
        if (!upgrade) continue;
        if (mode === "patch" && delta[id] === 0) delete p[upgrade];
        else if (p[upgrade]) p[id] = 1;
      }
    }
  }
  if (slug === "witcher-3") {
    for (const { id } of gameFor(slug)!.tabs.find((t) => t.key === "oils")!
      .items) {
      const prefix = id.split(":")[0] + ":";
      const basic = prefix + "basic",
        enh = prefix + "enhanced",
        sup = prefix + "superior";
      if (mode === "patch" && delta[basic] === 0) p[enh] = p[sup] = 0;
      if (mode === "patch" && delta[enh] === 0) p[sup] = 0;
      if (p[sup]) p[enh] = 1;
      if (p[enh]) p[basic] = 1;
    }
  }
  if (slug === "oot") {
    const order = String(p.order || "").split(",");
    p.order = [...new Set([...order, ...fairies])]
      .filter((id) => fairies.includes(id) && p[id])
      .join(",");
  }
  return Object.fromEntries(Object.entries(p).filter(([, v]) => v));
}
