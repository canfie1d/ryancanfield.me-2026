import type { PlacedItems } from "~/stores/page-sockets";
import { useAchievementStore } from "~/stores/achievements";
import { useInventoryStore } from "~/stores/inventory";

/**
 * Runs side-effects that depend on which socket items are placed.
 * Game mode routing is now URL-based — see beforeLoad guards in each route file
 * and the reactive effect in _app.tsx. This function only handles achievement
 * and inventory rewards that trigger when all four items are placed.
 */
export function syncGameModeFromPlacedItems(placedItems: PlacedItems) {
  const allItemsPlaced =
    !!placedItems.about &&
    !!placedItems.work &&
    !!placedItems.writing &&
    !!placedItems.contact;

  if (allItemsPlaced) {
    if (!useAchievementStore.getState().hasAchievement("wield")) {
      useAchievementStore.getState().addAchievement("wield");
    }
    if (!useInventoryStore.getState().hasItem("sword")) {
      useInventoryStore.getState().addItem("sword");
    }
  }
}
