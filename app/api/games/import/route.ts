import { write } from "@/lib/games/store";
export function POST(request: Request) {
  return write(request);
}
