import { useState } from "react";
import { createPortal } from "react-dom";
import { useLocation, useNavigate } from "@tanstack/react-router";
import Modal from "~/components/Modal";
import Button from "~/components/Button";
import Icon from "~/components/Icon";
import Toggle from "~/components/Toggle";
import { useInventoryStore } from "~/stores/inventory";
import { usePageSocketStore } from "~/stores/page-sockets";
import { useAchievementStore } from "~/stores/achievements";
import { useContentDiscoveryStore } from "~/stores/content-discovery";
import { useUserStore } from "~/stores/user";
import { useUiStrings } from "~/hooks/useSanityContent";
import {
  type InventoryItemId,
  type PageItemId,
  INVENTORY_DISPLAY_ORDER,
  SOCKET_FOR_PAGE_ITEM,
  SOCKET_PAGES,
  PAGE_ITEM_FOR_SOCKET,
  CODE_SNIPPET_USE_CONTENT_WITHOUT_CODE_PARAM,
  SCROLL_PARCHMENT_COLOR,
} from "~/data/inventory";
import { useGetColorsFromTheme } from "~/helpers/getColorsFromTheme";
import { useThemeStore } from "~/stores/ui/theme";
import { themeConfig } from "~/data/themeConfig";
import styles from "./InventoryModal.module.scss";

const ItemIcon = ({ icon, itemId }: { icon: string; itemId: InventoryItemId }) => {
  const page =
    itemId in SOCKET_FOR_PAGE_ITEM ? SOCKET_FOR_PAGE_ITEM[itemId as PageItemId] : "about";
  const { backgroundColor } = useGetColorsFromTheme(page);
  const color =
    itemId === "sword-gem" ? "var(--gem-green)"
    : itemId === "scroll" ? SCROLL_PARCHMENT_COLOR
    : itemId in SOCKET_FOR_PAGE_ITEM ? backgroundColor
    : undefined;
  const isSocketItem = itemId in SOCKET_FOR_PAGE_ITEM;
  return isSocketItem ?
      <span className={styles.socketItemBg}>
        <Icon
          name={icon}
          size="small"
          color={color}
        />
      </span>
    : <Icon
        name={icon}
        size="small"
        color={color}
      />;
};

const InventoryModal = ({
  open,
  handleCloseClick,
}: {
  open: boolean;
  handleCloseClick: () => void;
}) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const setTheme = useThemeStore((s) => s.setTheme);
  const { items, getItem, resetInventory } = useInventoryStore();
  const codeObtainedWithoutCodeParam = useInventoryStore((s) => s.codeObtainedWithoutCodeParam);
  const placedItems = usePageSocketStore((s) => s.placedItems);
  const resetPageSockets = usePageSocketStore((s) => s.resetPageSockets);
  const hasAchievement = useAchievementStore((s) => s.hasAchievement);
  const addAchievement = useAchievementStore((s) => s.addAchievement);
  const resetAchievements = useAchievementStore((s) => s.resetAchievements);
  const resetContentDiscovery = useContentDiscoveryStore((s) => s.reset);
  const [deletePending, setDeletePending] = useState(false);
  const signetMessage = useUserStore((s) => s.signetMessage);
  const setJourneyAbandoned = useUserStore((s) => s.setJourneyAbandoned);
  const { data: ui } = useUiStrings();
  const [inspectingItem, setInspectingItem] = useState<InventoryItemId | null>(null);

  const placedItemIds = new Set(Object.values(placedItems) as PageItemId[]);
  const allItemIds = INVENTORY_DISPLAY_ORDER.filter(
    (id) => items.includes(id) || placedItemIds.has(id as PageItemId),
  );

  // Build socket array: 4 page items first (in SOCKET_PAGES order to match Eryndor layout),
  // then other items, socket 8 (lower right) always for sword-gem when present
  const sockets = (() => {
    const pageItems = SOCKET_PAGES.map((page) => PAGE_ITEM_FOR_SOCKET[page]).filter((id) =>
      allItemIds.includes(id),
    );
    const others = allItemIds.filter((id) => id !== "sword-gem" && !(id in SOCKET_FOR_PAGE_ITEM));
    const hasSwordGem = allItemIds.includes("sword-gem");
    const ordered = [...pageItems, ...others];
    const filled: Array<InventoryItemId | null> = [...ordered.slice(0, 8)];
    while (filled.length < 8) filled.push(null);
    filled.push(hasSwordGem ? "sword-gem" : null);
    return filled;
  })();

  const getTriggerLocation = () => {
    if (pathname === "/") return "23% 108%";
    return "107% 115%";
  };

  const handleDeleteProgress = async () => {
    resetPageSockets();
    resetContentDiscovery();
    await resetAchievements();
    resetInventory();
    setJourneyAbandoned(true);
    setDeletePending(false);
    setInspectingItem(null);
    handleCloseClick();
    if (pathname === "/eryndor") {
      setTheme(themeConfig[0]);
      navigate({ to: "/" });
    } else if (pathname === "/6374" || pathname === "/⓺⓷⓻⓸") {
      navigate({ to: "/" });
    }
  };

  const handleUse = (id: InventoryItemId) => {
    setInspectingItem(id);
  };

  const rawItem = inspectingItem ? getItem(inspectingItem) : null;
  const item =
    rawItem && rawItem.id === "signet" && signetMessage ? { ...rawItem, useContent: signetMessage }
    : rawItem && rawItem.id === "code" && codeObtainedWithoutCodeParam ?
      { ...rawItem, useContent: CODE_SNIPPET_USE_CONTENT_WITHOUT_CODE_PARAM }
    : rawItem;

  if (typeof document === "undefined") return null;

  return (
    <>
      {createPortal(
        <Modal
          show={open}
          onClose={() => {
            setInspectingItem(null);
            handleCloseClick();
          }}
          transformOrigin={getTriggerLocation()}
          small
          bottomSheet
          wide
          parchment
        >
          <Button
            variant="transparent"
            className={styles.closeButton}
            onClick={() => {
              setInspectingItem(null);
              handleCloseClick();
            }}
            ariaLabel={ui?.ariaCloseModal ?? ""}
          >
            <Icon name="circle-x" />
          </Button>
          <div className={styles.inventoryHeader}>
            <span
              className={styles.inventoryHeaderIcon}
              aria-hidden
            >
              <Icon
                name="icons/tied-pouch.png"
                size="medium"
              />
            </span>
            <div className={styles.inventoryHeaderText}>
              <h2 className={styles.inventoryHeaderTitle}>{ui?.inventoryTitle ?? ""}</h2>
              <h3 className={styles.inventoryHeaderSubtitle}>
                {allItemIds.length === 0 ?
                  "0 items"
                : `${allItemIds.length} item${allItemIds.length === 1 ? "" : "s"}`}
              </h3>
            </div>
          </div>
          {item ?
            <div className={styles.inspecting}>
              <div className={styles.inspectingHeader}>
                <span className={styles.inspectingIcon}>
                  <ItemIcon
                    icon={item.icon}
                    itemId={item.id}
                  />
                </span>
                <h3 className={styles.inspectingTitle}>{item.name}</h3>
              </div>
              <pre className={styles.useContent}>{item.useContent}</pre>
              <Button
                variant="secondary"
                onClick={() => setInspectingItem(null)}
              >
                {ui?.inventoryButtonBack ?? ""}
              </Button>
            </div>
          : allItemIds.length === 0 ?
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
          : <ul
              className={styles.itemGrid}
              role="list"
            >
              {sockets.map((id, index) => {
                if (!id) {
                  return (
                    <li
                      key={`empty-${index}`}
                      className={styles.itemSocket}
                    >
                      <span
                        className={styles.itemSocketEmpty}
                        aria-hidden
                      />
                    </li>
                  );
                }
                const invItem = getItem(id);
                if (!invItem) return null;
                const isAddOn = invItem.addOnFor != null;
                const isInUse = placedItemIds.has(id as PageItemId);
                return (
                  <li
                    key={id}
                    className={[
                      styles.itemSocket,
                      isAddOn && styles.itemSocketAddOn,
                      isInUse && styles.itemSocketInUse,
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <button
                      type="button"
                      className={styles.itemSocketButton}
                      onClick={() => !isInUse && handleUse(id)}
                      disabled={isInUse}
                      aria-label={isInUse ? `${invItem.name} (in use)` : `Use ${invItem.name}`}
                    >
                      <span className={styles.itemSocketIcon}>
                        <ItemIcon
                          icon={invItem.icon}
                          itemId={id}
                        />
                      </span>
                      <span className={styles.itemSocketName}>{invItem.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          }
          <div className={styles.deleteSection}>
            <div className={styles.deleteToggle}>
              <Toggle
                id="inventory-delete-progress"
                name="deleteProgress"
                label={String(ui?.settingsToggleDelete ?? "")}
                description={String(ui?.settingsToggleDeleteDesc ?? "")}
                danger
                compact
                checked={deletePending}
                onChange={(e) => {
                  setDeletePending(e.target.checked);
                  if (e.target.checked && !hasAchievement("chalice")) {
                    addAchievement("chalice");
                  }
                }}
              />
            </div>
            {deletePending && (
              <div className={styles.deleteActions}>
                <Button onClick={() => setDeletePending(false)}>
                  {String(ui?.settingsButtonCancel ?? "")}
                </Button>
                <Button
                  variant="danger"
                  onClick={handleDeleteProgress}
                >
                  {String(ui?.settingsButtonDelete ?? "")}
                </Button>
              </div>
            )}
          </div>
        </Modal>,
        document.body,
        "inventory-modal",
      )}
    </>
  );
};

export default InventoryModal;
