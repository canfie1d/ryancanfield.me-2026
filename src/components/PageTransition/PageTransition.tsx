import { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useRouterState } from "@tanstack/react-router";
import { useGetColorsFromTheme } from "~/helpers/getColorsFromTheme";
import type { PageNames } from "~/data/themeConfig";
import styles from "./PageTransition.module.scss";

const FADE_DURATION = 0.18;

export function PageTransition({
  children,
  pageName,
}: {
  children: ReactNode;
  pageName: PageNames;
}) {
  const showOverlay = useRouterState({
    select: (state) => state.isTransitioning || state.status === "pending" || state.isLoading,
  });
  const prefersReducedMotion = useReducedMotion();
  const { backgroundColor } = useGetColorsFromTheme(pageName);
  const duration = prefersReducedMotion ? 0 : FADE_DURATION;

  return (
    <div style={{ position: "relative", flex: 1, minHeight: 0, overflow: "hidden" }}>
      {children}
      <motion.div
        className={styles.overlay}
        style={{ backgroundColor }}
        initial={false}
        animate={{
          display: showOverlay ? "block" : "none",
        }}
        transition={{ duration, ease: "easeOut" }}
        aria-hidden={!showOverlay}
      >
        <div
          className={styles.skeleton}
          aria-label="Loading page"
        >
          <div className={styles.skeletonMeta}>
            <div className={styles.skeletonMetaMark} />
          </div>
          <div className={styles.skeletonHeader}>
            <div className={styles.skeletonIcon} />
            <div className={styles.skeletonTitle} />
            <div className={styles.skeletonSubtitle} />
          </div>
          <div className={styles.skeletonBody}>
            <div className={styles.skeletonBodyHeader}>
              <div className={styles.skeletonBodyHeaderBlock} />
              <div className={styles.skeletonBodyHeaderBlock} />
              <div className={styles.skeletonBodyHeaderBlock} />
            </div>
            <div className={styles.skeletonLine} />
            <div className={styles.skeletonLine} />
            <div className={styles.skeletonLine} />
            <div className={styles.skeletonLine} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
