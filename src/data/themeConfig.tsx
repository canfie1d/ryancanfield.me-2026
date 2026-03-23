export const pagesUsingThemeColor = ["about", "work", "writing", "contact"];

export const corePages = ["about", "work", "writing", "contact"] as const;

export const pageNames = [
  "about",
  "work",
  "writing",
  "contact",
  "eryndor",
  "404",
  "the-guild",
  "the-scroll",
  "the-codex",
  "the-signet",
  "6374",
  "⓺⓷⓻⓸",
] as const;

export type PageNames = (typeof pageNames)[number];

export const themeNames = [
  "sampico",
  "kim",
  "léon",
  "random",
  "custom",
  "eryndor",
  "elvish",
] as const;

export type ThemeNames = (typeof themeNames)[number];

export type ThemeType = {
  name: ThemeNames;
  backgroundColors: string[];
  textColors: string[];
};

type ThemeConfigType = ThemeType[];

export const themeConfig: ThemeConfigType = [
  {
    name: "sampico",
    backgroundColors: ["#20b2aa", "#ffc0cb", "#f08080", "#add8e6", "#d3d3d3"],
    textColors: ["#135b57", "#6e5156", "#8f4d4d", "#3d5a63", "#646464"],
  },
  {
    name: "kim",
    backgroundColors: ["#e0afa0", "#bcb8b1", "#b7b7a4", "#8a817c", "#f4f3ee"],
    textColors: ["#463F3A", "#463F3A", "#463F3A", "#dbcdc5", "#463F3A"],
  },
  {
    name: "léon",
    backgroundColors: ["#1B263B", "#2E4165", "#415A77", "#566D8A", "#9dbbe0"],
    textColors: ["#E0E1DD", "#E0E1DD", "#E0E1DD", "#E0E1DD", "#E0E1DD"],
  },
];

export const loreTheme: ThemeType = {
  name: "eryndor",
  backgroundColors: ["#1a2e1a", "#2d4a2d", "#3d6b3d", "#4a7c4a", "#c8e6c8"],
  textColors: ["#c8e6c8", "#c8e6c8", "#c8e6c8", "#c8e6c8", "#1a2e1a"],
};

/** Guild theme – deep blacks, emerald greens, and antique gold; unlocked via the Elder Key */
export const elvishTheme: ThemeType = {
  name: "elvish",
  backgroundColors: ["#060c06", "#0e2414", "#1c4a24", "#b8960c", "#1a3320"],
  textColors: ["#c9a84c", "#c9a84c", "#e8d5a3", "#060c06", "#c9a84c"],
};

export const unlockableThemeConfig: ThemeType[] = [loreTheme, elvishTheme];
