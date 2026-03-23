import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getSSRSafeStorage } from "~/lib/ssrStorage";
import {
  type InventoryItemId,
  INVENTORY_ITEMS,
  type InventoryItem,
} from "~/data/inventory";
import { getInventoryItemsLookup } from "~/lib/inventoryItemsOverride";

type InventoryState = {
  items: InventoryItemId[];
  codeObtainedWithoutCodeParam: boolean;
  addItem: (id: InventoryItemId) => void;
  removeItem: (id: InventoryItemId) => void;
  setCodeObtainedWithoutCodeParam: (value: boolean) => void;
  hasItem: (id: InventoryItemId) => boolean;
  getItem: (id: InventoryItemId) => InventoryItem | null;
  resetInventory: () => void;
  setItemsDev: (items: InventoryItemId[]) => void;
};

export const useInventoryStore = create<InventoryState>()(
  persist(
    (set, get) => ({
      items: [],
      codeObtainedWithoutCodeParam: false,

      addItem: (id: InventoryItemId) => {
        if (get().hasItem(id)) return;
        set((state) => ({ items: [...state.items, id] }));
        import("~/lib/syncUserState").then((m) => m.syncUserStateToServer().catch(() => { }));
      },

      removeItem: (id: InventoryItemId) => {
        set((state) => ({
          items: state.items.filter((i) => i !== id),
        }));
        import("~/lib/syncUserState").then((m) => m.syncUserStateToServer().catch(() => { }));
      },

      setCodeObtainedWithoutCodeParam: (value: boolean) => {
        set({ codeObtainedWithoutCodeParam: value });
        import("~/lib/syncUserState").then((m) => m.syncUserStateToServer().catch(() => { }));
      },

      hasItem: (id: InventoryItemId) => {
        return get().items.includes(id);
      },

      getItem: (id: InventoryItemId) => {
        const lookup = getInventoryItemsLookup() ?? INVENTORY_ITEMS;
        const def = lookup[id] ?? INVENTORY_ITEMS[id];
        if (!def) return null;
        return { id, ...def };
      },

      resetInventory: () => {
        set({ items: [], codeObtainedWithoutCodeParam: false });
        import("~/lib/syncUserState").then((m) => m.syncUserStateToServer().catch(() => { }));
      },

      setItemsDev: (items: InventoryItemId[]) => {
        const seen = new Set<InventoryItemId>();
        const deduped: InventoryItemId[] = [];
        for (const id of items) {
          if (seen.has(id)) continue;
          seen.add(id);
          deduped.push(id);
        }
        set({ items: deduped });
        import("~/lib/syncUserState").then((m) => m.syncUserStateToServer().catch(() => { }));
      },
    }),
    {
      name: "inventory-storage",
      storage: createJSONStorage(getSSRSafeStorage),
      partialize: (state) => ({
        items: state.items,
        codeObtainedWithoutCodeParam: state.codeObtainedWithoutCodeParam,
      }),
    }
  )
);
