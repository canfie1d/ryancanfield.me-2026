import type { ReactNode } from "react";
import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AxeDevTool } from "~/components/AxeDevTool";
import { SiteMessage } from "~/site/components/SiteMessage";
import { SITE } from "~/site/meta";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: SITE.title },
      { name: "description", content: SITE.description },
    ],
    links: [{ rel: "icon", type: "image/svg+xml", href: "/guild-logo-rmc.svg" }],
  }),
  component: RootComponent,
  notFoundComponent: () => (
    <SiteMessage
      title="Page not found"
      message="That page does not exist, or it has moved."
    />
  ),
  errorComponent: () => (
    <RootDocument>
      <SiteMessage
        title="Something went wrong"
        message="This page failed to load. Please try again, or go back to the home page."
      />
    </RootDocument>
  ),
});

function RootComponent() {
  return (
    <RootDocument>
      {import.meta.env.DEV ?
        <AxeDevTool />
      : null}
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
