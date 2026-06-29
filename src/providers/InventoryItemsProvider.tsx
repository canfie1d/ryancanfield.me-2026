import { useEffect } from "react";
import { useInventoryItems } from "~/hooks/useSanityContent";
import { setInventoryItemsLookup } from "~/lib/inventoryItemsOverride";
import { INVENTORY_DISPLAY_ORDER, type InventoryItemId } from "~/data/inventory";

const SANITY_INVENTORY_IDS = new Set<InventoryItemId>(INVENTORY_DISPLAY_ORDER);

/** Syncs Sanity inventory items to the module-level override used by the inventory store. */
export function InventoryItemsProvider({ children }: { children: React.ReactNode }) {
  const { data: sanityItems } = useInventoryItems();

  useEffect(() => {
    if (sanityItems?.length) {
      const lookup = {} as Record<
        InventoryItemId,
        {
          name: string;
          description: string;
          icon: string;
          useContent: string;
          addOnFor?: InventoryItemId;
        }
      >;
      for (const item of sanityItems) {
        if (item?.id && SANITY_INVENTORY_IDS.has(item.id as InventoryItemId)) {
          lookup[item.id as InventoryItemId] = {
            name: item.name ?? "",
            description: item.description ?? "",
            icon: item.icon ?? "",
            useContent: item.useContent ?? "",
            ...(item.addOnFor && {
              addOnFor: item.addOnFor as InventoryItemId,
            }),
          };
        }
      }
      if (Object.keys(lookup).length > 0) {
        setInventoryItemsLookup(lookup);
        return;
      }
    }
    setInventoryItemsLookup(null);
  }, [sanityItems]);

  return <>{children}</>;
}
