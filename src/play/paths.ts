/**
 * The playground lives under /play, but its code predates that and compares
 * paths like "/about" and "/eryndor". These helpers convert at the edge, so the
 * game's own path rules stay unchanged.
 */
export const PLAY_BASE = "/play";

/** "/about" -> "/play/about". External links, hashes, and /play paths are unchanged. */
export function toPlayPath(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  if (path === PLAY_BASE || path.startsWith(`${PLAY_BASE}/`)) return path;
  return path === "/" ? PLAY_BASE : `${PLAY_BASE}${path}`;
}

/** "/play/about" -> "/about", "/play" -> "/". Paths outside the playground are unchanged. */
export function fromPlayPath(pathname: string): string {
  if (pathname === PLAY_BASE || pathname === `${PLAY_BASE}/`) return "/";
  return pathname.startsWith(`${PLAY_BASE}/`) ? pathname.slice(PLAY_BASE.length) : pathname;
}

/** Public game URLs from before the playground moved. */
const LEGACY_GAME_PATHS: ReadonlySet<string> = new Set([
  "/the-scroll",
  "/the-guild",
  "/the-codex",
  "/the-signet",
  "/eryndor",
  "/6374",
  "/⓺⓷⓻⓸",
]);

/** Returns the new URL for an old game link, or null if the path is not one. */
export function legacyGameRedirect(pathname: string): string | null {
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const trimmed = decoded.length > 1 ? decoded.replace(/\/+$/, "") : decoded;
  return LEGACY_GAME_PATHS.has(trimmed) ? toPlayPath(trimmed) : null;
}
