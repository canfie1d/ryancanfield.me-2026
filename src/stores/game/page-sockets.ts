import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getSSRSafeStorage } from "~/lib/ssrStorage";
import {
  type PageItemId,
  type SocketPage,
  PAGE_ITEM_FOR_SOCKET,
  SOCKET_PAGES,
} from "~/data/inventory";
import { useInventoryStore } from "./inventory";
import { syncGameModeFromPlacedItems } from "~/lib/sync-game-mode";

export type PlacedItems = Partial<Record<SocketPage, PageItemId>>;

type PageSocketState = {
  placedItems: PlacedItems;
  placeItem: (page: SocketPage) => void;
  removeItem: (page: SocketPage) => void;
  isItemPlaced: (page: SocketPage) => boolean;
  resetPageSockets: () => void;
  /** Dev panel — sets map directly (may desync inventory); syncs game mode + server */
  setPlacedItemsDev: (placedItems: PlacedItems) => void;
};

export const usePageSocketStore = create<PageSocketState>()(
  persist(
    (set, get) => ({
      placedItems: {},
      placeItem: (page: SocketPage) => {
        const itemId = PAGE_ITEM_FOR_SOCKET[page];
        const { hasItem, removeItem } = useInventoryStore.getState();
        if (!hasItem(itemId)) return;
        removeItem(itemId);
        const updated = { ...get().placedItems, [page]: itemId };
        set({ placedItems: updated });
        syncGameModeFromPlacedItems(updated);
        import("~/lib/syncUserState").then((m) => m.syncUserStateToServer().catch(() => { }));
      },
      removeItem: (page: SocketPage) => {
        const placed = get().placedItems[page];
        if (!placed) return;
        useInventoryStore.getState().addItem(placed);
        const updated = { ...get().placedItems };
        delete updated[page];
        set({ placedItems: updated });
        syncGameModeFromPlacedItems(updated);
        import("~/lib/syncUserState").then((m) => m.syncUserStateToServer().catch(() => { }));
      },
      isItemPlaced: (page: SocketPage) => !!get().placedItems[page],
      resetPageSockets: () => {
        const { placedItems } = get();
        const { addItem } = useInventoryStore.getState();
        for (const page of SOCKET_PAGES) {
          const item = placedItems[page as SocketPage];
          if (item) addItem(item);
        }
        set({ placedItems: {} });
        syncGameModeFromPlacedItems({});
        import("~/lib/syncUserState").then((m) => m.syncUserStateToServer().catch(() => { }));
      },

      setPlacedItemsDev: (placedItems: PlacedItems) => {
        set({ placedItems });
        syncGameModeFromPlacedItems(placedItems);
        import("~/lib/syncUserState").then((m) => m.syncUserStateToServer().catch(() => { }));
      },
    }),
    {
      name: "page-sockets-storage",
      storage: createJSONStorage(getSSRSafeStorage),
      onRehydrateStorage: () => (state) => {
        if (state?.placedItems) {
          syncGameModeFromPlacedItems(state.placedItems);
        }
      },
    }
  )
);
