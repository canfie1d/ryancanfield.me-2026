import { createFileRoute, Outlet } from "@tanstack/react-router";
import { SiteFooter } from "~/site/components/SiteFooter";
import { SiteHeader } from "~/site/components/SiteHeader";
import { THEME_SCRIPT } from "~/site/theme";
import siteStylesHref from "~/site/styles/site.scss?url";

/** Portfolio shell. Must not import game code (enforced in eslint.config.js). */
export const Route = createFileRoute("/_site")({
  head: () => ({
    links: [
      { rel: "stylesheet", href: siteStylesHref },
      ...["/fonts/inter-latin-wght.woff2", "/fonts/newsreader-latin-opsz.woff2"].map((href) => ({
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
  return (
    <>
      <a
        className="skip-link"
        href="#main"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main
        id="main"
        tabIndex={-1}
      >
        <Outlet />
      </main>
      <SiteFooter />
    </>
  );
}
