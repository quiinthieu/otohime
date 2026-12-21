import { write } from "@/lib/games/store";
export async function POST(
  request: Request,
  context: RouteContext<"/api/games/[slug]/reset">,
) {
  return write(request, (await context.params).slug, true);
}
