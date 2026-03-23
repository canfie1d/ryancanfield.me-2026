/**
 * Deterministic foliage variant selection.
 * Uses pathname + cornerId as seed so SSR and client produce the same result.
 */

export type FoliageVariant = {
  locationIndex: 0 | 1 | 2
  stemLengthIndex: 0 | 1 | 2
  leafCount: 4 | 5 | 6 | 7 | 8
}

/** Simple seeded PRNG – mulberry32 */
function seededRandom(seed: number) {
  return function next() {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hashString(str: string): number {
  let h = 0
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i)
    h |= 0
  }
  return h >>> 0
}

export function getFoliageVariant(pathname: string, cornerId: string): FoliageVariant {
  const seed = hashString(`${pathname}-${cornerId}`)
  const rng = seededRandom(seed)
  const count = 4 + Math.floor(rng() * 5)
  return {
    locationIndex: Math.floor(rng() * 3) as 0 | 1 | 2,
    stemLengthIndex: Math.floor(rng() * 3) as 0 | 1 | 2,
    leafCount: count as 4 | 5 | 6 | 7 | 8,
  }
}
