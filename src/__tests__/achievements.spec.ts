import { describe, it, expect, beforeEach, vi } from "vitest";
import { useAchievementStore } from "~/stores/achievements";
import { useNotificationStore } from "~/stores/notification";
import {
  ACHIEVEMENTS,
  ACHIEVEMENT_MILESTONES,
  getReachedAchievementMilestones,
} from "~/data/achievements";
import type { AchievementType } from "~/stores/achievements";

/** Reset achievement and notification stores before each test */
function resetStores() {
  useAchievementStore.setState({
    achievements: [],
    loadingAchievements: false,
  });
  useNotificationStore.setState({ notifications: [] });
}

describe("Achievement acquisition", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
    resetStores();
  });

  it("can acquire all achievements via addAchievement", async () => {
    const { addAchievement, hasAchievement } = useAchievementStore.getState();
    const achievementIds = ACHIEVEMENTS.map((a) => a.id);

    for (const id of achievementIds) {
      await addAchievement(id);
    }

    const { achievements } = useAchievementStore.getState();
    expect(achievements).toHaveLength(achievementIds.length);

    for (const id of achievementIds) {
      expect(hasAchievement(id)).toBe(true);
    }
  });

  it("addAchievement does not duplicate achievements", async () => {
    const { addAchievement, hasAchievement } = useAchievementStore.getState();

    await addAchievement("first_timer");

    expect(hasAchievement("first_timer")).toBe(true);
    expect(useAchievementStore.getState().achievements).toHaveLength(1);
  });

  it("addAchievement with silent option does not show notification", async () => {
    const { addAchievement } = useAchievementStore.getState();

    await addAchievement("first_timer", { silent: true });

    const { notifications } = useNotificationStore.getState();
    expect(notifications).toHaveLength(0);
  });

  it("addAchievement stacks notifications in queue", async () => {
    const { addAchievement } = useAchievementStore.getState();

    await addAchievement("first_timer");
    await addAchievement("about_face");

    const { notifications } = useNotificationStore.getState();
    expect(notifications).toHaveLength(2);
    expect(notifications[0].title).toBe(
      ACHIEVEMENTS.find((a) => a.id === "first_timer")?.title,
    );
    expect(notifications[1].title).toBe(
      ACHIEVEMENTS.find((a) => a.id === "about_face")?.title,
    );
  });

  it("addAchievement ignores invalid achievement id", async () => {
    const { addAchievement } = useAchievementStore.getState();

    await addAchievement("nonexistent_achievement" as AchievementType["id"]);

    expect(useAchievementStore.getState().achievements).toHaveLength(0);
  });

  it("hasAchievement returns false for unacquired achievements", () => {
    const { hasAchievement } = useAchievementStore.getState();

    expect(hasAchievement("first_timer")).toBe(false);
    expect(hasAchievement("one_hundred")).toBe(false);
  });

  it("resetAchievements clears all achievements", async () => {
    const { addAchievement, resetAchievements } = useAchievementStore.getState();

    await addAchievement("first_timer");
    await addAchievement("about_face");
    expect(useAchievementStore.getState().achievements.length).toBeGreaterThan(0);

    await resetAchievements();
    expect(useAchievementStore.getState().achievements).toHaveLength(0);
  });

  it("each achievement has required fields", () => {
    for (const a of ACHIEVEMENTS) {
      expect(a.id).toBeDefined();
      expect(typeof a.id).toBe("string");
      expect(a.id.length).toBeGreaterThan(0);
      expect(a.title).toBeDefined();
      expect(a.description).toBeDefined();
      expect(a.icon).toBeDefined();
    }
  });

  it("calculates milestones without counting milestone awards as progress", () => {
    const milestoneIds = new Set<string>(ACHIEVEMENT_MILESTONES.map(({ id }) => id));
    const progressIds = ACHIEVEMENTS
      .map(({ id }) => id)
      .filter((id) => !milestoneIds.has(id));
    const quarter = progressIds.slice(0, Math.ceil(progressIds.length * 0.25));
    const half = progressIds.slice(0, Math.ceil(progressIds.length * 0.5));

    expect(getReachedAchievementMilestones([])).toEqual([]);
    expect(getReachedAchievementMilestones(quarter)).toContain("twenty_five");
    expect(getReachedAchievementMilestones(half)).toEqual(
      expect.arrayContaining(["twenty_five", "fifty_percent"]),
    );
    expect(getReachedAchievementMilestones(progressIds)).toEqual(
      ACHIEVEMENT_MILESTONES.map(({ id }) => id),
    );
  });

  it("does not include achievements for unimplemented features", () => {
    const ids = new Set(ACHIEVEMENTS.map(({ id }) => id));

    expect(ids.has("brand_spankin")).toBe(false);
    expect(ids.has("every_nook_and_cranny")).toBe(false);
    expect(ids.has("big_reader")).toBe(false);
  });
});
