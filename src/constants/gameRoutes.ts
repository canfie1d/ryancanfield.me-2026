export type GamePageName = 'about' | 'work' | 'writing' | 'contact'
export type GameRoute = '/the-scroll' | '/the-guild' | '/the-codex' | '/the-signet'

export const GAME_ROUTES: Record<GameRoute, GamePageName> = {
  '/the-scroll': 'about',
  '/the-guild': 'work',
  '/the-codex': 'writing',
  '/the-signet': 'contact',
}

export const GAME_ROUTE_FOR_PAGE = {
  about: '/the-scroll',
  work: '/the-guild',
  writing: '/the-codex',
  contact: '/the-signet',
} as const satisfies Record<GamePageName, GameRoute>

/** Lore + secret URLs that use game-lane preview targets and chrome (no /the-* prefix). */
export const GAME_LANE_PATHS_EXTRA = [
  '/eryndor',
  '/6374',
  '/⓺⓷⓻⓸',
] as const

export type GameLanePathExtra = (typeof GAME_LANE_PATHS_EXTRA)[number]

const GAME_LANE_SET: ReadonlySet<string> = new Set([
  ...Object.keys(GAME_ROUTES),
  ...GAME_LANE_PATHS_EXTRA,
])

export const isGameRoute = (pathname: string): pathname is GameRoute =>
  pathname in GAME_ROUTES

export const pageForGameRoute = (pathname: string): GamePageName | null =>
  GAME_ROUTES[pathname as GameRoute] ?? null

/** True for /the-*, /eryndor, /6374, /⓺⓷⓻⓸. Not true for `/work/:id` case studies. */
export function isGameLanePath(pathname: string): boolean {
  return GAME_LANE_SET.has(pathname)
}

/**
 * Sidebar previews link to /the-* when the current URL is in the game lane.
 * `/work/:id` case studies stay in the normal lane for cross-links.
 */
export function previewTargetsUseGameUrls(pathname: string): boolean {
  if (pathname.startsWith('/work/') && pathname !== '/work') return false
  return isGameLanePath(pathname)
}
