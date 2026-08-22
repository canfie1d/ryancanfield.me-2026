import { describe, it, expect, beforeEach, vi } from "vitest";
import { useInventoryStore } from "~/stores/inventory";
import { usePageSocketStore } from "~/stores/page-sockets";
import { useAchievementStore } from "~/stores/achievements";
import { useCursorStore } from "~/stores/cursor";
import { useLockedItemsStore } from "~/stores/locked-items";
import {
  SOCKET_PAGES,
  PAGE_ITEM_FOR_SOCKET,
  INVENTORY_ITEMS,
  type SocketPage,
} from "~/data/inventory";

/** Reset all game-related stores before each test */
function resetAllStores() {
  useInventoryStore.getState().resetInventory();
  useCursorStore.setState({ codeSnippetCursorActive: false });
  useLockedItemsStore.setState({ locked: [], journeySatchelSeen: false });
  usePageSocketStore.setState({ placedItems: {} });
  useAchievementStore.setState({
    achievements: [],
    loadingAchievements: false,
  });
}

describe("Page sockets (Map modal toggles)", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
    resetAllStores();
  });

  const SOCKET_LABELS: Record<SocketPage, string> = {
    about: "About",
    work: "Work",
    writing: "Writing",
    contact: "Contact",
  };

  describe("toggle states for each socket", () => {
    for (const page of SOCKET_PAGES) {
      const itemId = PAGE_ITEM_FOR_SOCKET[page];
      const itemName = INVENTORY_ITEMS[itemId]?.name ?? page;

      describe(`${SOCKET_LABELS[page]} (${itemName})`, () => {
        it("shows off state when item is in inventory but not placed", () => {
          const { addItem } = useInventoryStore.getState();
          const { isItemPlaced } = usePageSocketStore.getState();

          addItem(itemId);

          expect(isItemPlaced(page)).toBe(false);
          expect(useInventoryStore.getState().hasItem(itemId)).toBe(true);
        });

        it("shows on state when item is placed in socket", () => {
          const { addItem } = useInventoryStore.getState();
          const { placeItem, isItemPlaced } = usePageSocketStore.getState();

          addItem(itemId);
          placeItem(page);

          expect(isItemPlaced(page)).toBe(true);
          expect(useInventoryStore.getState().hasItem(itemId)).toBe(false);
        });

        it("placeItem moves item from inventory to socket", () => {
          const { addItem, hasItem } = useInventoryStore.getState();
          const { placeItem, isItemPlaced } = usePageSocketStore.getState();

          addItem(itemId);
          expect(hasItem(itemId)).toBe(true);
          expect(isItemPlaced(page)).toBe(false);

          placeItem(page);

          expect(hasItem(itemId)).toBe(false);
          expect(isItemPlaced(page)).toBe(true);
          expect(usePageSocketStore.getState().placedItems[page]).toBe(itemId);
        });

        it("removeItem returns item from socket to inventory", () => {
          const { addItem } = useInventoryStore.getState();
          const { placeItem, removeItem, isItemPlaced } = usePageSocketStore.getState();

          addItem(itemId);
          placeItem(page);
          expect(isItemPlaced(page)).toBe(true);

          removeItem(page);

          expect(isItemPlaced(page)).toBe(false);
          expect(useInventoryStore.getState().hasItem(itemId)).toBe(true);
          expect(usePageSocketStore.getState().placedItems[page]).toBeUndefined();
        });

        it("placeItem is no-op when item not in inventory", () => {
          const { addItem, removeItem, hasItem } = useInventoryStore.getState();
          const { placeItem, isItemPlaced } = usePageSocketStore.getState();

          addItem(itemId);
          removeItem(itemId);
          expect(hasItem(itemId)).toBe(false);

          placeItem(page);

          expect(isItemPlaced(page)).toBe(false);
        });

        it("removeItem is no-op when socket is empty", () => {
          const { removeItem, isItemPlaced } = usePageSocketStore.getState();

          removeItem(page);

          expect(isItemPlaced(page)).toBe(false);
          expect(useInventoryStore.getState().hasItem(itemId)).toBe(false);
        });

        it("socket shows placed after placeItem", () => {
          const { addItem } = useInventoryStore.getState();
          const { placeItem, isItemPlaced } = usePageSocketStore.getState();

          addItem(itemId);
          placeItem(page);

          expect(isItemPlaced(page)).toBe(true);
        });

        it("socket shows empty after removeItem", () => {
          const { addItem } = useInventoryStore.getState();
          const { placeItem, removeItem, isItemPlaced } = usePageSocketStore.getState();

          addItem(itemId);
          placeItem(page);
          removeItem(page);

          expect(isItemPlaced(page)).toBe(false);
        });
      });
    }
  });

  describe("resetPageSockets", () => {
    it("returns all placed items to inventory", () => {
      const { addItem } = useInventoryStore.getState();
      const { placeItem, resetPageSockets } = usePageSocketStore.getState();

      for (const page of SOCKET_PAGES) {
        addItem(PAGE_ITEM_FOR_SOCKET[page]);
      }
      placeItem("about");
      placeItem("work");
      placeItem("writing");
      placeItem("contact");

      resetPageSockets();

      expect(usePageSocketStore.getState().placedItems).toEqual({});
      for (const page of SOCKET_PAGES) {
        expect(useInventoryStore.getState().hasItem(PAGE_ITEM_FOR_SOCKET[page])).toBe(true);
      }
    });

    it("clears all placed items via resetPageSockets", () => {
      const { addItem } = useInventoryStore.getState();
      const { placeItem, resetPageSockets } = usePageSocketStore.getState();

      for (const page of SOCKET_PAGES) {
        addItem(PAGE_ITEM_FOR_SOCKET[page]);
      }
      placeItem("about");
      placeItem("work");
      placeItem("writing");
      placeItem("contact");

      resetPageSockets();

      expect(usePageSocketStore.getState().placedItems).toEqual({});
    });
  });

  describe("all four sockets together", () => {
    it("keeps the earned sword and wield achievement after a socket is emptied", async () => {
      const { addItem } = useInventoryStore.getState();
      const { placeItem, removeItem } = usePageSocketStore.getState();

      for (const page of SOCKET_PAGES) {
        addItem(PAGE_ITEM_FOR_SOCKET[page]);
        placeItem(page);
      }
      await vi.waitFor(() => {
        expect(useAchievementStore.getState().hasAchievement("wield")).toBe(true);
      });
      expect(useInventoryStore.getState().hasItem("sword")).toBe(true);

      removeItem("about");

      expect(useAchievementStore.getState().hasAchievement("wield")).toBe(true);
      expect(useInventoryStore.getState().hasItem("sword")).toBe(true);
    });

    it("can place and remove each socket independently", () => {
      const { addItem } = useInventoryStore.getState();
      const { placeItem, removeItem, isItemPlaced } = usePageSocketStore.getState();

      for (const page of SOCKET_PAGES) {
        addItem(PAGE_ITEM_FOR_SOCKET[page]);
      }

      placeItem("about");
      placeItem("contact");

      expect(isItemPlaced("about")).toBe(true);
      expect(isItemPlaced("work")).toBe(false);
      expect(isItemPlaced("writing")).toBe(false);
      expect(isItemPlaced("contact")).toBe(true);

      removeItem("about");
      placeItem("work");

      expect(isItemPlaced("about")).toBe(false);
      expect(isItemPlaced("work")).toBe(true);
      expect(isItemPlaced("writing")).toBe(false);
      expect(isItemPlaced("contact")).toBe(true);
    });
  });
});
