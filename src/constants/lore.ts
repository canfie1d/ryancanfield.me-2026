/** Numeric code shown on /6374 secret route (hint for journey page form) */
export const LORE_CODE_HINT =
  (typeof import.meta.env !== "undefined" && import.meta.env.VITE_LORE_PASSWORD) || "6374";

/** PR URL shown in lore.yes - user gets code from here */
export const LORE_PR_URL =
  (typeof import.meta.env !== "undefined" && import.meta.env.VITE_LORE_PR_URL) ||
  "https://github.com/canfie1d/ryancanfield.me-2026/pull/1";
