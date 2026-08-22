import { useEffect, type ReactNode } from "react";
import { ACHIEVEMENTS } from "~/data/achievements";
import { useAchievements } from "~/hooks/useSanityContent";
import { useAchievementStore } from "~/stores/achievements";

/**
 * Syncs Sanity achievements into the achievement store for toast display.
 * When achievements are loaded from Sanity, the store uses them for addAchievement toast title/description.
 */
export function AchievementLookupProvider({ children }: { children: ReactNode }) {
  const { data: sanityAchievements } = useAchievements();
  const setAchievementsLookup = useAchievementStore((store) => store.setAchievementsLookup);

  useEffect(() => {
    if (sanityAchievements && Array.isArray(sanityAchievements)) {
      const sanityById = new Map(sanityAchievements.map((achievement) => [achievement.id, achievement]));
      setAchievementsLookup(
        ACHIEVEMENTS.map((fallback) => {
          const sanityAchievement = sanityById.get(fallback.id);
          return {
            id: fallback.id,
            title: sanityAchievement?.title ?? fallback.title,
            description: sanityAchievement?.description ?? fallback.description,
            icon: sanityAchievement?.icon ?? fallback.icon,
          };
        })),
      );
    } else {
      setAchievementsLookup(null);
    }
  }, [sanityAchievements, setAchievementsLookup]);

  return <>{children}</>;
}
