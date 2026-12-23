import { validate } from "./import-parsers.ts";
import { empty, gameFor } from "./registry.ts";
import { snapshot } from "./data/witcher.ts";

export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  return origin === null
    ? request.headers.get("sec-fetch-site") === "same-origin"
    : origin === new URL(request.url).origin;
}

export function archiveFromRows(
  rows: {
    gameSlug: string;
    progress: unknown;
    updatedAt: Date;
  }[],
  access: "public" | "owner",
) {
  const archive = empty();
  const updatedAt: Record<string, string> = {};
  for (const { gameSlug, progress, updatedAt: date } of rows) {
    if (!gameFor(gameSlug)) continue;
    const data = { ...validate(gameSlug, progress) };
    if (access === "public" && gameSlug === "witcher-3") {
      for (const [key, type] of Object.entries(snapshot))
        if (type === "notes") delete data[key];
    }
    archive[gameSlug] = data;
    updatedAt[gameSlug] = date.toISOString();
  }
  return { archive, updatedAt };
}
