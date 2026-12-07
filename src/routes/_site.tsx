import { createFileRoute, Outlet } from "@tanstack/react-router";
import { cms, STAGING } from "~/site/cms/client";
import { SiteFooter } from "~/site/components/SiteFooter";
import { SiteHeader } from "~/site/components/SiteHeader";
import { StagingBar } from "~/site/components/StagingBar";
import { THEME_SCRIPT } from "~/site/theme";
import siteStylesHref from "~/site/styles/site.scss?url";

/** Portfolio shell. Must not import game code (enforced in eslint.config.js). */
export const Route = createFileRoute("/_site")({
  // Writing stays out of the menu until something is published.
  loader: async () => ({ showWriting: await cms.hasEssays() }),
  head: () => ({
    // Staging shows unpublished drafts, so keep it out of search results.
    meta: STAGING ? [{ name: "robots", content: "noindex, nofollow" }] : [],
    links: [
      { rel: "stylesheet", href: siteStylesHref },
      ...[
        "/fonts/inter-latin-wght.woff2",
        "/fonts/newsreader-latin-opsz.woff2",
      ].map((href) => ({
        rel: "preload",
        href,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous" as const,
      })),
    ],
    // Runs before the first paint, so a saved theme never flashes.
    scripts: [{ children: THEME_SCRIPT }],
  }),
  component: SiteLayout,
});

function SiteLayout() {
  const { showWriting } = Route.useLoaderData();
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader showWriting={showWriting} />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
      {STAGING && <StagingBar />}
    </>
  );
}
