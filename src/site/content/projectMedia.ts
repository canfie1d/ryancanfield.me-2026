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
};

/** Each product's own palette, so its page feels like the product. */
export type Theme = { bg: string; ink: string; accent: string; soft: string };

export type ProjectMedia = { site?: string; theme: Theme; screens: Screen[] };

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
      bg: "#e7e5ea",
      ink: "#1d1c20",
      accent: "#a5461f",
      soft: "#f4f2f5",
    },
    screens: [
      {
        src: `${dir}/pause-reset-0.png`,
        alt: "This week's card, with a Pause saved: Coffee with Jo. Needed that.",
        caption: "A Pause takes a few seconds. The week fills in as you go.",
      },
      {
        src: `${dir}/pause-reset-1.png`,
        alt: "Last week's goals, each marked Victory, Challenge or Still going",
        caption:
          "Last period's goals come back, to mark as a victory, a challenge or still going.",
      },
      {
        src: `${dir}/pause-reset-2.png`,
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
    screens: [
      {
        src: `${dir}/offset-spending-0.png`,
        alt: "October settled: Jordan pays Sam $1,383.08, split by income, everyone accepted",
        caption: "The month ends with one number: who pays whom.",
      },
      {
        src: `${dir}/offset-spending-1.png`,
        alt: "October's transactions, sorted into shared and personal, with one needing a look",
        caption:
          "Transactions are sorted into shared and personal. Only the unclear ones need a look.",
        phone: true,
      },
      {
        src: `${dir}/offset-spending-2.png`,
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
    screens: [
      {
        src: `${dir}/panside-0.png`,
        alt: "This week's seven dinners, confirmed",
        caption: "Seven dinners for the week, confirmed in one tap.",
        phone: true,
      },
      {
        src: `${dir}/panside-2.png`,
        alt: "Planning a new week with Nell, the AI chef",
        caption: "Nell, the AI chef, asks about the week before drafting it.",
        phone: true,
      },
      {
        src: `${dir}/panside-7.png`,
        alt: "The shared grocery list, sorted by store section",
        caption: "One grocery list the whole household shops from.",
        phone: true,
      },
      {
        src: `${dir}/panside-1.png`,
        alt: "Setup: each person the household cooks for, with their diets and allergies",
        caption: "Everyone you cook for, with their diets and allergies.",
        phone: true,
      },
      {
        src: `${dir}/panside-3.png`,
        alt: "Tonight's dinner, maple salmon, with a nudge to prep ahead for tomorrow",
        caption: "Tonight's dinner waits on the home screen.",
        phone: true,
      },
    ],
  },
};
