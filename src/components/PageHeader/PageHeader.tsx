import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { useAchievementStore } from "~/stores/achievements";
import { useThemeStore } from "~/stores/theme";
import { usePageSocketStore } from "~/stores/page-sockets";
import { useUiStrings } from "~/hooks/useSanityContent";
import { useOrientation } from "~/hooks/useOrientation";
import IconMenu from "~/components/IconMenu";
import ThemeModal from "~/components/ThemeModal";
import ThemePanel from "~/components/ThemePanel";
import NotificationPanel from "~/components/NotificationPanel";
import InventoryModal from "~/components/InventoryModal";
import SiteLogo from "~/components/SiteLogo";
import { useInventoryStore } from "~/stores/inventory";
import { getReachedAchievementMilestones } from "~/data/achievements";
import { elvishTheme, themeConfig } from "~/data/themeConfig";
import styles from "./PageHeader.module.scss";

const PageHeader = () => {
  const { pathname } = useLocation();
  const orientation = useOrientation();
  const { data: ui } = useUiStrings();
  const isPortrait = orientation === "portrait";
  const placedItems = usePageSocketStore((store) => store.placedItems);
  const anyItemPlaced = Object.values(placedItems).some(Boolean);

  const [themeModalOpen, setThemeModalOpen] = useState(false);
  const [inventoryModalOpen, setInventoryModalOpen] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  const loadingAchievements = useAchievementStore((store) => store.loadingAchievements);
  const hasAchievement = useAchievementStore((store) => store.hasAchievement);
  const addAchievement = useAchievementStore((store) => store.addAchievement);

  const lockedColors = useThemeStore((store) => store.lockedColors);
  const themeName = useThemeStore((store) => store.name);
  const inventoryItems = useInventoryStore((store) => store.items);
  const addItem = useInventoryStore((store) => store.addItem);
  const setTheme = useThemeStore((store) => store.setTheme);
  const achievements = useAchievementStore((store) => store.achievements);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const hasTarnishedKey2 = inventoryItems.includes("tarnished-key-2");
  const hasSwordGem = inventoryItems.includes("sword-gem");
  const eryndorUnlocked = hasMounted ? hasAchievement("eryndor_mode") : false;
  const effectiveThemeName = hasMounted ? themeName : themeConfig[0].name;
  /** Elder Key cursor is active when outside Eryndor, eryndor is unlocked, and key is in inventory */
  const elderKeyCursorActive =
    effectiveThemeName !== "eryndor" &&
    pathname !== "/eryndor" &&
    eryndorUnlocked &&
    hasTarnishedKey2;

  useEffect(() => {
    if (loadingAchievements) return;
    const earnedIds = achievements
      .filter((achievement) => achievement.collectedDate !== null)
      .map((achievement) => achievement.id);
    const reachedMilestones = getReachedAchievementMilestones(earnedIds);

    for (const milestoneId of reachedMilestones) {
      if (!hasAchievement(milestoneId)) {
        addAchievement(milestoneId);
      }
    }
    if (
      eryndorUnlocked &&
      reachedMilestones.includes("seventy_five") &&
      !hasTarnishedKey2
    ) {
      addItem("tarnished-key-2");
    }
  }, [
    loadingAchievements,
    achievements,
    eryndorUnlocked,
    hasAchievement,
    hasTarnishedKey2,
    addAchievement,
    addItem,
  ]);

  const showMapAndSatchel =
    hasMounted &&
    (hasSwordGem ?
      effectiveThemeName === "eryndor"
    : hasAchievement("the_journey_begins") || anyItemPlaced || effectiveThemeName === "eryndor");

  useEffect(() => {
    if (!loadingAchievements && !hasAchievement("first_timer")) {
      addAchievement("first_timer");
    }
  }, [loadingAchievements, hasAchievement, addAchievement]);

  useEffect(() => {
    if (loadingAchievements) return;
    if (!hasAchievement("lock_down") && lockedColors?.length >= 4) {
      addAchievement("lock_down");
    }
    if (!hasAchievement("fully_custom") && lockedColors?.length >= 4) {
      addAchievement("fully_custom");
    }
    if (
      !hasAchievement("thorough_investigator") &&
      hasSwordGem &&
      hasTarnishedKey2
    ) {
      addAchievement("thorough_investigator");
    }
  }, [
    lockedColors,
    addAchievement,
    hasAchievement,
    hasSwordGem,
    hasTarnishedKey2,
    loadingAchievements,
  ]);

  const handleLogoClick = () => {
    if (!elderKeyCursorActive) return;
    setTheme(elvishTheme);
    addAchievement("fresh_coat");
    addItem("tarnished-key-2");
  };

  const renderPageLinks = () => {
    const pageLinks = [
      {
        iconNode: eryndorUnlocked ? <SiteLogo isGuild /> : <SiteLogo />,
        label: [ui?.siteName, ui?.ariaHome ?? "Home"].filter(Boolean).join(" – "),
        href: "/",
        onClick: elderKeyCursorActive ? handleLogoClick : undefined,
      },
      {
        icon: "github",
        label: String(ui?.linkGithub ?? ""),
        href: "https://github.com/canfie1d/ryancanfield.me-2026",
        onClick: () => {
          if (!hasAchievement("octocat_abides")) {
            addAchievement("octocat_abides");
          }
          if (
            hasAchievement("lore_discovered") &&
            !hasAchievement("source_curious")
          ) {
            addAchievement("source_curious");
          }
        },
      },
      {
        icon: "linkedin",
        label: String(ui?.linkLinkedIn ?? ""),
        href: "https://www.linkedin.com/in/ryanmcanfield",
        onClick: () => {
          if (!hasAchievement("link_up")) {
            addAchievement("link_up");
          }
        },
      },
      {
        icon: "spray",
        label: String(ui?.linkThemes ?? ""),
        active: pathname === "/" && !isPortrait,
        disabled: pathname === "/" && !isPortrait,
        onClick: () => {
          setThemeModalOpen(true);
        },
      },
      showMapAndSatchel && {
        icon: "icons/tied-pouch.png",
        label: String(ui?.linkInventory ?? ""),
        onClick: () => {
          if (!loadingAchievements && !hasAchievement("gatherer")) {
            addAchievement("gatherer");
          }
          setInventoryModalOpen(true);
        },
      },
    ].filter((link) => typeof link === "object" && link !== null);

    return (
      <IconMenu
        align={pathname !== "/" ? "right" : undefined}
        justify="start"
        actions={pageLinks}
        reverse={pathname !== "/" && !isPortrait}
      />
    );
  };

  return (
    <>
      <InventoryModal
        open={inventoryModalOpen}
        handleCloseClick={() => setInventoryModalOpen(false)}
      />
      <NotificationPanel embed />
      {pathname === "/" ?
        <main className={styles.pageWrapper}>
          {effectiveThemeName === "eryndor" ?
            <h1 className={styles.pageTitle}>Eryndor</h1>
          : <h1 className="visually-hidden">{ui?.siteName ?? ""}</h1>}
          {renderPageLinks()}
          {!isPortrait && <ThemePanel />}
          <ThemeModal
            open={themeModalOpen}
            handleCloseClick={() => setThemeModalOpen(false)}
          />
        </main>
      : <header className={styles.pageHeader}>
          {effectiveThemeName === "eryndor" || pathname === "/eryndor" ?
            <h1 className={styles.pageTitle}>Eryndor</h1>
          : <h1 className="visually-hidden">{ui?.siteName ?? ""}</h1>}
          {renderPageLinks()}
          <ThemeModal
            open={themeModalOpen}
            handleCloseClick={() => setThemeModalOpen(false)}
          />
        </header>
      }
    </>
  );
};

export default PageHeader;
