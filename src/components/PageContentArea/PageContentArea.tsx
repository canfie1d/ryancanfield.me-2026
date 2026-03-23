import { ReactNode } from "react";
import { Suspense } from "react";
import { Outlet } from "@tanstack/react-router";
import { PageTransition } from "~/components/PageTransition/PageTransition";
import type { PageNames } from "~/data/themeConfig";

const PageContentArea = ({ pageName, fallback }: { pageName: PageNames; fallback: ReactNode }) => {
  return (
    <div
      style={{
        minHeight: "100%",
      }}
    >
      <PageTransition pageName={pageName}>
        <div
          style={{
            flex: 1,
            minHeight: 0,
            overflow: "hidden",
            height: `calc(100svh - var(--spacing-unit) * 1.5) !important`,
          }}
        >
          <Suspense fallback={fallback}>
            <Outlet />
          </Suspense>
        </div>
      </PageTransition>
    </div>
  );
};

export default PageContentArea;
