import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getSSRSafeStorage } from "~/lib/ssrStorage";
import { pageNames } from "~/data/themeConfig";

// ─── Types ─────────────────────────────────────────────────────────────────

export const VINE_AREAS = ["layout", ...pageNames] as const;
export type VineArea = (typeof VINE_AREAS)[number];

const DEFAULT_VINE_CUT: Record<VineArea, boolean> = Object.fromEntries(
  VINE_AREAS.map((a) => [a, false]),
) as Record<VineArea, boolean>;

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
        import("~/lib/syncUserState").then((m) => m.syncUserStateToServer().catch(() => { }));
      },
      isVineCut: (area: VineArea) => get().vineCut[area] ?? false,
      setVineCutDev: (next: Record<VineArea, boolean>) => {
        const vineCut = Object.fromEntries(
          VINE_AREAS.map((a) => [a, Boolean(next[a])]),
        ) as Record<VineArea, boolean>;
        set({ vineCut });
        import("~/lib/syncUserState").then((m) => m.syncUserStateToServer().catch(() => { }));
      },
      setHadVinesCutBeforeSwitch: (hadVinesCutBeforeSwitch: boolean) => {
        set({ hadVinesCutBeforeSwitch });
        import("~/lib/syncUserState").then((m) => m.syncUserStateToServer().catch(() => { }));
      },
      setShowVineReturnModal: (v: boolean) => set({ showVineReturnModal: v }),
      handleThemeSwitchFromEryndor: () => {
        const { vineCut } = get();
        const hadVinesCut = Object.values(vineCut).some(Boolean);
        set({
          hadVinesCutBeforeSwitch: hadVinesCut,
          vineCut: { ...DEFAULT_VINE_CUT },
        });
        import("~/lib/syncUserState").then((m) => m.syncUserStateToServer().catch(() => { }));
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
        import("~/lib/syncUserState").then((m) => m.syncUserStateToServer().catch(() => { }));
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
      onRehydrateStorage: () => () => {
        if (typeof window === "undefined") return;
        import("~/stores/game/page-sockets").then((mod) => {
          const store = mod.usePageSocketStore;
          if (!store?.getState) return;
          setTimeout(() => {
            const placedItems = store.getState().placedItems;
            import("~/lib/sync-game-mode").then((syncMod) => {
              syncMod.syncGameModeFromPlacedItems(placedItems);
            });
          }, 0);
        });
      },
    }
  )
);
