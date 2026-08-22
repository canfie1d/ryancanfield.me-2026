import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getSSRSafeStorage } from "~/lib/ssrStorage";
import { scheduleUserStateSync } from "~/lib/userStateSyncScheduler";
import { pageNames } from "~/data/themeConfig";

// ─── Types ─────────────────────────────────────────────────────────────────

export const VINE_AREAS = ["layout", ...pageNames] as const;
export type VineArea = (typeof VINE_AREAS)[number];

export function createDefaultVineCut(): Record<VineArea, boolean> {
  return Object.fromEntries(
    VINE_AREAS.map((area) => [area, false]),
  ) as Record<VineArea, boolean>;
}

const DEFAULT_VINE_CUT = createDefaultVineCut();

// ─── Store state & actions ─────────────────────────────────────────────────

type GameStoreState = {
  // Vine cut
  vineCut: Record<VineArea, boolean>;
  hadVinesCutBeforeSwitch: boolean;
  showVineReturnModal: boolean;
  markVineCut: (area: VineArea) => void;
  isVineCut: (area: VineArea) => boolean;
  /** Dev panel — replaces vine flags; syncs to server */
  setVineCutDev: (next: Record<VineArea, boolean>) => void;
  setHadVinesCutBeforeSwitch: (v: boolean) => void;
  setShowVineReturnModal: (v: boolean) => void;
  handleThemeSwitchFromEryndor: () => void;
  handleThemeSwitchToEryndor: () => void;
};

// ─── Store ─────────────────────────────────────────────────────────────────

export const useGameStore = create<GameStoreState>()(
  persist(
    (set, get) => ({
      // Vine cut
      vineCut: { ...DEFAULT_VINE_CUT },
      hadVinesCutBeforeSwitch: false,
      showVineReturnModal: false,
      markVineCut: (area: VineArea) => {
        set((state) => {
          if (state.vineCut[area]) return state;
          return {
            vineCut: { ...state.vineCut, [area]: true },
          };
        });
        scheduleUserStateSync();
      },
      isVineCut: (area: VineArea) => get().vineCut[area] ?? false,
      setVineCutDev: (next: Record<VineArea, boolean>) => {
        const vineCut = Object.fromEntries(
          VINE_AREAS.map((a) => [a, Boolean(next[a])]),
        ) as Record<VineArea, boolean>;
        set({ vineCut });
        scheduleUserStateSync();
      },
      setHadVinesCutBeforeSwitch: (hadVinesCutBeforeSwitch: boolean) => {
        set({ hadVinesCutBeforeSwitch });
        scheduleUserStateSync();
      },
      setShowVineReturnModal: (v: boolean) => set({ showVineReturnModal: v }),
      handleThemeSwitchFromEryndor: () => {
        const { vineCut } = get();
        const hadVinesCut = Object.values(vineCut).some(Boolean);
        set({
          hadVinesCutBeforeSwitch: hadVinesCut,
          vineCut: { ...DEFAULT_VINE_CUT },
        });
        scheduleUserStateSync();
      },
      handleThemeSwitchToEryndor: () => {
        const { hadVinesCutBeforeSwitch } = get();
        if (hadVinesCutBeforeSwitch) {
          set({
            showVineReturnModal: true,
            hadVinesCutBeforeSwitch: false,
          });
        }
        set({ vineCut: { ...DEFAULT_VINE_CUT } });
        scheduleUserStateSync();
      },
    }),
    {
      name: "game-storage",
      storage: createJSONStorage(getSSRSafeStorage),
      partialize: (state) => ({
        vineCut: state.vineCut,
        hadVinesCutBeforeSwitch: state.hadVinesCutBeforeSwitch,
      }),
      skipHydration: true,
    }
  )
);
