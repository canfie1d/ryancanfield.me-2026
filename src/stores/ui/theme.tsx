import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getSSRSafeStorage } from "~/lib/ssrStorage";
import { elvishTheme, ThemeType } from "~/data/themeConfig";
import { getTextColor } from "~/helpers/getTextColor";
import { usePageSocketStore } from "~/stores/game/page-sockets";
import { useGameStore } from "~/stores/game";

type LockedColorType = { hex: string; position: number };

type ThemeStateTypes = {
  name: ThemeType["name"];
  backgroundColors: ThemeType["backgroundColors"];
  textColors: ThemeType["textColors"];
  lockedColors: LockedColorType[];
  setTheme: (newTheme: ThemeType) => void;
  setLockedColor: (color: LockedColorType) => void;
  replaceLockedColor: (oldColor: LockedColorType, newColor: LockedColorType) => void;
  resetLockedColors: () => void;
  buildCustomTheme: (theme: ThemeType) => ThemeType;
};

export const useThemeStore = create<ThemeStateTypes, [["zustand/persist", ThemeStateTypes]]>(
  persist<ThemeStateTypes>(
    (set, get) => ({
      name: elvishTheme.name,
      backgroundColors: elvishTheme.backgroundColors,
      textColors: elvishTheme.textColors,
      lockedColors: [],
      setTheme: (newTheme: ThemeType) => {
        const prevName = get().name;
        if (prevName === "eryndor" && newTheme.name !== "eryndor") {
          useGameStore.getState().handleThemeSwitchFromEryndor();
        } else if (prevName !== "eryndor" && newTheme.name === "eryndor") {
          useGameStore.getState().handleThemeSwitchToEryndor();
        }
        if (newTheme.name !== "eryndor") {
          usePageSocketStore.getState().resetPageSockets();
        }
        set({
          name: newTheme.name,
          backgroundColors: newTheme.backgroundColors,
          textColors: newTheme.textColors,
        });
      },
      setLockedColor: (color: LockedColorType) => {
        const { lockedColors } = get();
        const exists = lockedColors.some((lockedColor) => lockedColor.hex === color.hex);
        const newLockedColors =
          exists ?
            lockedColors.filter((lockedColor) => lockedColor.hex !== color.hex)
          : [...lockedColors, color];
        set({ lockedColors: newLockedColors });
      },
      replaceLockedColor: (oldColor: LockedColorType, newColor: LockedColorType) => {
        const { lockedColors } = get();
        const newLockedColors = lockedColors.map((lockedColor) =>
          lockedColor.hex === oldColor.hex ? newColor : lockedColor,
        );
        set({ lockedColors: newLockedColors });
      },
      resetLockedColors: () => {
        set({ lockedColors: [] });
      },
      buildCustomTheme: (theme: ThemeType) => {
        const { lockedColors } = get();
        const newBgColors = theme.backgroundColors.map((color, index) => {
          const lockedColor = lockedColors.find((lc) => lc.position === index);
          return lockedColor ? lockedColor.hex : color;
        });
        const newTextColors = theme.textColors.map((color, index) => {
          const lockedColor = lockedColors.find((lc) => lc.position === index);
          return lockedColor ? getTextColor(lockedColor.hex) : color;
        });
        return {
          name: "custom",
          backgroundColors: newBgColors,
          textColors: newTextColors,
        };
      },
    }),
    {
      name: "theme-storage",
      storage: createJSONStorage(getSSRSafeStorage),
    },
  ),
);
