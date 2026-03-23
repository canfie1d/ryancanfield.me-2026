import { describe, it, expect, beforeEach, vi } from "vitest";
import { useInventoryStore } from "~/stores/inventory";
import { usePageSocketStore } from "~/stores/page-sockets";
import { useAchievementStore } from "~/stores/achievements";
import { useNotificationStore } from "~/stores/notification";
import { useLockedItemsStore } from "~/stores/locked-items";
import { useCursorStore } from "~/stores/cursor";
import {
  INVENTORY_DISPLAY_ORDER,
  PAGE_ITEM_FOR_SOCKET,
  type InventoryItemId,
} from "~/data/inventory";

/** Reset all game-related stores before each test */
function resetAllStores() {
  useInventoryStore.getState().resetInventory();
  useLockedItemsStore.setState({
    locked: [],
    journeySatchelSeen: false,
  });
  useCursorStore.setState({ codeSnippetCursorActive: false });
  usePageSocketStore.setState({ placedItems: {} });
  useAchievementStore.setState({
    achievements: [],
    loadingAchievements: false,
  });
  useNotificationStore.setState({ notifications: [] });
}

describe("Inventory acquisition", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
    resetAllStores();
  });

  it("can acquire all inventory items via store methods", () => {
    const { addItem, hasItem } = useInventoryStore.getState();

    // Core items: note, key, code
    addItem("note");
    addItem("key");
    addItem("code");
    addItem("wayfarers-compass");

    // Page items (scroll, shovel, quill, signet)
    addItem("scroll");
    addItem("shovel");
    addItem("quill");
    addItem("signet");

    // Sword (earned by placing all page items), sword-gem, and tarnished-key-2
    addItem("sword");
    addItem("sword-gem");
    addItem("tarnished-key-2");

    const { items } = useInventoryStore.getState();
    const expectedIds = [...INVENTORY_DISPLAY_ORDER];

    expect(items).toHaveLength(expectedIds.length);
    for (const id of expectedIds as InventoryItemId[]) {
      expect(hasItem(id)).toBe(true);
    }
  });

  it("addItem does not duplicate items", () => {
    const { addItem, hasItem } = useInventoryStore.getState();

    addItem("note");
    addItem("note");
    addItem("note");

    expect(hasItem("note")).toBe(true);
    expect(useInventoryStore.getState().items).toHaveLength(1);
  });

  it("placing all four page items grants sword and wield achievement", async () => {
    const { addItem } = useInventoryStore.getState();
    const { placeItem } = usePageSocketStore.getState();

    // Add all page items to inventory first
    for (const page of Object.keys(PAGE_ITEM_FOR_SOCKET) as Array<keyof typeof PAGE_ITEM_FOR_SOCKET>) {
      const itemId = PAGE_ITEM_FOR_SOCKET[page];
      addItem(itemId);
    }

    // Place each item in its socket (syncGameModeFromPlacedItems calls addAchievement which is async)
    placeItem("about");
    placeItem("work");
    placeItem("writing");
    placeItem("contact");

    // Allow async addAchievement to complete
    await new Promise((r) => setTimeout(r, 0));

    expect(useInventoryStore.getState().hasItem("sword")).toBe(true);
    expect(useAchievementStore.getState().hasAchievement("wield")).toBe(true);
  });

  it("getItem returns correct item data for each inventory item", () => {
    const { addItem, getItem } = useInventoryStore.getState();

    for (const id of INVENTORY_DISPLAY_ORDER as InventoryItemId[]) {
      addItem(id);
      const item = getItem(id);
      expect(item).not.toBeNull();
      expect(item?.id).toBe(id);
      expect(item?.name).toBeDefined();
      expect(item?.description).toBeDefined();
      expect(item?.icon).toBeDefined();
    }
  });

  it("removeItem removes item from inventory", () => {
    const { addItem, removeItem, hasItem } = useInventoryStore.getState();

    addItem("note");
    expect(hasItem("note")).toBe(true);

    removeItem("note");
    expect(hasItem("note")).toBe(false);
  });

  it("resetInventory clears all items", () => {
    const { addItem, resetInventory } = useInventoryStore.getState();

    addItem("note");
    addItem("key");
    expect(useInventoryStore.getState().items.length).toBeGreaterThan(0);

    resetInventory();
    expect(useInventoryStore.getState().items).toHaveLength(0);
  });
});
