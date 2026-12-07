/**
 * App screens and colors for the personal project pages, taken from each
 * product's own site. Ryan's own work, so no permission is needed.
 * The hero shows up to three screens; every screen appears under "Inside the app".
 */
export type Screen = {
  src: string;
  alt: string;
  caption: string;
  /** A phone frame, which needs a narrower column than a card. */
  phone?: boolean;
  /** A full app window, shown with rounded corners and a shadow. */
  window?: boolean;
};

/** Each product's own palette, so its page feels like the product. */
export type Theme = {
  bg: string;
  ink: string;
  accent: string;
  soft: string;
  /** Text on the accent color. White unless the accent is light. */
  onAccent?: string;
  /** The accent as text on the light page, when the accent itself is too light. */
  accentText?: string;
};

/**
 * Where each screen appears, by index into screens. Every screen is shown in
 * exactly one place on the whole site.
 */
export type Placement = {
  hero: number;
  tile: number;
  card?: number;
  inside: number[];
};

export type ProjectMedia = {
  site?: string;
  theme: Theme;
  screens: Screen[];
  use: Placement;
};

const dir = "/images/projects";

/** Used for projects with no product site yet. */
export const defaultTheme: Theme = {
  bg: "#dfe5ec",
  ink: "#1c232b",
  accent: "#2f4bc9",
  soft: "#eef1f5",
};

export const projectMedia: Record<string, ProjectMedia> = {
  "pause-reset": {
    site: "https://pause-reset.com",
    theme: {
      bg: "#d9d3e3",
      ink: "#1d1c20",
      accent: "#a5461f",
      soft: "#f4f2f5",
    },
    use: { hero: 0, tile: 1, card: 2, inside: [] },
    screens: [
      {
        src: `${dir}/pause-reset-0.webp`,
        alt: "This week's card, with a Pause saved: Coffee with Jo. Needed that.",
        caption: "A Pause takes a few seconds. The week fills in as you go.",
      },
      {
        src: `${dir}/pause-reset-1.webp`,
        alt: "Last week's goals, each marked Victory, Challenge or Still going",
        caption:
          "Last period's goals come back, to mark as a victory, a challenge or still going.",
      },
      {
        src: `${dir}/pause-reset-2.webp`,
        alt: "A Reset answering what went well this week, in the Dawn theme",
        caption: "The Reset, in a theme picked to suit the mood.",
      },
    ],
  },
  offset: {
    site: "https://offset-spending.app",
    theme: {
      bg: "#f2ede3",
      ink: "#0d2b22",
      accent: "#0b6e52",
      soft: "#fbf8f2",
    },
    use: { hero: 0, tile: 2, inside: [1] },
    screens: [
      {
        src: `${dir}/offset-spending-0.webp`,
        alt: "October settled: Jordan pays Sam $1,383.08, split by income, everyone accepted",
        caption: "The month ends with one number: who pays whom.",
      },
      {
        src: `${dir}/offset-spending-1.webp`,
        alt: "October's transactions, sorted into shared and personal, with one needing a look",
        caption:
          "Transactions are sorted into shared and personal. Only the unclear ones need a look.",
        phone: true,
      },
      {
        src: `${dir}/offset-spending-2.webp`,
        alt: "A calculator comparing a split by income with an even split",
        caption: "Split by income or evenly, applied the same way every month.",
      },
    ],
  },
  panside: {
    site: "https://panside.app",
    theme: {
      bg: "#f5e9df",
      ink: "#2b1a12",
      accent: "#9a4219",
      soft: "#fcf8f5",
    },
    use: { hero: 0, tile: 4, card: 3, inside: [1, 2] },
    screens: [
      {
        src: `${dir}/panside-0.webp`,
        alt: "This week's seven dinners, confirmed",
        caption: "Seven dinners for the week, confirmed in one tap.",
        phone: true,
      },
      {
        src: `${dir}/panside-2.webp`,
        alt: "Planning a new week with Nell, the AI chef",
        caption: "Nell, the AI chef, asks about the week before drafting it.",
        phone: true,
      },
      {
        src: `${dir}/panside-7.webp`,
        alt: "The shared grocery list, sorted by store section",
        caption: "One grocery list the whole household shops from.",
        phone: true,
      },
      {
        src: `${dir}/panside-1.webp`,
        alt: "Setup: each person the household cooks for, with their diets and allergies",
        caption: "Everyone you cook for, with their diets and allergies.",
        phone: true,
      },
      {
        src: `${dir}/panside-3.webp`,
        alt: "Tonight's dinner, maple salmon, with a nudge to prep ahead for tomorrow",
        caption: "Tonight's dinner waits on the home screen.",
        phone: true,
      },
    ],
  },
  quorum: {
    theme: {
      bg: "#0e1311",
      ink: "#f3ead8",
      accent: "#c9a15d",
      soft: "#161c19",
      onAccent: "#1a140a",
      accentText: "#7d5f28",
    },
    use: { hero: 0, tile: 1, card: 3, inside: [2] },
    screens: [
      {
        src: `${dir}/quorum-table.jpg`,
        alt: "The Quorum table: you at the head as engineering lead, with Designer, QA, Writer, Product Manager, Security and Architect seated around it",
        caption:
          "You sit at the head. Coworkers take the seats around the table.",
        window: true,
      },
      {
        src: `${dir}/quorum-seat.jpg`,
        alt: "The Designer seat opened, showing when to consider it and the start of its prompt",
        caption: "Each seat says when it should weigh in.",
        window: true,
      },
      {
        src: `${dir}/quorum-configure.jpg`,
        alt: "Configuring the Security seat: name, when to consider, weight, tools it can touch, and its prompt",
        caption:
          "Configure a seat: when it weighs in, how much, which tools it can touch, and its prompt.",
        window: true,
      },
      {
        src: `${dir}/quorum-intro.jpg`,
        alt: "The introduction screen: Fill your seat first. Your brief is the team lead.",
        caption:
          "Your own brief comes first. Other seats stay empty until it is in place.",
        window: true,
      },
    ],
  },
};

/**
 * Soft palettes for the client case studies, so every work card has its own
 * color: cobalt for agentic work, green for the healthcare sync, blue-gray for
 * the transit platform.
 */
export const caseThemes: Record<string, Theme> = {
  asdlc: { bg: "#dfe4f6", ink: "#1b2350", accent: "#2f4bc9", soft: "#eef1fb" },
  "pharma-sync": {
    bg: "#d8ebe4",
    ink: "#0f3329",
    accent: "#1b6e52",
    soft: "#edf6f2",
  },
  shuttle: {
    bg: "#dce6ee",
    ink: "#132b3d",
    accent: "#2a6386",
    soft: "#eef4f8",
  },
};

/** The palette for any work item, client or personal. */
export const themeFor = (slug: string): Theme | undefined =>
  caseThemes[slug] ?? projectMedia[slug]?.theme;
