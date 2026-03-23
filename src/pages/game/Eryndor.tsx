import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useAchievementStore } from "~/stores/achievements";
import { useInventoryStore } from "~/stores/inventory";
import { usePageSocketStore } from "~/stores/page-sockets";
import { useCursorStore } from "~/stores/cursor";
import { useLocation } from "@tanstack/react-router";
import { useUserStore } from "~/stores/user";
import { loreTheme } from "~/data/themeConfig";
import { useEryndorContent } from "~/hooks/useSanityContent";
import classNames from "classnames";
import CodeForm from "~/components/Form/CodeForm";
import GameContentBody from "~/components/GameContentBody/GameContentBody";
import PageContent from "~/content/PageContent";
import Icon from "~/components/Icon";
import Text from "~/components/Text";
import PortableText from "~/components/PortableText";
import {
  INVENTORY_ITEMS,
  SOCKET_PAGES,
  PAGE_ITEM_FOR_SOCKET,
  SCROLL_PARCHMENT_COLOR,
  type SocketPage,
} from "~/data/inventory";
import { useGetColorsFromTheme } from "~/helpers/getColorsFromTheme";
import styles from "~/styles/Eryndor.module.scss";
import { useThemeStore } from "~/stores/theme";

const PageSocketNode = ({ page }: { page: SocketPage }) => {
  const placeItem = usePageSocketStore((s) => s.placeItem);
  const removeItem = usePageSocketStore((s) => s.removeItem);
  const isItemPlaced = usePageSocketStore((s) => s.isItemPlaced);
  const hasInventoryItem = useInventoryStore((s) => s.hasItem);
  const { backgroundColor } = useGetColorsFromTheme(page);

  const itemId = PAGE_ITEM_FOR_SOCKET[page];
  const item = INVENTORY_ITEMS[itemId];
  const placed = isItemPlaced(page);
  const hasItemForSocket = hasInventoryItem(itemId);
  const canToggle = placed || hasItemForSocket;
  const label = page.charAt(0).toUpperCase() + page.slice(1);

  const handleToggle = () => {
    if (placed) removeItem(page);
    else if (hasItemForSocket) placeItem(page);
  };

  return (
    <div
      className={classNames(
        styles.socket,
        placed && styles.socketFilled,
        hasItemForSocket && !placed && styles.socketAvailable,
        !canToggle && styles.socketOff,
      )}
    >
      <button
        type="button"
        className={styles.socketButton}
        onClick={handleToggle}
        disabled={!canToggle}
        aria-label={
          canToggle ?
            placed ?
              `Remove ${item?.name} from ${label}`
            : `Place ${item?.name} in ${label}`
          : `${label} — find ${item?.name} to unlock`
        }
        title={
          canToggle ?
            placed ?
              `Remove ${item?.name}`
            : `Place ${item?.name}`
          : `Find the ${item?.name} to unlock`
        }
      >
        <span className={styles.socketNode}>
          {placed ?
            <span className={styles.socketItemBg}>
              <Icon
                name={item?.icon ?? "scroll"}
                size="small"
                color={itemId === "scroll" ? SCROLL_PARCHMENT_COLOR : backgroundColor}
              />
            </span>
          : <span className={styles.socketEmptySlot}>+</span>}
        </span>
        <span className={styles.socketLabel}>{label}</span>
      </button>
    </div>
  );
};

const Eryndor = () => {
  const navigate = useNavigate();
  const journeyAbandoned = useUserStore((s) => s.journeyAbandoned);
  const { search } = useLocation();

  useEffect(() => {
    if (journeyAbandoned) navigate({ to: "/" });
  }, [journeyAbandoned, navigate]);

  const hasCodeParam = new URLSearchParams(search).get("code") === "true";
  const { data: eryndor } = useEryndorContent();
  const content = eryndor ?? {};
  const loadingAchievements = useAchievementStore((store) => store.loadingAchievements);
  const hasAchievement = useAchievementStore((store) => store.hasAchievement);
  const addAchievement = useAchievementStore((store) => store.addAchievement);
  const setToast = useAchievementStore((store) => store.setToast);
  const setTheme = useThemeStore((store) => store.setTheme);
  const hasItem = useInventoryStore((store) => store.hasItem);
  const addItem = useInventoryStore((store) => store.addItem);
  const removeItem = useInventoryStore((store) => store.removeItem);
  const placedItems = usePageSocketStore((store) => store.placedItems);
  const setCodeSnippetCursorActive = useCursorStore((store) => store.setCodeSnippetCursorActive);
  const codeSnippetCursorActive = useCursorStore((store) => store.codeSnippetCursorActive);
  const [loreButtonActive, setLoreButtonActive] = useState<boolean | undefined>(undefined);

  const hasJourneyBegun = hasAchievement("the_journey_begins");

  useEffect(() => {
    if (loadingAchievements) return;
    if (!hasAchievement("eryndor_visited")) {
      addAchievement("eryndor_visited");
    }
    if (hasJourneyBegun && !hasItem("code") && !codeSnippetCursorActive) {
      setCodeSnippetCursorActive(true);
    }
    if (!hasAchievement("no_code_needed")) {
      addAchievement("no_code_needed");
    }
    if (hasCodeParam && !hasAchievement("wanderer")) {
      addAchievement("wanderer");
    }
  }, [
    loadingAchievements,
    addAchievement,
    hasAchievement,
    hasJourneyBegun,
    hasItem,
    setCodeSnippetCursorActive,
    codeSnippetCursorActive,
    hasCodeParam,
  ]);

  const setCodeObtainedWithoutCodeParam = useInventoryStore(
    (s) => s.setCodeObtainedWithoutCodeParam,
  );
  const codeObtainedWithoutCodeParam = useInventoryStore((s) => s.codeObtainedWithoutCodeParam);

  const handleBookClick = () => {
    if (hasCodeParam) {
      setCodeSnippetCursorActive(false);
      setCodeObtainedWithoutCodeParam(false);
      const hadCode = hasItem("code");
      const addedCode = !hadCode;
      const addedKey = !hasItem("key");
      if (addedCode) addItem("code");
      if (addedKey) addItem("key");
      const item = INVENTORY_ITEMS.code;
      const keyItem = INVENTORY_ITEMS.key;
      setToast({
        open: true,
        title: addedKey ? "From the Book" : item.name,
        message: addedKey ? `You received the ${item.name} and ${keyItem.name}.` : item.description,
      });
    } else {
      if (hasItem("code")) return;
      addItem("code");
      setCodeObtainedWithoutCodeParam(true);
      const item = INVENTORY_ITEMS.code;
      setToast({
        open: true,
        title: item.name,
        message: "View it in your inventory to learn more.",
      });
    }
  };

  const allFourPlaced =
    placedItems.about && placedItems.work && placedItems.writing && placedItems.contact;
  const canOpenChest = hasItem("code") && hasItem("key") && allFourPlaced;

  const linkingBookVisible = hasJourneyBegun && (!hasItem("code") || codeObtainedWithoutCodeParam);

  const handleChestClick = () => {
    if (canOpenChest) {
      if (!hasAchievement("reward_determination")) {
        addAchievement("reward_determination");
      }
      if (!hasAchievement("eryndor_mode")) {
        addAchievement("eryndor_mode");
      }
      if (!hasAchievement("crown")) {
        addAchievement("crown");
      }
      removeItem("key");
      setTheme(loreTheme);
      const { addItem: addItemState, hasItem: hasItemState } = useInventoryStore.getState();
      if (hasItemState("sword") && !hasItemState("sword-gem")) {
        addItemState("sword-gem");
        const item = INVENTORY_ITEMS["sword-gem"];
        setToast({
          open: true,
          title: item.name,
          message: item.description,
        });
      }
      return;
    }
    if (hasItem("key")) {
      if (!hasAchievement("key_fits_nothing")) {
        addAchievement("key_fits_nothing");
      }
      setToast({
        open: true,
        title: "Almost there",
        message:
          "You have the key, but the chest requires more. Place all items in the sockets on the journey page to unlock.",
      });
    }
  };

  const renderRewardUI = () => {
    return (
      <div className={styles.loreReward}>
        {(
          !loadingAchievements &&
          hasAchievement("reward_determination") &&
          !hasAchievement("eryndor_mode")
        ) ?
          <Text>
            {content.rewardMessage?.split("\n").map((line: string, i: number) => (
              <span key={i}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </Text>
        : <>
            <Text>
              {content.eryndorAvailableMessage?.split("\n").map((line: string, i: number) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </Text>
            <Text>{content.thanksParticipating}</Text>
          </>
        }
      </div>
    );
  };

  return (
    <>
      <PageContent
        pageName="eryndor"
        header={{
          meta: content.meta ?? "",
          title: content.title ?? "",
          icon: "bow",
        }}
      >
        <GameContentBody>
          {hasJourneyBegun && (!hasItem("code") || codeObtainedWithoutCodeParam) && (
            <div className={styles.interactables}>
              <button
                type="button"
                className={styles.bookButton}
                onClick={handleBookClick}
                aria-label={
                  hasCodeParam ?
                    "Select text from the book to get the code snippet"
                  : "Open the linking book"
                }
              >
                <Icon
                  name="icons/linking-book.png"
                  size="xlarge"
                />
              </button>
            </div>
          )}
          {loreButtonActive || hasAchievement("reward_determination") ?
            <>
              {renderRewardUI()}
              <div className={styles.interactables}>
                <button
                  type="button"
                  className={classNames(styles.chestButton, hasItem("key") && "keyCursorActive")}
                  onClick={handleChestClick}
                  aria-label={
                    canOpenChest ?
                      "Open the chest to claim your reward"
                    : "Locked chest – collect the key and place all items in the sockets to unlock"
                  }
                >
                  <Icon
                    name="icons/chest.png"
                    size="xlarge"
                  />
                </button>
              </div>
              {hasAchievement("eryndor_mode") && (
                <div className={styles.loreContent}>
                  {content.story?.length ?
                    <PortableText value={content.story} />
                  : null}
                </div>
              )}
            </>
          : <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {(linkingBookVisible || (codeSnippetCursorActive && !hasItem("code"))) && (
                <Text>{hasCodeParam ? content.introWithCode : content.introNoCode}</Text>
              )}
              {!linkingBookVisible && !(codeSnippetCursorActive && !hasItem("code")) && (
                <>
                  <Text>{content.enterCodePrompt}</Text>
                  <CodeForm setLoreButtonActive={setLoreButtonActive} />
                </>
              )}
            </div>
          }
          {hasJourneyBegun && (
            <div className={styles.socketsSection}>
              {SOCKET_PAGES.map((page) => (
                <PageSocketNode
                  key={page}
                  page={page}
                />
              ))}
            </div>
          )}
        </GameContentBody>
      </PageContent>
    </>
  );
};

export default Eryndor;
