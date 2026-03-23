import { useEffect } from "react";
import { LayoutGroup } from "motion/react";
import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import { useShortcuts } from "~/hooks/useShortcuts";
import { usePageScrollStore } from "~/stores/scroll";
import PageContentArea from "~/components/PageContentArea/PageContentArea";
import PagePreview from "~/components/Preview/PagePreview";
import PageWrapper from "~/components/PageWrapper";
import Home from "~/pages/Home";
import type { PageNames } from "~/data/themeConfig";

export const Route = createFileRoute("/_app")({
  component: AppLayout,
});

function AppLayout() {
  const setScrolled = usePageScrollStore((store) => store.setScrolled);
  const { pathname } = useLocation();
  useShortcuts();

  useEffect(() => {
    setScrolled(false);
  }, [pathname, setScrolled]);

  const renderLayout = () => {
    const pageName = pathname.slice(1) as PageNames;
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

    if (pageName === "404") {
      return <Outlet />;
    }

    return <Home />;
  };

  return <LayoutGroup>{renderLayout()}</LayoutGroup>;
}
