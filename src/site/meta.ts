/** Defaults for page titles and link previews. Pages override these in their own head(). */
export const SITE = {
  url: "https://ryancanfield.me",
  name: "Ryan Canfield",
  title: "Ryan Canfield | Senior software engineer in Seattle",
  description:
    "Senior software engineer building agentic systems and the products around them. Based in Seattle.",
} as const;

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
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
