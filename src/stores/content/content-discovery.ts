import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getSSRSafeStorage } from "~/lib/ssrStorage";
import { scheduleUserStateSync } from "~/lib/userStateSyncScheduler";

type ContentDiscoveryState = {
  viewedCaseStudyIds: string[];
  viewedArticleIds: string[];
  markCaseStudyViewed: (id: string) => void;
  markArticleViewed: (id: string) => void;
  reset: () => void;
  setViewedCaseStudyIdsDev: (ids: string[]) => void;
  setViewedArticleIdsDev: (ids: string[]) => void;
};

export const useContentDiscoveryStore = create<ContentDiscoveryState>()(
  persist(
    (set, get) => ({
      viewedCaseStudyIds: [],
      viewedArticleIds: [],
      markCaseStudyViewed: (id: string) => {
        const current = get().viewedCaseStudyIds;
        if (current.includes(id)) return;
        set({ viewedCaseStudyIds: [...current, id] });
        scheduleUserStateSync();
      },
      markArticleViewed: (id: string) => {
        const current = get().viewedArticleIds;
        if (current.includes(id)) return;
        set({ viewedArticleIds: [...current, id] });
        scheduleUserStateSync();
      },
      reset: () => {
        set({
          viewedCaseStudyIds: [],
          viewedArticleIds: [],
        });
        scheduleUserStateSync();
      },

      setViewedCaseStudyIdsDev: (ids: string[]) => {
        const seen = new Set<string>();
        const deduped: string[] = [];
        for (const id of ids) {
          const t = id.trim();
          if (!t || seen.has(t)) continue;
          seen.add(t);
          deduped.push(t);
        }
        set({ viewedCaseStudyIds: deduped });
        scheduleUserStateSync();
      },

      setViewedArticleIdsDev: (ids: string[]) => {
        const seen = new Set<string>();
        const deduped: string[] = [];
        for (const id of ids) {
          const t = id.trim();
          if (!t || seen.has(t)) continue;
          seen.add(t);
          deduped.push(t);
        }
        set({ viewedArticleIds: deduped });
        scheduleUserStateSync();
      },
    }),
    {
      name: "content-discovery-storage",
      storage: createJSONStorage(getSSRSafeStorage),
      skipHydration: true,
    }
  )
);
