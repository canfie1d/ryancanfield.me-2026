import { createClient } from "@sanity/client";

/** Published content only. Drafts never reach the site. */
const client = createClient({
  projectId: "8tzt6p0y",
  dataset: "production",
  apiVersion: "2025-01-01",
  useCdn: true,
  perspective: "published",
});

type Span = { _type: string; _key: string; text?: string; marks?: string[] };
type Block = {
  _type: string;
  _key: string;
  style?: string;
  listItem?: string;
  level?: number;
  markDefs?: { _type: string; _key: string; href?: string }[];
  children?: Span[];
};
/** Portable text, typed concretely so route loaders can serialize it. */
export type Prose = Block[] | undefined;
export type Stat = { _key: string; value: string; label: string };

export type CaseStudyCard = {
  slug: string;
  title: string;
  tag?: string;
  cardSummary?: string;
  featured?: boolean;
};
export type CaseStudy = CaseStudyCard & {
  summary: Prose;
  role?: string;
  when?: string;
  team?: string;
  stack?: string;
  problem: Prose;
  constraints: Prose;
  howItWorked: Prose;
  decisions?: { _key: string; decision: string; cost?: string }[];
  result: Prose;
  stats?: Stat[];
  whatIdChange: Prose;
};

export type ProjectCard = {
  slug: string;
  title: string;
  status?: string;
  cardSummary?: string;
};
export type Project = ProjectCard & {
  whatItIs: Prose;
  why: Prose;
  decisions: Prose;
  stack?: string;
  link?: string;
};

export type Role = {
  _id: string;
  employer: string;
  when?: string;
  titles?: { _key: string; title: string; when?: string }[];
  body: Prose;
};
export type HomeProfile = {
  headline?: string;
  lede?: string;
  location?: string;
  stats?: Stat[];
  aiQuote?: string;
  aiBody?: string;
  leadership?: Prose;
  credentials?: string;
  closingTitle?: string;
};
export type Profile = {
  about: Prose;
  principles?: { _key: string; title: string; body: string }[];
};

const card = `"slug": slug.current, title, tag, cardSummary, featured`;
const projectCard = `"slug": slug.current, title, status, cardSummary`;

export const cms = {
  caseStudies: () =>
    client.fetch<CaseStudyCard[]>(
      `*[_type == "clientCaseStudy"] | order(order asc) { ${card} }`,
    ),
  caseStudy: (slug: string) =>
    client.fetch<CaseStudy | null>(
      `*[_type == "clientCaseStudy" && slug.current == $slug][0] { ..., ${card} }`,
      { slug },
    ),
  projects: () =>
    client.fetch<ProjectCard[]>(
      `*[_type == "personalProject"] | order(order asc) { ${projectCard} }`,
    ),
  project: (slug: string) =>
    client.fetch<Project | null>(
      `*[_type == "personalProject" && slug.current == $slug][0] { ..., ${projectCard} }`,
      { slug },
    ),
  homeProfile: () =>
    client.fetch<HomeProfile | null>(
      `*[_type == "profile"][0] { headline, lede, location, stats[] { _key, value, label }, aiQuote, aiBody, leadership, credentials, closingTitle }`,
    ),
  roles: () => client.fetch<Role[]>(`*[_type == "role"] | order(order asc)`),
  profile: () =>
    client.fetch<Profile | null>(
      `*[_type == "profile"][0] { about, principles }`,
    ),
};
