import { Outlet, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import React, { useLayoutEffect, useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useAchievementStore } from "~/stores/achievements";
import { useContentDiscoveryStore } from "~/stores/content-discovery";
import { useGameStore } from "~/stores/game";
import { useInventoryStore } from "~/stores/inventory";
import { usePageSocketStore } from "~/stores/page-sockets";
import { useUserStore } from "~/stores/user";
import { loadUserState } from "~/lib/syncUserState";
import { syncGameModeFromPlacedItems } from "~/lib/sync-game-mode";
import { IdentityProvider } from "~/contexts/IdentityContext";
import { AchievementLookupProvider } from "~/providers/AchievementLookupProvider";
import { InventoryItemsProvider } from "~/providers/InventoryItemsProvider";
import ErrorBoundary from "~/components/ErrorBoundary";
import Layout from "~/components/Layout";
import PageTitle from "~/components/PageHeader/PageHeader";
import SiteMetaUpdater from "~/components/SiteMetaUpdater";
import ThemeSync from "~/components/ThemeSync/ThemeSync";
import { AxeDevTool } from "~/components/AxeDevTool";
import "~/styles/globals.scss";

const queryClient = new QueryClient();
let progressRestorePromise: Promise<void> | null = null;

function restoreProgress(): Promise<void> {
  progressRestorePromise ??= (async () => {
    await Promise.all([
      useUserStore.persist.rehydrate(),
      useInventoryStore.persist.rehydrate(),
      useGameStore.persist.rehydrate(),
      usePageSocketStore.persist.rehydrate(),
      useAchievementStore.persist.rehydrate(),
      useContentDiscoveryStore.persist.rehydrate(),
    ]);
    await Promise.all([
      useAchievementStore.getState().loadAchievements(),
      loadUserState(),
    ]);
    syncGameModeFromPlacedItems(usePageSocketStore.getState().placedItems);
  })();

  return progressRestorePromise;
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        name: "description",
        content:
          "Seattle-based software engineering leader at ASMBL, specializing in impactful solutions with a focus on equity, accessibility, and sustainability. Beyond the code, interests include skateboarding, woodworking, and creative tinkering.",
      },
      { title: "Ryan Canfield – Seattle-based software engineering leader" },
      { property: "og:title", content: "Ryan Canfield" },
      {
        property: "og:description",
        content:
          "Seattle-based software engineering leader at ASMBL, specializing in impactful solutions with a focus on equity, accessibility, and sustainability.",
      },
      {
        property: "og:image",
        content: "https://ryancanfield.me/guild-logo-rmc.svg",
      },
      { property: "og:url", content: "https://ryancanfield.me" },
      { name: "theme-color", content: "#d3d3d3" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/guild-logo-rmc.svg" },
      { rel: "apple-touch-icon", href: "/guild-logo-rmc.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      { rel: "preconnect", href: "https://cdn.sanity.io", crossOrigin: "anonymous" },
      // Fonts loaded async in index.html to avoid render-blocking
    ],
  }),
  component: RootComponent,
});

function RootComponent() {
  const [isReady, setIsReady] = useState(false);

  useLayoutEffect(() => {
    let isCancelled = false;

    void restoreProgress().then(() => {
      if (!isCancelled) setIsReady(true);
    });
    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <RootDocument>
      <React.StrictMode>
        {process.env.NODE_ENV !== "production" ?
          <AxeDevTool />
        : null}
        {isReady ?
          <QueryClientProvider client={queryClient}>
            <ErrorBoundary>
              <IdentityProvider>
                <AchievementLookupProvider>
                  <InventoryItemsProvider>
                    <ThemeSync />
                    <SiteMetaUpdater />
                    <Layout>
                      <PageTitle />
                      <Outlet />
                    </Layout>
                  </InventoryItemsProvider>
                </AchievementLookupProvider>
              </IdentityProvider>
            </ErrorBoundary>
          </QueryClientProvider>
        : null}
      </React.StrictMode>
    </RootDocument>
  );
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <form
          name="contact"
          method="post"
          data-netlify="true"
          netlify-honeypot="bot-field"
          hidden
        >
          <input
            type="hidden"
            name="form-name"
            value="contact"
          />
          <input
            type="text"
            name="bot-field"
            aria-hidden="true"
          />
          <input
            type="text"
            name="name"
            aria-hidden="true"
          />
          <input
            type="email"
            name="email"
            aria-hidden="true"
          />
          <textarea
            name="message"
            aria-hidden="true"
          />
        </form>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
