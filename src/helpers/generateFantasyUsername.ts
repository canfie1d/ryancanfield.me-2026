const prefixes = [
  "ancient",
  "ashen",
  "crimson",
  "dawn",
  "dusk",
  "elder",
  "ember",
  "fallen",
  "frost",
  "gilded",
  "hollow",
  "iron",
  "jade",
  "keen",
  "lost",
  "mossy",
  "night",
  "pale",
  "raven",
  "runed",
  "shadow",
  "silent",
  "silver",
  "stone",
  "thorn",
  "twilight",
  "veil",
  "verdant",
  "wan",
  "weathered",
]

const nouns = [
  "blade",
  "branch",
  "crest",
  "ember",
  "gate",
  "gem",
  "grove",
  "helm",
  "key",
  "lantern",
  "mantle",
  "mark",
  "quill",
  "raven",
  "scroll",
  "seal",
  "signet",
  "spade",
  "stone",
  "thorn",
  "vale",
  "vine",
  "ward",
]

const titles = [
  "bearer",
  "caller",
  "crest",
  "forge",
  "guard",
  "keeper",
  "kin",
  "mark",
  "sage",
  "scribe",
  "seeker",
  "sentinel",
  "shade",
  "tender",
  "warden",
  "wanderer",
  "ward",
  "wright",
]

const pick = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]

export const generateFantasyUsername = (): string => {
  const useThreeParts = Math.random() > 0.3
  if (useThreeParts) {
    return `${pick(prefixes)}-${pick(nouns)}-${pick(titles)}`
  }
  return `${pick(prefixes)}-${pick(nouns)}`
}
