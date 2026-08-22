import { create } from "zustand";
import { ACHIEVEMENTS, isAchievementId } from "~/data/achievements";
import { createJSONStorage, persist } from "zustand/middleware";
import { getSSRSafeStorage } from "~/lib/ssrStorage";
import { useUserStore } from "~/stores/user";
import { useNotificationStore } from "~/stores/notification";

export type AchievementType = {
  id: string;
  title: string;
  description: string;
  collectedDate: string | null;
  icon: string;
};

type AchievementLookup = { id: string; title: string; description: string; icon: string }[];

type AchievementStateTypes = {
  loadingAchievements: boolean;
  achievements: AchievementType[];
  achievementsLookup: AchievementLookup | null;
  setAchievementsLookup: (lookup: AchievementLookup | null) => void;
  hasAchievement: (achievementId: AchievementType["id"]) => boolean;
  addAchievement: (
    achievementId: AchievementType["id"],
    options?: { silent?: boolean }
  ) => Promise<void>;
  resetAchievements: () => Promise<void>;
  loadAchievements: () => Promise<void>;
  setToast: (toast: { open: boolean; title: string; message: string }) => void;
  /** Dev panel — replaces local list only (does not call APIs) */
  replaceAchievementsDev: (achievements: AchievementType[]) => void;
};

export const useAchievementStore = create<AchievementStateTypes>()(
  persist(
    (set, get) => ({
      loadingAchievements: false,
      achievements: [],
      achievementsLookup: null,
      setAchievementsLookup: (lookup) => set({ achievementsLookup: lookup }),
      setToast: (toast) => {
        if (toast.open && toast.title) {
          useNotificationStore.getState().addNotification({
            type: "achievement",
            title: toast.title,
            message: toast.message ?? "",
            icon: "cert",
          });
        }
      },
      addAchievement: async (
        achievementId: AchievementType["id"],
        options?: { silent?: boolean }
      ) => {
        const lookup = get().achievementsLookup ?? ACHIEVEMENTS;
        const found = lookup.find((a) => a.id === achievementId);
        if (!found || get().hasAchievement(achievementId)) return;

        const achievement: AchievementType = {
          ...found,
          collectedDate: new Date().toISOString(),
        };

        set((state) => ({
          achievements: [...state.achievements, achievement],
        }));

        if (!options?.silent) {
          useNotificationStore.getState().addNotification({
            type: "achievement",
            title: achievement.title,
            message: achievement.description,
            icon: achievement.icon,
          });
        }

        fetch("/api/add-achievement", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            achievement,
            username: useUserStore.getState().username,
          }),
        }).catch(() => {
          // Fail silently – achievements still saved locally
        });
      },
      hasAchievement: (achievementId: AchievementType["id"]) => {
        return get().achievements.some(
          (achievement: AchievementType) => achievement.id === achievementId
        );
      },
      resetAchievements: async () => {
        await fetch("/api/delete-achievements", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: useUserStore.getState().username }),
        }).catch(() => {
          // Fail silently
        });
        set({ achievements: [] });
      },
      loadAchievements: async () => {
        const username = useUserStore.getState().username;
        if (!username) return;
        set({ loadingAchievements: true });
        try {
          const response = await fetch(`/api/get-achievements?user=${username}`);
          if (!response.ok) {
            set({ loadingAchievements: false });
            return;
          }
          const data = await response.json();
          if (data.achievements) {
            const serverAchievements = (data.achievements as AchievementType[]).filter(
              (achievement) => isAchievementId(achievement.id),
            );
            const serverIds = new Set(
              serverAchievements.map((achievement) => achievement.id),
            );
            const localOnly = get().achievements.filter(
              (achievement) =>
                isAchievementId(achievement.id) && !serverIds.has(achievement.id),
            );
            const merged = [...serverAchievements, ...localOnly];
            set({ achievements: merged, loadingAchievements: false });
          } else {
            set({ loadingAchievements: false });
          }
        } catch {
          set({ loadingAchievements: false });
        }
      },

      replaceAchievementsDev: (achievements: AchievementType[]) => {
        set({ achievements });
      },
    }),
    {
      name: "achievement-storage",
      storage: createJSONStorage(getSSRSafeStorage),
      skipHydration: true,
      partialize: (state) => ({
        loadingAchievements: state.loadingAchievements,
        achievements: state.achievements,
        achievementsLookup: state.achievementsLookup,
      }),
    }
  )
);
