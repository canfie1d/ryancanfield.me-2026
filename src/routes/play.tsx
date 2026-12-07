import React, { useEffect, useLayoutEffect, useState } from "react";
import { LayoutGroup } from "motion/react";
import { createFileRoute, Outlet } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useAchievementStore } from "~/stores/achievements";
import { useContentDiscoveryStore } from "~/stores/content-discovery";
import { useGameStore } from "~/stores/game";
import { useInventoryStore } from "~/stores/inventory";
import { usePageScrollStore } from "~/stores/scroll";
import { usePageSocketStore } from "~/stores/page-sockets";
import { useUserStore } from "~/stores/user";
import { useShortcuts } from "~/hooks/useShortcuts";
import { loadUserState } from "~/lib/syncUserState";
import { syncGameModeFromPlacedItems } from "~/lib/sync-game-mode";
import { usePlayLocation } from "~/play/routing";
import { IdentityProvider } from "~/contexts/IdentityContext";
import { AchievementLookupProvider } from "~/providers/AchievementLookupProvider";
import { InventoryItemsProvider } from "~/providers/InventoryItemsProvider";
import ErrorBoundary from "~/components/ErrorBoundary";
import Layout from "~/components/Layout";
import PageTitle from "~/components/PageHeader/PageHeader";
import PageContentArea from "~/components/PageContentArea/PageContentArea";
import PagePreview from "~/components/Preview/PagePreview";
import PageWrapper from "~/components/PageWrapper";
import ThemeSync from "~/components/ThemeSync/ThemeSync";
import Home from "~/pages/Home";
import type { PageNames } from "~/data/themeConfig";
import globalsHref from "~/styles/globals.scss?url";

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

/**
 * The playground: the game, themes, and animated layout from the earlier site.
 * Client-only, because its progress lives in the visitor's browser.
 */
export const Route = createFileRoute("/play")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Playground | Ryan Canfield" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [
      { rel: "stylesheet", href: globalsHref },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Nunito:wght@300;600;800&family=Noto+Serif:wght@400;600&display=swap",
      },
    ],
  }),
  component: PlayRoot,
});

function PlayRoot() {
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

  if (!isReady) return null;

  return (
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <ErrorBoundary>
          <IdentityProvider>
            <AchievementLookupProvider>
              <InventoryItemsProvider>
                <ThemeSync />
                <Layout>
                  <PageTitle />
                  <AppLayout />
                </Layout>
              </InventoryItemsProvider>
            </AchievementLookupProvider>
          </IdentityProvider>
        </ErrorBoundary>
      </QueryClientProvider>
    </React.StrictMode>
  );
}

function AppLayout() {
  const setScrolled = usePageScrollStore((store) => store.setScrolled);
  const { pathname } = usePlayLocation();
  useShortcuts();

  useEffect(() => {
    setScrolled(false);
  }, [pathname, setScrolled]);

  const renderLayout = () => {
    const pageName = pathname.slice(1) as PageNames;
    if (pathname === "/") {
      return <Home />;
    }

    if (pageName === "about" || pageName === "the-scroll") {
      return (
        <>
          <PageWrapper
            pageName={pageName}
            initial={false}
            isCurrent
          >
            <PageContentArea
              pageName={pageName}
              fallback={<PagePreview pageName={pageName} />}
            />
          </PageWrapper>
          <PageWrapper pageName="work">
            <PagePreview pageName="work" />
          </PageWrapper>
          <PageWrapper pageName="writing">
            <PagePreview pageName="writing" />
          </PageWrapper>
          <PageWrapper pageName="contact">
            <PagePreview pageName="contact" />
          </PageWrapper>
        </>
      );
    }
    if (pageName === "work" || pageName.startsWith("work/") || pageName === "the-guild") {
      return (
        <>
          <PageWrapper pageName="about">
            <PagePreview pageName="about" />
          </PageWrapper>
          <PageWrapper
            pageName={pageName}
            initial={false}
            isCurrent
          >
            <PageContentArea
              pageName={pageName}
              fallback={<PagePreview pageName={pageName} />}
            />
          </PageWrapper>
          <PageWrapper pageName="writing">
            <PagePreview pageName="writing" />
          </PageWrapper>
          <PageWrapper pageName="contact">
            <PagePreview pageName="contact" />
          </PageWrapper>
        </>
      );
    }
    if (pageName === "writing" || pageName === "the-codex") {
      return (
        <>
          <PageWrapper pageName="about">
            <PagePreview pageName="about" />
          </PageWrapper>
          <PageWrapper pageName="work">
            <PagePreview pageName="work" />
          </PageWrapper>
          <PageWrapper
            pageName={pageName}
            initial={false}
            isCurrent
          >
            <PageContentArea
              pageName={pageName}
              fallback={<PagePreview pageName={pageName} />}
            />
          </PageWrapper>
          <PageWrapper pageName="contact">
            <PagePreview pageName="contact" />
          </PageWrapper>
        </>
      );
    }
    if (pageName === "contact" || pageName === "the-signet") {
      return (
        <>
          <PageWrapper pageName="about">
            <PagePreview pageName="about" />
          </PageWrapper>
          <PageWrapper pageName="work">
            <PagePreview pageName="work" />
          </PageWrapper>
          <PageWrapper pageName="writing">
            <PagePreview pageName="writing" />
          </PageWrapper>
          <PageWrapper
            pageName={pageName}
            initial={false}
            isCurrent
          >
            <PageContentArea
              pageName={pageName}
              fallback={<PagePreview pageName={pageName} />}
            />
          </PageWrapper>
        </>
      );
    }
    if (pageName === "eryndor" || pageName === "6374" || pageName === "⓺⓷⓻⓸") {
      return (
        <PageWrapper
          pageName={pageName}
          isCurrent
        >
          <PageContentArea
            pageName={pageName}
            fallback={<PagePreview pageName={pageName} />}
          />
        </PageWrapper>
      );
    }

    return <Outlet />;
  };

  return <LayoutGroup>{renderLayout()}</LayoutGroup>;
}
