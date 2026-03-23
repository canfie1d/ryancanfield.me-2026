import Icon from "~/components/Icon";
import { useInventoryStore } from "~/stores/inventory";
import { useLockedItemsStore } from "~/stores/locked-items";
import {
  type InventoryItemId,
  type PageItemId,
  INVENTORY_ITEMS,
  INVENTORY_DISPLAY_ORDER,
  SOCKET_FOR_PAGE_ITEM,
} from "~/data/inventory";
import { useUiStrings } from "~/hooks/useSanityContent";
import { useGetColorsFromTheme } from "~/helpers/getColorsFromTheme";
import styles from "./JourneySatchel.module.scss";

const ItemIcon = ({
  icon,
  itemId,
  locked,
}: {
  icon: string;
  itemId: InventoryItemId;
  locked: boolean;
}) => {
  const page =
    itemId in SOCKET_FOR_PAGE_ITEM ? SOCKET_FOR_PAGE_ITEM[itemId as PageItemId] : "about";
  const { backgroundColor } = useGetColorsFromTheme(page);
  const color = itemId in SOCKET_FOR_PAGE_ITEM ? backgroundColor : undefined;
  const isSocketItem = itemId in SOCKET_FOR_PAGE_ITEM && !locked;
  return isSocketItem ?
      <span className={styles.socketItemBg}>
        <Icon
          name={icon}
          size="small"
          color={color}
        />
      </span>
    : <Icon
        name={locked ? "lock2" : icon}
        size="small"
        color={color}
      />;
};

/** Satchel view on journey page when user has valid code. Shows locked page item + items. */
const JourneySatchel = () => {
  const { items, getItem } = useInventoryStore();
  const { locked } = useLockedItemsStore();
  const { data: ui } = useUiStrings();

  // Combine: locked items (shown as locked) + regular items. Locked items appear in display order.
  const displayItems = (() => {
    const seen = new Set<InventoryItemId>();
    const result: { id: InventoryItemId; locked: boolean }[] = [];

    for (const id of INVENTORY_DISPLAY_ORDER) {
      if (items.includes(id)) {
        result.push({ id, locked: false });
        seen.add(id);
      }
    }

    // Add any locked page items not in display order
    for (const id of locked) {
      if (!seen.has(id)) {
        result.push({ id, locked: true });
      }
    }

    return result;
  })();

  const totalCount = displayItems.length;

  return (
    <div className={styles.satchel}>
      <div className={styles.header}>
        <span
          className={styles.headerIcon}
          aria-hidden
        >
          <Icon
            name="icons/tied-pouch.png"
            size="medium"
          />
        </span>
        <div className={styles.headerText}>
          <h2 className={styles.headerTitle}>{ui?.inventoryTitle ?? "Satchel"}</h2>
          <h3 className={styles.headerSubtitle}>
            {totalCount === 0 ? "0 items" : `${totalCount} item${totalCount === 1 ? "" : "s"}`}
          </h3>
        </div>
      </div>

      {displayItems.length === 0 ?
        <div className={styles.emptyState}>
          <span
            className={styles.emptyIcon}
            aria-hidden
          >
            <Icon
              name="icons/tied-pouch.png"
              size="medium"
            />
          </span>
          <h3 className={styles.emptyTitle}>{ui?.inventoryEmptyTitle ?? ""}</h3>
          <p className={styles.emptyMessage}>{ui?.inventoryEmptyMessage ?? ""}</p>
        </div>
      : <ul className={styles.itemList}>
          {displayItems.map(({ id, locked: isItemLocked }) => {
            const invItem = getItem(id);
            const def = INVENTORY_ITEMS[id as keyof typeof INVENTORY_ITEMS];
            if (!def) return null;
            const item = invItem ?? { id, ...def };
            return (
              <li
                key={id}
                className={`${styles.itemRow} ${isItemLocked ? styles.itemRowLocked : ""}`}
              >
                <span className={styles.itemIcon}>
                  <ItemIcon
                    icon={item.icon}
                    itemId={id}
                    locked={isItemLocked}
                  />
                </span>
                <div className={styles.itemInfo}>
                  <span className={styles.itemName}>{item.name}</span>
                  <span className={styles.itemDesc}>
                    {isItemLocked ? "Locked. Use the key to unlock." : item.description}
                  </span>
                </div>
                {isItemLocked && (
                  <span className={styles.lockedBadge}>
                    <Icon
                      name="lock2"
                      size="x-small"
                    />
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      }
    </div>
  );
};

export default JourneySatchel;
