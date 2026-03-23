import { useEffect } from "react";
import { useThemeStore } from "~/stores/theme";
import { hexToRgb } from "~/helpers/hexToRgb";

/** Syncs theme store to CSS custom properties on document.documentElement
 * so theme-driven components (e.g. theme menu, theme modal) can use them. */
const ThemeSync = () => {
  const backgroundColors = useThemeStore((store) => store.backgroundColors);
  const textColors = useThemeStore((store) => store.textColors);

  useEffect(() => {
    if (typeof document === "undefined") return;

    const root = document.documentElement;
    const bg = backgroundColors?.[4] ?? "#ebebeb";
    const text = textColors?.[4] ?? "#363636";
    const secondaryBg = backgroundColors?.[3] ?? bg;

    const rgb = hexToRgb(text);
    const borderRgba =
      rgb ? `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.25)` : "rgba(54, 54, 54, 0.1)";
    const mutedRgba =
      rgb ? `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.15)` : "rgba(54, 54, 54, 0.08)";

    root.style.setProperty("--theme-bg", bg);
    root.style.setProperty("--theme-menu-bg", bg);
    root.style.setProperty("--theme-menu-text", text);
    root.style.setProperty("--theme-menu-border", borderRgba);
    root.style.setProperty("--theme-menu-muted-bg", mutedRgba);
    root.style.setProperty("--theme-menu-item-active-bg", secondaryBg);

    return () => {
      root.style.removeProperty("--theme-bg");
      root.style.removeProperty("--theme-menu-bg");
      root.style.removeProperty("--theme-menu-text");
      root.style.removeProperty("--theme-menu-border");
      root.style.removeProperty("--theme-menu-muted-bg");
      root.style.removeProperty("--theme-menu-item-active-bg");
    };
  }, [backgroundColors, textColors]);

  return null;
};

export default ThemeSync;
