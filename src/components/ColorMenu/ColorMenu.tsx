import { useState } from "react";
import classNames from "classnames";

import { useAchievementStore } from "~/stores/achievements";
import { useNotificationStore } from "~/stores/notification";
import { useUiStrings } from "~/hooks/useSanityContent";
import IconMenu from "~/components/IconMenu";
import ColorPicker from "~/components/ColorPicker";
import Button from "~/components/Button";
import styles from "./ColorMenu.module.scss";
import { useThemeStore } from "~/stores/theme";

const ColorMenu = ({
  index,
  extraPadded,
  backgroundColor,
  alignRight,
  hidden = false,
  vertical,
  collapsed,
  hideLabel,
  colorPickerLocation,
}: {
  index: number;
  backgroundColor: string;
  extraPadded?: boolean;
  colorPickerLocation: { top: number | string; left: number | string };
  alignRight?: boolean;
  hidden?: boolean;
  collapsed?: boolean;
  vertical?: boolean;
  hideLabel?: boolean;
  padded?: boolean;
}) => {
  const [colorPickerActive, setColorPickerActive] = useState(false);

  const hasAchievement = useAchievementStore((store) => store.hasAchievement);
  const addAchievement = useAchievementStore((store) => store.addAchievement);

  const lockedColors = useThemeStore((store) => store.lockedColors);
  const setLockedColor = useThemeStore((store) => store.setLockedColor);
  const addNotification = useNotificationStore((store) => store.addNotification);
  const { data: ui } = useUiStrings();
  const copyColor = () => {
    if (!hasAchievement("copy_pasta")) {
      addAchievement("copy_pasta");
    } else {
      addNotification({
        type: "alert",
        title: "",
        message: ui?.colorCopiedToast ?? "",
        icon: "copy",
      });
    }

    navigator.clipboard.writeText(backgroundColor);
  };

  const isLocked =
    lockedColors?.some((lockedColor) => lockedColor.hex === backgroundColor) ?? false;

  const actions = [
    {
      icon: "copy",
      label: ui?.colorCopy ?? "",
      onClick: copyColor,
    },
    {
      icon: isLocked ? "lock" : "unlock",
      label: ui?.colorLock ?? "Lock color",
      onClick: () => setLockedColor({ hex: backgroundColor, position: index }),
    },
    {
      icon: "eyedropper",
      label: ui?.colorChooseNew ?? "Choose new color",
      active: colorPickerActive,
      onClick: () => setColorPickerActive(true),
      testId: "color-picker-trigger",
    },
  ];

  return (
    <div
      className={classNames(
        styles.colorMenu,
        hidden && styles.colorMenuHidden,
        collapsed && styles.colorMenuCollapsed,
        alignRight && styles.colorMenuAlignRight,
        extraPadded && styles.colorMenuExtraPadded,
        isLocked && styles.colorMenuLocked,
      )}
    >
      <Button
        className={classNames(styles.colorMenuLabel, hideLabel && styles.colorMenuLabelHidden)}
        onClick={copyColor}
        variant="transparent"
      >
        {backgroundColor}
      </Button>
      <IconMenu
        vertical={vertical}
        justify="center"
        actions={actions}
      />
      {colorPickerActive && (
        <ColorPicker
          location={colorPickerLocation}
          onClose={() => setColorPickerActive(false)}
          backgroundColor={backgroundColor}
          active={colorPickerActive}
        />
      )}
    </div>
  );
};

export default ColorMenu;
