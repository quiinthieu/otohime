import { write } from "@/lib/games/store";
export async function PATCH(
  request: Request,
  context: RouteContext<"/api/games/[slug]/progress">,
) {
  return write(request, (await context.params).slug, false);
}
