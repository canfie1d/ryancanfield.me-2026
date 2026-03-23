import { ReactNode, useEffect } from "react";
import { useLocation } from "@tanstack/react-router";
import classNames from "classnames";
import { useThemeStore } from "~/stores/theme";
import { usePageScrollStore } from "~/stores/scroll";
import { useInventoryStore } from "~/stores/inventory";
import { useCursorStore, getCursorClasses, CURSOR_CLASSES } from "~/stores/cursor";
import ScreenVineFrame from "~/components/ScreenVineFrame/ScreenVineFrame";
import { VineReturnModal } from "~/components/VineReturnModal";
import DevPanel from "~/components/DevPanel";
import styles from "./Layout.module.scss";

const Layout = ({ children }: { children: ReactNode }) => {
  const themeName = useThemeStore((store) => store.name);
  const scrolled = usePageScrollStore((store) => store.scrolled);
  const hasSword = useInventoryStore((store) => store.hasItem("sword"));
  const hasKey = useInventoryStore((store) => store.hasItem("key"));
  const hasSwordGem = useInventoryStore((store) => store.hasItem("sword-gem"));
  const hasTarnishedKey2 = useInventoryStore((store) => store.hasItem("tarnished-key-2"));
  const codeSnippetCursorActive = useCursorStore((store) => store.codeSnippetCursorActive);
  const { pathname, search } = useLocation();
  const hasCodeParam = new URLSearchParams(search).get("code") === "true";

  // Sync cursor classes to body so modals (portaled to body) inherit custom cursors.
  // Eryndor cursors are active on the /eryndor page OR when the eryndor theme is set.
  const eryndorCursorActive = pathname === "/eryndor" || themeName === "eryndor";
  const cursorClasses = getCursorClasses({
    eryndorActive: eryndorCursorActive,
    hasSword,
    hasKey,
    hasSwordGem,
    codeSnippetCursorActive: codeSnippetCursorActive && hasCodeParam,
    hasTarnishedKey2,
  });

  useEffect(() => {
    if (typeof document === "undefined") return;
    const allCursorClasses = [...CURSOR_CLASSES] as string[];
    allCursorClasses.forEach((c: string) => document.body.classList.remove(c));
    cursorClasses.forEach((c: string) => document.body.classList.add(c));
    return () => {
      cursorClasses.forEach((c: string) => document.body.classList.remove(c));
    };
  }, [cursorClasses]);

  return (
    <div
      className={classNames(
        styles.layout,
        themeName,
        classNames(cursorClasses),
        pathname === "/" && styles.layoutHome,
        pathname === "/eryndor" && styles.layoutEryndor,
        scrolled && styles.layoutScrolled,
        scrolled && "layoutScrolled",
      )}
    >
      {themeName === "eryndor" && <ScreenVineFrame area="layout" />}
      <VineReturnModal />
      {import.meta.env.DEV && <DevPanel />}
      {children}
    </div>
  );
};

export default Layout;
