export function signInPath(raw: string | null, origin: string): string {
  // Reject controls before URL parsing strips tabs and line breaks.
  if (!raw?.startsWith("/") || raw.startsWith("//") || /[\p{Cc}\\]/u.test(raw))
    return "/";

  const parsed = new URL(raw, origin);
  // Resolving dot segments can produce a new leading // on the return path.
  if (parsed.origin !== origin || parsed.pathname.startsWith("//")) return "/";
  return parsed.pathname + parsed.search + parsed.hash;
}
