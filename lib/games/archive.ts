import { validate } from "./import-parsers.ts";
import { empty, rules } from "./registry.ts";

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
    const fields = rules.get(gameSlug);
    if (!fields) continue;
    const data = validate(gameSlug, progress);
    if (access === "public") {
      for (const [key, type] of fields) if (type === "notes") delete data[key];
    }
    archive[gameSlug] = data;
    updatedAt[gameSlug] = date.toISOString();
  }
  return { archive, updatedAt, access };
}

export function archiveResponse({
  archive,
  access,
}: ReturnType<typeof archiveFromRows>) {
  return Response.json(archive, {
    headers: {
      "Cache-Control": "private, no-store",
      "X-Archive-Access": access,
    },
  });
}
