import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { gameProgress } from "@/db/schema";
import { getSession } from "@/lib/dal";
import {
  apply,
  ensure,
  object,
  parseImport,
  validate,
  LIMIT,
  type ImportPlan,
} from "./import-parsers";
import { denied, isOwnerSession } from "@/lib/owner";
import { archiveFromRows, sameOrigin } from "./archive";
import { gameFor } from "./registry";

async function readArchive(access: "owner" | "public") {
  const { gameSlug, progress, updatedAt } = gameProgress;
  const rows = await db
    .select({ gameSlug, progress, updatedAt })
    .from(gameProgress);
  return archiveFromRows(rows, access);
}

export const readPublicArchive = () => readArchive("public");

export async function readOwnerArchive() {
  if (!isOwnerSession(await getSession()))
    throw new Error("Owner session required");
  return readArchive("owner");
}

async function body(request: Request) {
  ensure(
    request.headers.get("content-type")?.split(";")[0] === "application/json",
  );
  const reader = request.body?.getReader();
  ensure(reader);
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0,
    text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    ensure(size <= LIMIT * 2);
    text += decoder.decode(value, { stream: true });
  }
  return object(JSON.parse(text + decoder.decode()));
}
export async function write(request: Request, slug?: string, reset = false) {
  const session = await getSession();
  const status = denied(session);
  if (status || !session) return new Response(null, { status });
  if (!sameOrigin(request)) return new Response(null, { status: 403 });
  let plan: ImportPlan;
  let mode: "patch" | "replace" | "merge";
  try {
    const data = await body(request);
    if (slug !== undefined) {
      ensure(gameFor(slug));
      if (reset) object(data, []);
      plan = { title: slug, games: { [slug]: validate(slug, data) } };
      mode = reset ? "replace" : "patch";
    } else {
      object(data, ["raw", "mode"]);
      ensure(
        typeof data.raw === "string" &&
          (data.mode === "merge" || data.mode === "replace"),
      );
      plan = parseImport(data.raw);
      mode = data.mode;
    }
  } catch {
    return Response.json(
      { error: "Invalid progress or save" },
      { status: 400 },
    );
  }
  await db.transaction(async (tx) => {
    // Lock in stable order, including concurrent first saves on a new archive.
    for (const gameSlug of Object.keys(plan.games).sort()) {
      await tx
        .insert(gameProgress)
        .values({ gameSlug, progress: {} })
        .onConflictDoNothing();
      const match = eq(gameProgress.gameSlug, gameSlug);
      const [row] = await tx
        .select()
        .from(gameProgress)
        .where(match)
        .for("update");
      const progress = apply(
        gameSlug,
        row.progress,
        plan.games[gameSlug],
        mode,
        plan.scope,
      );
      await tx
        .update(gameProgress)
        .set({
          progress,
          updatedAt: new Date(),
          updatedByUserId: session.user.id,
        })
        .where(match);
    }
  });
  return Response.json((await readOwnerArchive()).archive);
}
