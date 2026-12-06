/**
 * App screens for the personal project pages, taken from each product's own site.
 * Ryan's own work, so no permission is needed. Order: hero first.
 */
export type Screen = { src: string; alt: string; tall?: boolean };

const dir = "/images/projects";

export const projectMedia: Record<
  string,
  { site?: string; screens: Screen[] }
> = {
  "pause-reset": {
    site: "https://pause-reset.com",
    screens: [
      {
        src: `${dir}/pause-reset-0.jpg`,
        alt: "This week's card: a note saved as a Pause, with a dot for each day so far",
      },
      {
        src: `${dir}/pause-reset-1.jpg`,
        alt: "Last week's goals, each marked Victory, Challenge or Still going",
      },
      {
        src: `${dir}/pause-reset-2.jpg`,
        alt: "A Reset answering what went well this week, in the Dawn theme",
      },
    ],
  },
  offset: {
    site: "https://offset-spending.app",
    screens: [
      {
        src: `${dir}/offset-spending-0.jpg`,
        alt: "October settled: Jordan pays Sam $1,383.08, split by income",
        tall: true,
      },
      {
        src: `${dir}/offset-spending-1.jpg`,
        alt: "The month's transactions, sorted into shared and personal, with one needing a look",
        tall: true,
      },
      {
        src: `${dir}/offset-spending-2.jpg`,
        alt: "A calculator comparing a split by income with an even split",
      },
    ],
  },
  panside: {
    site: "https://panside.app",
    screens: [
      {
        src: `${dir}/panside-0.jpg`,
        alt: "This week's seven dinners, confirmed",
        tall: true,
      },
      {
        src: `${dir}/panside-1.jpg`,
        alt: "Setup: everyone the household cooks for, with their diets",
        tall: true,
      },
      {
        src: `${dir}/panside-2.jpg`,
        alt: "Planning a new week with Nell, the AI chef",
        tall: true,
      },
      {
        src: `${dir}/panside-7.jpg`,
        alt: "The shared grocery list, sorted by store section",
        tall: true,
      },
    ],
  },
};
