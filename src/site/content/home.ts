/**
 * Home page copy. Ryan approved this wording in interviews (December 2026).
 * Phase 2 moves it into Sanity; until then this file is the source.
 */

export const hero = {
  title:
    "Senior software engineer building agentic systems and the products around them.",
  lede: "I started my career as a designer, and I've written React for over a decade. I lead engineering teams and still write code alongside them.",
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
      "Faster development with the Agentic SDLC I designed and built. Planning ran about 75% faster.",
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
    title: "Agentic SDLC",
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
    tag: "Platform modernization",
    title: "Global shuttle platform",
    summary:
      "I rebuilt it alone for a Fortune 5 technology company: campuses in nine regions and about 20,000 daily users.",
  },
];

export const howIWork = {
  title: "How I work with AI",
  quote:
    "An agent can tell me the tests pass, but I still decide whether the work is right.",
  body: "Agents do what you tell them, and they guess at or skip whatever you leave out. So most of my work happens before an agent writes anything.",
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
    status: "Open source",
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
    "I bring the same outlook to the engineers I lead. I try to lead by example: be good to work with, push when it's time to push, give room when it's needed, and own my mistakes along with my wins. I've led teams since 2020 and kept writing code the whole time.",
    "At ASMBL, I started by working out with the front-end team where we were struggling. We put shared guidelines in place for how we think about and write code, backed by a linting package and a React component library. I also built a kanban app that let job candidates work the way they would on the job, and helped the team grow while keeping its culture.",
    "Later I led team leads and architects. One of those leads had started as a junior engineer. Early on I saw their drive and the high bar they held for themselves and everyone around them. I hold that bar too, and what matters to me is lifting others up to it. Giving them the tools to do the same was one of the most rewarding parts of the job.",
    "When powerful new AI tools arrived, people were hungry to learn, me included. I led ASMBL's AI working group and wrote its charter. Using these tools without knowing how can do more harm than good, so we focused on the how: prompts that name conventions, auth and validation, and small, focused tasks.",
    "I like taking people into new territory. With a product owner, I started the RFx working group to build a steady pipeline of clients, something the company hadn't done before. We built an LLM workflow that found opportunities matching our skills, picked the ones we could win and drafted the responses, work usually done by a whole team.",
  ],
  credentials: [
    "Claude Certified Architect (CCA-F), Anthropic, 2026",
    "Expert witness in two software delivery disputes, 2024",
    "Engineering Management certificate, LeadDev, 2023",
    "Management Training certificate, Reverb, 2022",
    "Interface design featured in the CES keynote, 2018",
  ],
} as const;

export const education = [
  "BFA in Graphic Design, Collins College, 2013",
  "AOS in Information Technology, Bryant & Stratton College",
] as const;

/** One credential per line in Sanity; older text separated them with periods. */
export const splitCredentials = (text: string) =>
  text
    .split(/\n/)
    .map((line) => line.trim().replace(/\.$/, ""))
    .filter(Boolean);

export const portrait = {
  src: "/images/ryan-portrait-1200.jpg",
  srcSet:
    "/images/ryan-portrait-600.jpg 600w, /images/ryan-portrait-1200.jpg 1200w",
  alt: "Portrait of Ryan in a gray blazer, smiling.",
} as const;

/**
 * The kinds of work, each leading to the projects behind it. Wording is drawn
 * from the case studies and project write-ups.
 */
export type WorkType = { title: string; body: string; slugs: string[] };

export const clientTypes: readonly WorkType[] = [
  {
    title: "Agentic systems",
    body: "Workflows where agents plan and build, and people approve every phase.",
    slugs: ["asdlc"],
  },
  {
    title: "Systems integration",
    body: "Two-way sync between systems with no API between them, where every record has to arrive and be traceable.",
    slugs: ["pharma-sync"],
  },
  {
    title: "Platform rebuilds",
    body: "A production platform rebuilt alone, used by about 20,000 people a day.",
    slugs: ["shuttle"],
  },
];

export const personalTypes: readonly WorkType[] = [
  {
    title: "Software for households",
    body: "Tools I built for my own household, then rewrote for general use.",
    slugs: ["panside", "offset"],
  },
  {
    title: "Tools for agentic work",
    body: "A visual editor for the configuration that agentic work runs on.",
    slugs: ["quorum"],
  },
  {
    title: "Reflection",
    body: "A reflection app eight years in the making.",
    slugs: ["pause-reset"],
  },
];

/**
 * Credentials and notable work, newest first. Each item is confirmed in Ryan's
 * brief, resume or interview answers.
 */
export const milestones: readonly { year: string; items: string[] }[] = [
  {
    year: "2026",
    items: [
      "Claude Certified Architect (CCA-F), Anthropic",
      "Designed and built the Agentic SDLC",
      "Led ASMBL's AI working group and wrote its charter",
    ],
  },
  {
    year: "2025",
    items: [
      "Started the RFx working group with a product owner",
      "Led the pharmaceutical data sync",
    ],
  },
  { year: "2024", items: ["Expert witness in two software delivery disputes"] },
  { year: "2023", items: ["Engineering Management certificate, LeadDev"] },
  { year: "2022", items: ["Management Training certificate, Reverb"] },
  {
    year: "2021",
    items: [
      "Rebuilt a global commuter shuttle platform for a Fortune 5 technology company",
    ],
  },
  { year: "2020", items: ["Started leading engineering teams"] },
  {
    year: "2018",
    items: [
      "Interface design featured in the CES keynote",
      "First front-end developer at Xinova",
    ],
  },
  { year: "2013", items: ["BFA in Graphic Design, Collins College"] },
];

/** The resume PDF in Sanity. Replace the file in the Profile to update it. */
export const RESUME_URL =
  "https://cdn.sanity.io/files/8tzt6p0y/production/5e1ba1e4a9b01f318729bc602e42c74fb3da78a8.pdf?dl=Ryan-Canfield-Resume.pdf";

export const closing = {
  title: "Hiring for an applied AI or senior engineering role?",
  contactHref: "/contact",
  linkedin: "https://www.linkedin.com/in/ryanmcanfield",
} as const;
