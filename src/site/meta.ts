/** Defaults for page titles and link previews. Pages override these in their own head(). */
export const SITE = {
  url: "https://ryancanfield.me",
  name: "Ryan Canfield",
  title: "Ryan Canfield | Senior software engineer building agentic systems",
  description:
    "Senior software engineer building agentic systems and the products around them. Seattle, or remote in the US.",
  image: "/og-image.jpg",
  imageAlt:
    "Ryan Canfield, senior software engineer building agentic systems and the products around them.",
  linkedin: "https://www.linkedin.com/in/ryanmcanfield",
  github: "https://github.com/canfie1d",
} as const;

/** Who the site is about, for search engines. */
export const PERSON_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  image: `${SITE.url}${SITE.image}`,
  jobTitle: "Senior software engineer",
  description: SITE.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Seattle",
    addressRegion: "WA",
    addressCountry: "US",
  },
  sameAs: [SITE.linkedin, SITE.github],
});

type PageMeta = { title?: string; description?: string; path: string };

/** Title, description, canonical link, and link preview tags for one page. */
export function pageHead({
  title,
  description = SITE.description,
  path,
}: PageMeta) {
  const fullTitle = title ? `${title} | ${SITE.name}` : SITE.title;
  const url = `${SITE.url}${path === "/" ? "" : path}`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE.name },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: `${SITE.url}${SITE.image}` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: SITE.imageAlt },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${SITE.url}${SITE.image}` },
      { name: "twitter:image:alt", content: SITE.imageAlt },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
