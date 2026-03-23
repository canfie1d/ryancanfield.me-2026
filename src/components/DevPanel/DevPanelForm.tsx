import { useEffect, useState } from "react";
import { ACHIEVEMENTS } from "~/data/achievements";
import {
  elvishTheme,
  loreTheme,
  themeConfig,
  type ThemeNames,
  type ThemeType,
} from "~/data/themeConfig";
import {
  INVENTORY_DISPLAY_ORDER,
  PAGE_ITEM_FOR_SOCKET,
  SOCKET_PAGES,
  type InventoryItemId,
  type PageItemId,
  type SocketPage,
} from "~/data/inventory";
import { VINE_AREAS, type VineArea } from "~/stores/game";
import { useGameStore } from "~/stores/game";
import { useInventoryStore } from "~/stores/inventory";
import { usePageSocketStore } from "~/stores/page-sockets";
import { useAchievementStore } from "~/stores/achievements";
import { useNotificationStore } from "~/stores/notification";
import { useLockedItemsStore } from "~/stores/locked-items";
import { useCursorStore } from "~/stores/cursor";
import { useContentDiscoveryStore } from "~/stores/content-discovery";
import { useUserStore } from "~/stores/user";
import { useThemeStore } from "~/stores/theme";
import type { PlacedItems } from "~/stores/page-sockets";
import styles from "./DevPanel.module.scss";

const PRESET_THEMES: ThemeType[] = [...themeConfig, loreTheme, elvishTheme];

const PAGE_ITEM_IDS: PageItemId[] = ["scroll", "shovel", "quill", "signet"];

function parseIdList(raw: string): string[] {
  return raw
    .split(/[\s,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className={styles.section}>
    <div className={styles.sectionTitle}>{title}</div>
    {children}
  </div>
);

const DevPanelForm = () => {
  const vineCut = useGameStore((s) => s.vineCut);
  const setVineCutDev = useGameStore((s) => s.setVineCutDev);
  const hadVinesCutBeforeSwitch = useGameStore((s) => s.hadVinesCutBeforeSwitch);
  const setHadVinesCutBeforeSwitch = useGameStore((s) => s.setHadVinesCutBeforeSwitch);
  const showVineReturnModal = useGameStore((s) => s.showVineReturnModal);
  const setShowVineReturnModal = useGameStore((s) => s.setShowVineReturnModal);

  const items = useInventoryStore((s) => s.items);
  const setItemsDev = useInventoryStore((s) => s.setItemsDev);

  const placedItems = usePageSocketStore((s) => s.placedItems);
  const setPlacedItemsDev = usePageSocketStore((s) => s.setPlacedItemsDev);

  const achievements = useAchievementStore((s) => s.achievements);
  const achievementsLookup = useAchievementStore((s) => s.achievementsLookup);
  const replaceAchievementsDev = useAchievementStore((s) => s.replaceAchievementsDev);

  const achievementRows =
    achievementsLookup ??
    ACHIEVEMENTS.map((a) => ({
      id: a.id,
      title: a.title,
      description: a.description,
      icon: a.icon,
    }));

  const notifications = useNotificationStore((s) => s.notifications);
  const addNotification = useNotificationStore((s) => s.addNotification);
  const removeNotification = useNotificationStore((s) => s.removeNotification);
  const clearNotifications = useNotificationStore((s) => s.clearNotifications);

  const locked = useLockedItemsStore((s) => s.locked);
  const setLockedDev = useLockedItemsStore((s) => s.setLockedDev);
  const journeySatchelSeen = useLockedItemsStore((s) => s.journeySatchelSeen);
  const setJourneySatchelSeen = useLockedItemsStore((s) => s.setJourneySatchelSeen);

  const codeSnippetCursorActive = useCursorStore((s) => s.codeSnippetCursorActive);
  const setCodeSnippetCursorActive = useCursorStore((s) => s.setCodeSnippetCursorActive);

  const viewedCaseStudyIds = useContentDiscoveryStore((s) => s.viewedCaseStudyIds);
  const viewedArticleIds = useContentDiscoveryStore((s) => s.viewedArticleIds);
  const setViewedCaseStudyIdsDev = useContentDiscoveryStore((s) => s.setViewedCaseStudyIdsDev);
  const setViewedArticleIdsDev = useContentDiscoveryStore((s) => s.setViewedArticleIdsDev);

  const username = useUserStore((s) => s.username);
  const setUsername = useUserStore((s) => s.setUsername);
  const signetMessage = useUserStore((s) => s.signetMessage);
  const setSignetMessage = useUserStore((s) => s.setSignetMessage);

  const themeName = useThemeStore((s) => s.name);
  const setTheme = useThemeStore((s) => s.setTheme);
  const buildCustomTheme = useThemeStore((s) => s.buildCustomTheme);
  const lockedColors = useThemeStore((s) => s.lockedColors);

  const [draftCaseStudies, setDraftCaseStudies] = useState("");
  const [draftArticles, setDraftArticles] = useState("");

  useEffect(() => {
    setDraftCaseStudies(viewedCaseStudyIds.join(", "));
  }, [viewedCaseStudyIds]);

  useEffect(() => {
    setDraftArticles(viewedArticleIds.join(", "));
  }, [viewedArticleIds]);

  const presetThemeNames = new Set(PRESET_THEMES.map((t) => t.name));
  const themeSelectValue =
    presetThemeNames.has(themeName as (typeof PRESET_THEMES)[number]["name"]) ? themeName : "";

  const applyThemeByName = (name: ThemeNames) => {
    const base = PRESET_THEMES.find((t) => t.name === name);
    if (!base) return;
    setTheme(lockedColors?.length ? buildCustomTheme(base) : base);
  };

  const setVineArea = (area: VineArea, cut: boolean) => {
    setVineCutDev({ ...vineCut, [area]: cut });
  };

  const toggleInventoryItem = (id: InventoryItemId, checked: boolean) => {
    if (checked) {
      if (items.includes(id)) return;
      setItemsDev([...items, id]);
    } else {
      setItemsDev(items.filter((i) => i !== id));
    }
  };

  const setSocketPlacement = (page: SocketPage, value: string) => {
    const next: PlacedItems = { ...placedItems };
    if (value === "") {
      delete next[page];
    } else {
      next[page] = value as PageItemId;
    }
    setPlacedItemsDev(next);
  };

  const toggleAchievement = (id: string, checked: boolean) => {
    const row = achievementRows.find((a) => a.id === id);
    if (!row) return;
    if (checked) {
      if (achievements.some((a) => a.id === id)) return;
      replaceAchievementsDev([
        ...achievements,
        { ...row, collectedDate: new Date().toISOString() },
      ]);
    } else {
      replaceAchievementsDev(achievements.filter((a) => a.id !== id));
    }
  };

  const toggleLocked = (id: PageItemId, checked: boolean) => {
    if (checked) {
      if (locked.includes(id)) return;
      setLockedDev([...locked, id]);
    } else {
      setLockedDev(locked.filter((i) => i !== id));
    }
  };

  return (
    <>
      <Section title="Theme">
        <label className={styles.field}>
          <span className={styles.fieldLabel}>preset</span>
          <select
            className={styles.select}
            value={themeSelectValue}
            onChange={(e) => {
              const v = e.target.value as ThemeNames | "";
              if (!v) return;
              applyThemeByName(v);
            }}
          >
            <option value="">random / custom (pick to apply preset)</option>
            {PRESET_THEMES.map((t) => (
              <option
                key={t.name}
                value={t.name}
              >
                {t.name}
              </option>
            ))}
          </select>
        </label>
        <div className={styles.rowMuted}>active name: {themeName}</div>
      </Section>

      <Section title="Vines">
        <div className={styles.checkboxGrid}>
          {VINE_AREAS.map((area) => (
            <label
              key={area}
              className={styles.checkLabel}
            >
              <input
                type="checkbox"
                checked={vineCut[area]}
                onChange={(e) => setVineArea(area, e.target.checked)}
              />
              {area}
            </label>
          ))}
        </div>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>cut before mode switch</span>
          <input
            type="checkbox"
            checked={hadVinesCutBeforeSwitch}
            onChange={(e) => setHadVinesCutBeforeSwitch(e.target.checked)}
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>return modal visible</span>
          <input
            type="checkbox"
            checked={showVineReturnModal}
            onChange={(e) => setShowVineReturnModal(e.target.checked)}
          />
        </label>
      </Section>

      <Section title="Inventory">
        <div className={styles.checkboxGrid}>
          {INVENTORY_DISPLAY_ORDER.map((id) => (
            <label
              key={id}
              className={styles.checkLabel}
            >
              <input
                type="checkbox"
                checked={items.includes(id)}
                onChange={(e) => toggleInventoryItem(id, e.target.checked)}
              />
              {id}
            </label>
          ))}
        </div>
      </Section>

      <Section title="Sockets">
        {SOCKET_PAGES.map((page) => (
          <label
            key={page}
            className={styles.field}
          >
            <span className={styles.fieldLabel}>{page}</span>
            <select
              className={styles.select}
              value={placedItems[page] ?? ""}
              onChange={(e) => setSocketPlacement(page, e.target.value)}
            >
              <option value="">(none)</option>
              {PAGE_ITEM_IDS.map((pid) => (
                <option
                  key={pid}
                  value={pid}
                >
                  {pid}
                  {PAGE_ITEM_FOR_SOCKET[page] === pid ? " · canonical" : ""}
                </option>
              ))}
            </select>
          </label>
        ))}
      </Section>

      <Section title="Achievements">
        <div className={styles.achievementGrid}>
          {achievementRows.map((def) => (
            <label
              key={def.id}
              className={styles.checkLabel}
            >
              <input
                type="checkbox"
                checked={achievements.some((a) => a.id === def.id)}
                onChange={(e) => toggleAchievement(def.id, e.target.checked)}
              />
              <span className={styles.achievementId}>{def.id}</span>
            </label>
          ))}
        </div>
      </Section>

      <Section title="Toasts">
        <div className={styles.rowMuted}>in queue: {notifications.length}</div>
        <div className={styles.actionRow}>
          <button
            type="button"
            className={styles.miniButton}
            onClick={() => clearNotifications()}
          >
            clear all
          </button>
          <button
            type="button"
            className={styles.miniButton}
            onClick={() =>
              addNotification({
                type: "achievement",
                title: "Mock feat",
                message: "Synthetic unlock — check cert layout, timing, and motion.",
                icon: "cert",
              })
            }
          >
            + feat
          </button>
          <button
            type="button"
            className={styles.miniButton}
            onClick={() =>
              addNotification({
                type: "alert",
                title: "Mock ping",
                message: "Synthetic alert — check contrast and dismiss behavior.",
                icon: "info",
              })
            }
          >
            + alert
          </button>
          <button
            type="button"
            className={styles.miniButton}
            onClick={() => {
              addNotification({
                type: "achievement",
                title: "Queue A",
                message: "Should show first; the next toast waits its turn.",
                icon: "cert",
              });
              addNotification({
                type: "alert",
                title: "Queue B",
                message: "Should appear after A cycles out of active.",
                icon: "info",
              });
            }}
          >
            + pair
          </button>
        </div>
        {notifications.length > 0 && (
          <ul className={styles.toastList}>
            {notifications.map((n) => (
              <li key={n.id}>
                <span className={styles.toastMeta}>
                  {n.type} · {n.status}
                </span>{" "}
                {n.title || "(no title)"}
                <button
                  type="button"
                  className={styles.miniButton}
                  onClick={() => removeNotification(n.id)}
                >
                  remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section title="Locks">
        <div className={styles.checkboxGrid}>
          {PAGE_ITEM_IDS.map((id) => (
            <label
              key={id}
              className={styles.checkLabel}
            >
              <input
                type="checkbox"
                checked={locked.includes(id)}
                onChange={(e) => toggleLocked(id, e.target.checked)}
              />
              {id}
            </label>
          ))}
        </div>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>journey satchel seen</span>
          <input
            type="checkbox"
            checked={journeySatchelSeen}
            onChange={(e) => setJourneySatchelSeen(e.target.checked)}
          />
        </label>
      </Section>

      <Section title="Cursor">
        <label className={styles.field}>
          <span className={styles.fieldLabel}>code-snippet hover mode</span>
          <input
            type="checkbox"
            checked={codeSnippetCursorActive}
            onChange={(e) => setCodeSnippetCursorActive(e.target.checked)}
          />
        </label>
      </Section>

      <Section title="Discovery">
        <label className={styles.field}>
          <span className={styles.fieldLabel}>case study ids (comma / space)</span>
          <textarea
            className={styles.textarea}
            rows={2}
            value={draftCaseStudies}
            onChange={(e) => setDraftCaseStudies(e.target.value)}
            onBlur={() => setViewedCaseStudyIdsDev(parseIdList(draftCaseStudies))}
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>article ids (comma / space)</span>
          <textarea
            className={styles.textarea}
            rows={2}
            value={draftArticles}
            onChange={(e) => setDraftArticles(e.target.value)}
            onBlur={() => setViewedArticleIdsDev(parseIdList(draftArticles))}
          />
        </label>
      </Section>

      <Section title="User">
        <label className={styles.field}>
          <span className={styles.fieldLabel}>username</span>
          <input
            className={styles.input}
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="off"
          />
        </label>
        <label className={styles.field}>
          <span className={styles.fieldLabel}>signet message</span>
          <input
            className={styles.input}
            type="text"
            value={signetMessage}
            onChange={(e) => setSignetMessage(e.target.value)}
            autoComplete="off"
          />
        </label>
      </Section>
    </>
  );
};

export default DevPanelForm;
