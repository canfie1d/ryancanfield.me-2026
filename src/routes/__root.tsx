import type { ReactNode } from "react";
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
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
      { name: "author", content: SITE.name },
      {
        name: "theme-color",
        content: "#eef1f3",
        media: "(prefers-color-scheme: light)",
      },
      {
        name: "theme-color",
        content: "#1a1f25",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    links: [
      {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        href: "/favicon-32.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "192x192",
        href: "/icon-192.png",
      },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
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
      {import.meta.env.DEV ? <AxeDevTool /> : null}
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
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
