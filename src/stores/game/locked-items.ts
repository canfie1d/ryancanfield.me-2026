import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getSSRSafeStorage } from "~/lib/ssrStorage";
import { type PageItemId } from "~/data/inventory";

type LockedItemsState = {
  locked: PageItemId[];
  addLocked: (id: PageItemId) => void;
  removeLocked: (id: PageItemId) => void;
  isLocked: (id: PageItemId) => boolean;
  hasLockedItems: () => boolean;
  /** Mark that user has seen the satchel on journey page (so we know to show locked page item) */
  setJourneySatchelSeen: (seen: boolean) => void;
  journeySatchelSeen: boolean;
  /** Dev panel — replaces locked page-item ids */
  setLockedDev: (locked: PageItemId[]) => void;
};

export const useLockedItemsStore = create<LockedItemsState>()(
  persist(
    (set, get) => ({
      locked: [],
      journeySatchelSeen: false,

      addLocked: (id) => {
        set((state) =>
          state.locked.includes(id) ? state : { locked: [...state.locked, id] },
        );
      },

      removeLocked: (id) => {
        set((state) => ({
          locked: state.locked.filter((i) => i !== id),
        }));
      },

      isLocked: (id) => get().locked.includes(id),

      hasLockedItems: () => get().locked.length > 0,

      setJourneySatchelSeen: (seen) => set({ journeySatchelSeen: seen }),

      setLockedDev: (locked: PageItemId[]) => {
        const seen = new Set<PageItemId>();
        const deduped: PageItemId[] = [];
        for (const id of locked) {
          if (seen.has(id)) continue;
          seen.add(id);
          deduped.push(id);
        }
        set({ locked: deduped });
      },
    }),
    {
      name: "locked-items-storage",
      storage: createJSONStorage(getSSRSafeStorage),
    }
  )
);
