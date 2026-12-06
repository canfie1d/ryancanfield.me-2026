import { createClient } from "@sanity/client";

/** Published content only. Drafts never reach the live site. */
const client = createClient({
  projectId: "8tzt6p0y",
  dataset: "production",
  apiVersion: "2025-01-01",
  useCdn: true,
  perspective: "published",
});

/** True in a staging build, which reads saved drafts (see scripts/snapshot-drafts.ts). */
export const STAGING = import.meta.env.VITE_CMS_SNAPSHOT === "drafts";

function fetchCms<T>(query: string, params: Record<string, unknown> = {}) {
  if (STAGING) {
    return import("./snapshot").then((m) => m.snapshotFetch<T>(query, params));
  }
  return client.fetch<T>(query, params);
}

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
export type EssayCard = {
  slug: string;
  title: string;
  dek?: string;
  publishedAt?: string;
  /** Plain text of the body, for reading time. */
  text?: string;
  /** The opening paragraph, shown when there is no dek. */
  excerpt?: string;
  /** Section headings, in order. */
  headings?: string[];
  /** The first code sample, if the essay has one. */
  code?: { language?: string; code?: string } | null;
};
export type CodeBlock = {
  _type: "codeBlock";
  _key: string;
  language?: string;
  code?: string;
};
export type Essay = EssayCard & { body?: (Block | CodeBlock)[] };

export type Testimonial = {
  _id: string;
  name: string;
  position?: string;
  company?: string;
  paraphrase: string;
};

export type Profile = {
  about: Prose;
  principles?: { _key: string; title: string; body: string }[];
};

const card = `"slug": slug.current, title, tag, cardSummary, featured`;
const essayCard = `"slug": slug.current, title, dek, publishedAt`;
const projectCard = `"slug": slug.current, title, status, cardSummary`;

export const cms = {
  caseStudies: () =>
    fetchCms<CaseStudyCard[]>(
      `*[_type == "clientCaseStudy"] | order(order asc) { ${card} }`,
    ),
  caseStudy: (slug: string) =>
    fetchCms<CaseStudy | null>(
      `*[_type == "clientCaseStudy" && slug.current == $slug][0] { ..., ${card} }`,
      { slug },
    ),
  projects: () =>
    fetchCms<ProjectCard[]>(
      `*[_type == "personalProject"] | order(order asc) { ${projectCard} }`,
    ),
  project: (slug: string) =>
    fetchCms<Project | null>(
      `*[_type == "personalProject" && slug.current == $slug][0] { ..., ${projectCard} }`,
      { slug },
    ),
  homeProfile: () =>
    fetchCms<HomeProfile | null>(
      `*[_type == "profile"][0] { headline, lede, location, stats[] { _key, value, label }, aiQuote, aiBody, leadership, credentials, closingTitle }`,
    ),
  essays: () =>
    fetchCms<EssayCard[]>(
      `*[_type == "essay"] | order(publishedAt desc) { ${essayCard}, "text": pt::text(body), "excerpt": pt::text(body[_type == "block" && style == "normal" && !defined(listItem)][0]), "headings": body[style == "h2"].children[0].text, "code": body[_type == "codeBlock"][0]{ language, code } }`,
    ),
  essay: (slug: string) =>
    fetchCms<Essay | null>(
      `*[_type == "essay" && slug.current == $slug][0] { ${essayCard}, body }`,
      { slug },
    ),
  hasEssays: () => fetchCms<boolean>(`count(*[_type == "essay"]) > 0`),
  testimonials: () =>
    fetchCms<Testimonial[]>(
      `*[_type == "recommendation" && showOnHome == true && defined(paraphrase)] | order(order asc) { _id, name, position, company, paraphrase }`,
    ),
  roles: () => fetchCms<Role[]>(`*[_type == "role"] | order(order asc)`),
  profile: () =>
    fetchCms<Profile | null>(`*[_type == "profile"][0] { about, principles }`),
};
