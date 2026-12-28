import {
  armor,
  counters,
  fabrics,
  journeySteps,
  medals,
  phases,
  towers,
} from "./data/totk.ts";
import { stats, type Progress, type Entry } from "./model.ts";

export function journey(p: Progress) {
  const first = journeySteps.find((step) => !p[step.id]);
  const chapters = phases.map((phase) => {
    const counts = stats(phase.steps, p);
    const next = phase.steps.find((step) => !p[step.id]);
    const status = !next
      ? "Completed"
      : next === first || counts.completed
        ? "In progress"
        : "Not started";
    return { ...phase, ...counts, next, status };
  });
  const active = chapters.find((phase) => phase.next);
  return { ...stats(journeySteps, p), chapters, active };
}

const pieces = armor.flatMap((group) => group.pieces);
const upgrades = pieces.flatMap((piece) => piece.upgrade ?? []);
export function readouts(p: Progress) {
  const counter = (id: string) => {
    const item = counters.find((entry) => entry.id === id)!;
    return {
      name: item.name,
      value: Number(p[id] ?? 0),
      total: item.limit,
      tab: "exploration",
    };
  };
  const collected = (name: string, items: Entry[], tab: string) => ({
    name,
    tab,
    value: items.filter((item) => p[item.id]).length,
    total: items.length,
  });
  return {
    towers: [collected("Regional Skyview Towers", towers, "journey")],
    prep: [
      counter("energy"),
      {
        name: "Great Fairy armor stars",
        value: upgrades.reduce((sum, key) => sum + Number(p[key] ?? 0), 0),
        total: upgrades.length * 4,
        tab: "armory",
      },
    ],
    shrines: [counter("shrines")],
    lightroots: [counter("lightroots")],
    wills: [counter("wills")],
    medals: [collected("Monster Medals", medals, "journey")],
    armor: [collected("Armory", pieces, "armory")],
    fabrics: [collected("Paraglider Fabrics", fabrics, "fabrics")],
  };
}
