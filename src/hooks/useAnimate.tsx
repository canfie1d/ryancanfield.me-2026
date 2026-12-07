"use client";

import { usePlayLocation } from "~/play/routing";
import { useOrientation } from "~/hooks/useOrientation";
import { useCaseStudies } from "~/hooks/useSanityContent";

export const useAnimate = () => {
  const { pathname } = usePlayLocation();
  const { data: caseStudies } = useCaseStudies();
  const caseStudyPaths = caseStudies?.map((c) => `/work/${c.id}`) ?? [];

  const orientation = useOrientation();
  const isPortrait = orientation === "portrait";

  const slide = (pageName: string) => {
    const isCurrent = pathname === `/${pageName}`;
    const caseStudy = pageName === "work" && caseStudyPaths.includes(pathname);

    if (pathname === "/") {
      if (isPortrait) {
        return { flex: "1 1 0%" }; // Equal vertical distribution
      }
      return { flex: "0 0 auto", width: "calc(20% - 24px)" }; // Explicit flex reset + width keeps 20% reserved for fixed PageTitle
    } else if (isCurrent || caseStudy) {
      if (isPortrait) {
        // Mirror horizontal: current takes full main-axis (flex), full cross-axis (width)
        return { flex: "1 1 0%", minHeight: 0, width: "100%" };
      }
      // Grow to fill remaining row space. `width: 100%` resolved against the full flex
      // container and overshot before reflow when siblings became fixed-width strips.
      return { flex: "1 1 0%", minWidth: 0, minHeight: 0, height: "100%" };
    } else {
      if (isPortrait) {
        return { flex: "0 0 auto", width: "100%" };
      }
      return { flex: "0 0 auto", height: "100%" };
    }
  };

  return { slide };
};
