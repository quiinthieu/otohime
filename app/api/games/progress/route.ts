import { cookies } from "next/headers";
import { connection } from "next/server";
import { getSession } from "@/lib/dal";
import { isOwnerSession } from "@/lib/owner";
import { readOwnerArchive, readPublicArchive } from "@/lib/games/store";

export async function GET() {
  await connection();
  const preview =
    (await cookies()).get("otohime_games_mode")?.value === "visitor";
  const { archive } =
    !preview && isOwnerSession(await getSession())
      ? await readOwnerArchive()
      : await readPublicArchive();
  return Response.json(archive, {
    headers: { "Cache-Control": "private, no-store" },
  });
}
