/**
 * Home page copy. Ryan approved this wording in interviews (December 2026).
 * Phase 2 moves it into Sanity; until then this file is the source.
 */

export const hero = {
  title:
    "Senior software engineer building agentic systems and the products around them.",
  lede: "I started my career as a designer, and I have written React since 2014. I have managed engineers since 2020 while still contributing to multiple codebases, often in parallel.",
  location: "Seattle, or remote in the US.",
  image: {
    src: "/images/ryan-office-1600.jpg",
    srcSet:
      "/images/ryan-office-800.jpg 800w, /images/ryan-office-1600.jpg 1600w",
    alt: "Ryan standing in a bright office.",
  },
} as const;

export type Stat = { value: string; label: string };

export const stats: readonly Stat[] = [
  {
    value: "40%",
    label:
      "Faster development with the agentic software development lifecycle (ASDLC) I designed and built. Planning ran about 75% faster.",
  },
  { value: "3 hrs", label: "From a signed SOW to a populated Jira backlog." },
  {
    value: "3 days",
    label: "From sales cycle to a delivered agentic proof of concept.",
  },
  {
    value: "20,000",
    label:
      "Daily users on a shuttle platform I rebuilt alone, with no outages through a return to office.",
  },
];

export type WorkCard = {
  slug: string;
  tag: string;
  title: string;
  summary: string;
  featured?: boolean;
};

export const clientWork: readonly WorkCard[] = [
  {
    slug: "asdlc",
    tag: "Agentic systems",
    title: "ASDLC: an agentic software development lifecycle",
    summary:
      "A server that walked the team and its agents from a signed SOW to release. Every phase ends at a gate a person has to approve.",
    featured: true,
  },
  {
    slug: "pharma-sync",
    tag: "Healthcare integration",
    title: "Pharmaceutical data sync",
    summary:
      "Two-way sync between compounding software and Dynamics 365, where every record had to arrive and every change had to be traceable.",
  },
  {
    slug: "shuttle",
    tag: "Solo rebuild",
    title: "Global shuttle platform",
    summary:
      "Rebuilt alone for a Fortune 5 technology company. Campuses in nine regions and about 20,000 daily users.",
  },
];

export const howIWork = {
  title: "How I work with AI",
  quote:
    "An agent can tell me the tests pass. Whether it's right is still my call.",
  body: "Agents do what you tell them. Everything you leave out, they guess at or skip. So most of my work happens before an agent writes anything.",
  image: {
    src: "/images/ryan-desk-1600.jpg",
    srcSet: "/images/ryan-desk-800.jpg 800w, /images/ryan-desk-1600.jpg 1600w",
    alt: "Ryan working at a desk with two monitors.",
  },
} as const;

export type Project = {
  slug: string;
  name: string;
  summary: string;
  status?: string;
};

export const projects: readonly Project[] = [
  {
    slug: "panside",
    name: "Panside",
    summary:
      "An AI chef drafts the week's dinners and the household shops from one list. It started as Roux, a tool for my own family.",
    status: "Closed beta",
  },
  {
    slug: "offset",
    name: "Offset Spending",
    summary:
      "A shared-costs app for couples, roommates and any household. Shared spending is found and split, and the fewest payments settle the month. It started as Mort, a tool for my own household.",
    status: "Closed beta",
  },
  {
    slug: "quorum",
    name: "Quorum",
    summary:
      "Seat AI coworkers at a round table. Quorum writes them into your repo as Claude Code subagents, hooks and config.",
  },
  {
    slug: "pause-reset",
    name: "pause:reset",
    summary:
      "A reflection app for people who can't find time during the week, then can't remember what to reflect on by the weekend. Eight years in the making.",
  },
];

export const leadership = {
  title: "Leadership",
  paragraphs: [
    "I've managed engineers since 2020 and kept writing code the whole time. Most recently I led 2 team leads and 2 architects. One of those leads started as a junior engineer with the same bar for quality I hold, and I helped them learn to lift others up to it.",
    "I led the AI guild at ASMBL and wrote its charter. I also started the RFx Guild, where we built an LLM workflow to find, qualify and answer proposals, work usually done by a whole team.",
  ],
  credentials: "Claude Certified Architect (CCA-F). Expert witness, 2024.",
} as const;

/** The resume PDF in Sanity. Replace the file in the Profile to update it. */
export const RESUME_URL =
  "https://cdn.sanity.io/files/8tzt6p0y/production/6de19495fc20faf5b6f2c6ab66b53b23edc30b72.pdf?dl=Ryan-Canfield-Resume.pdf";

export const closing = {
  title: "Hiring for an applied AI or senior engineering role?",
  contactHref: "/contact",
  linkedin: "https://www.linkedin.com/in/ryanmcanfield",
} as const;
