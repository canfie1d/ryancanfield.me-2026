import { useEffect, useRef } from "react";
import { useLocation } from "@tanstack/react-router";
import { useGameStore } from "~/stores/game";

/** Dev-only: logs vine-cut state + pathname on render and navigation. Remove after debugging. */
const VineCutDebug = () => {
  const { pathname } = useLocation();
  const vineCut = useGameStore((s) => s.vineCut);
  const prevPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prev = prevPathRef.current;
    prevPathRef.current = pathname;
    const isNav = prev !== null && prev !== pathname;
    console.log("[vine-cut debug]", {
      pathname,
      vineCut,
      ...(isNav && { navigatedFrom: prev }),
    });
  }, [pathname, vineCut]);

  return null;
};

export default VineCutDebug;
