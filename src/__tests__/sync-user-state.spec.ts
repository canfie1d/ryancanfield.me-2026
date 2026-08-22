import { beforeEach, describe, expect, it, vi } from "vitest";
import { themeConfig } from "~/data/themeConfig";
import { resetGameProgress } from "~/lib/resetGameProgress";
import { loadUserState } from "~/lib/syncUserState";
import { cancelScheduledUserStateSync } from "~/lib/userStateSyncScheduler";
import { useAchievementStore } from "~/stores/achievements";
import { useContentDiscoveryStore } from "~/stores/content-discovery";
import { useCursorStore } from "~/stores/cursor";
import { createDefaultVineCut, useGameStore } from "~/stores/game";
import { useInventoryStore } from "~/stores/inventory";
import { useLockedItemsStore } from "~/stores/locked-items";
import { usePageSocketStore } from "~/stores/page-sockets";
import { useThemeStore } from "~/stores/theme";
import { useUserStore } from "~/stores/user";
import type { UserStateBlob } from "~/types/userState";

const REMOTE_STATE: UserStateBlob = {
  inventory: {
    items: ["note", "scroll"],
    codeObtainedWithoutCodeParam: true,
  },
  gameProgress: {
    vineCut: {
      ...createDefaultVineCut(),
      about: true,
    },
    hadVinesCutBeforeSwitch: true,
  },
  placedItems: { about: "scroll" },
  signetMessage: "Remote signet",
  journeyAbandoned: false,
  contentDiscovery: {
    viewedCaseStudyIds: ["case-study"],
    viewedArticleIds: ["article"],
  },
};

function resetStores() {
  cancelScheduledUserStateSync();
  useInventoryStore.setState({
    items: [],
    codeObtainedWithoutCodeParam: false,
  });
  useGameStore.setState({
    vineCut: createDefaultVineCut(),
    hadVinesCutBeforeSwitch: false,
    showVineReturnModal: false,
  });
  usePageSocketStore.setState({ placedItems: {} });
  useUserStore.setState({
    username: "test-user",
    signetMessage: "",
    journeyAbandoned: false,
  });
  useContentDiscoveryStore.setState({
    viewedCaseStudyIds: [],
    viewedArticleIds: [],
  });
  useAchievementStore.setState({
    achievements: [],
    loadingAchievements: false,
  });
}

describe("user-state synchronization", () => {
  beforeEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    resetStores();
  });

  it("restores remote progress into an empty browser without duplicating placed items", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => REMOTE_STATE,
    });
    vi.stubGlobal("fetch", fetchMock);

    await loadUserState();

    expect(fetchMock).toHaveBeenCalledWith("/api/get-user-state?user=test-user");
    expect(useInventoryStore.getState().items).toEqual(["note"]);
    expect(usePageSocketStore.getState().placedItems).toEqual({ about: "scroll" });
    expect(useGameStore.getState().vineCut.about).toBe(true);
    expect(useUserStore.getState().signetMessage).toBe("Remote signet");
    expect(useContentDiscoveryStore.getState().viewedArticleIds).toEqual(["article"]);
  });

  it("keeps local progress instead of replacing it with a remote snapshot", async () => {
    useInventoryStore.setState({ items: ["key"] });
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await loadUserState();

    expect(fetchMock).not.toHaveBeenCalled();
    expect(useInventoryStore.getState().items).toEqual(["key"]);
  });

  it("coalesces rapid mutations into one final-state write", async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);

    useInventoryStore.getState().addItem("note");
    useInventoryStore.getState().addItem("key");
    useInventoryStore.getState().setCodeObtainedWithoutCodeParam(true);
    await vi.advanceTimersByTimeAsync(100);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const request = fetchMock.mock.calls[0][1] as RequestInit;
    const body = JSON.parse(String(request.body)) as { inventory: UserStateBlob["inventory"] };
    expect(body.inventory).toEqual({
      items: ["note", "key"],
      codeObtainedWithoutCodeParam: true,
    });
  });

  it("resets gameplay and persists one coherent empty snapshot", async () => {
    useInventoryStore.setState({ items: ["note", "key"] });
    usePageSocketStore.setState({ placedItems: { about: "scroll" } });
    useContentDiscoveryStore.setState({ viewedArticleIds: ["article"] });
    useCursorStore.setState({ codeSnippetCursorActive: true });
    useLockedItemsStore.setState({ locked: ["scroll"], journeySatchelSeen: true });
    useAchievementStore.setState({
      achievements: [
        {
          id: "first_timer",
          title: "First Timer",
          description: "Visit",
          collectedDate: new Date().toISOString(),
          icon: "clock",
        },
      ],
    });
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);

    await resetGameProgress();

    expect(useInventoryStore.getState().items).toEqual([]);
    expect(usePageSocketStore.getState().placedItems).toEqual({});
    expect(useContentDiscoveryStore.getState().viewedArticleIds).toEqual([]);
    expect(useCursorStore.getState().codeSnippetCursorActive).toBe(false);
    expect(useLockedItemsStore.getState().locked).toEqual([]);
    expect(useAchievementStore.getState().achievements).toEqual([]);
    expect(useUserStore.getState().journeyAbandoned).toBe(true);
    expect(useThemeStore.getState().name).toBe(themeConfig[0].name);

    const saveCall = fetchMock.mock.calls.find(([url]) => url === "/api/save-user-state");
    expect(saveCall).toBeDefined();
    const request = saveCall?.[1] as RequestInit;
    const body = JSON.parse(String(request.body)) as UserStateBlob;
    expect(body.inventory.items).toEqual([]);
    expect(body.placedItems).toEqual({});
    expect(body.journeyAbandoned).toBe(true);
  });
});
