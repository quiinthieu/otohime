import { cookies } from "next/headers";
import { connection } from "next/server";
import { getSession } from "@/lib/dal";
import { isOwnerSession } from "@/lib/owner";
import { archiveResponse } from "@/lib/games/archive";
import { readOwnerArchive, readPublicArchive, write } from "@/lib/games/store";

export async function PATCH(request: Request) {
  return write(request, request.headers.get("X-Game-Slug") ?? "");
}

export async function GET() {
  await connection();
  const preview =
    (await cookies()).get("otohime_games_mode")?.value === "visitor";
  const data =
    !preview && isOwnerSession(await getSession())
      ? await readOwnerArchive()
      : await readPublicArchive();
  return archiveResponse(data);
}
