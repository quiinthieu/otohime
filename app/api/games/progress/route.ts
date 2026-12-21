import { connection } from "next/server";
import { readArchive } from "@/lib/games/store";
export async function GET() {
  await connection();
  return Response.json(await readArchive(), {
    headers: { "Cache-Control": "no-store" },
  });
}
