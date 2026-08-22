import { themeConfig } from "~/data/themeConfig";
import { cancelScheduledUserStateSync, flushUserStateSync } from "~/lib/userStateSyncScheduler";
import { useAchievementStore } from "~/stores/achievements";
import { useContentDiscoveryStore } from "~/stores/content-discovery";
import { useCursorStore } from "~/stores/cursor";
import { createDefaultVineCut, useGameStore } from "~/stores/game";
import { useInventoryStore } from "~/stores/inventory";
import { useLockedItemsStore } from "~/stores/locked-items";
import { useNotificationStore } from "~/stores/notification";
import { usePageSocketStore } from "~/stores/page-sockets";
import { useThemeStore } from "~/stores/theme";
import { useUserStore } from "~/stores/user";

export async function resetGameProgress(): Promise<void> {
  cancelScheduledUserStateSync();

  usePageSocketStore.setState({ placedItems: {} });
  useInventoryStore.setState({
    items: [],
    codeObtainedWithoutCodeParam: false,
  });
  useGameStore.setState({
    vineCut: createDefaultVineCut(),
    hadVinesCutBeforeSwitch: false,
    showVineReturnModal: false,
  });
  useContentDiscoveryStore.setState({
    viewedCaseStudyIds: [],
    viewedArticleIds: [],
  });
  useCursorStore.setState({ codeSnippetCursorActive: false });
  useLockedItemsStore.setState({
    locked: [],
    journeySatchelSeen: false,
  });
  useUserStore.setState({
    signetMessage: "",
    journeyAbandoned: true,
  });
  useThemeStore.setState({
    name: themeConfig[0].name,
    backgroundColors: themeConfig[0].backgroundColors,
    textColors: themeConfig[0].textColors,
    lockedColors: [],
  });
  useNotificationStore.getState().clearNotifications();

  await useAchievementStore.getState().resetAchievements();
  await flushUserStateSync();
}
