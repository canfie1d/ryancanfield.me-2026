import * as fallback from "~/site/content/home";
import { cms, type HomeProfile, type Prose } from "./client";

const plainParagraphs = (prose: Prose) =>
  (prose ?? []).map((block) =>
    (block.children ?? []).map((span) => span.text ?? "").join(""),
  );

const AI_ESSAY = "how-i-work-with-ai";

/**
 * Home copy from published Sanity content. Anything not yet published falls back
 * to the approved copy in content/home.ts, so the page is never empty.
 */
export async function loadHome() {
  const [profile, caseStudies, projects, testimonials, about, essays] =
    await Promise.all([
      cms.homeProfile(),
      cms.caseStudies(),
      cms.projects(),
      cms.testimonials(),
      cms.profile(),
      cms.essays(),
    ]);
  const p: HomeProfile = profile ?? {};
  return {
    hero: {
      ...fallback.hero,
      title: p.headline ?? fallback.hero.title,
      lede: p.lede ?? fallback.hero.lede,
      location: p.location ?? fallback.hero.location,
    },
    stats: p.stats?.length ? p.stats : fallback.stats,
    clientWork: caseStudies.length
      ? caseStudies.map((study) => ({
          slug: study.slug,
          tag: study.tag ?? "",
          title: study.title,
          summary: study.cardSummary ?? "",
          featured: study.featured,
          href: `/work/${study.slug}`,
        }))
      : fallback.clientWork.map((card) => ({ ...card, href: undefined })),
    howIWork: {
      ...fallback.howIWork,
      quote: p.aiQuote ?? fallback.howIWork.quote,
      body: p.aiBody ?? fallback.howIWork.body,
      // The long form, once it is published.
      essayHref: essays.some((e) => e.slug === AI_ESSAY)
        ? `/writing/${AI_ESSAY}`
        : undefined,
    },
    projects: projects.length
      ? projects.map((project) => ({
          slug: project.slug,
          name: project.title,
          summary: project.cardSummary ?? "",
          status: project.status,
          href: `/projects/${project.slug}`,
        }))
      : fallback.projects.map((project) => ({ ...project, href: undefined })),
    leadership: {
      title: fallback.leadership.title,
      paragraphs: p.leadership?.length
        ? plainParagraphs(p.leadership)
        : [...fallback.leadership.paragraphs],
      credentials: p.credentials
        ? fallback.splitCredentials(p.credentials)
        : [...fallback.leadership.credentials],
    },
    // Only what Ryan has approved and published. No fallback.
    testimonials,
    // About lives on the home page. Empty until Ryan publishes the profile.
    about: {
      body: about?.about ?? [],
      principles: about?.principles ?? [],
    },
    closing: {
      ...fallback.closing,
      title: p.closingTitle ?? fallback.closing.title,
    },
  };
}

export type HomeContent = Awaited<ReturnType<typeof loadHome>>;
