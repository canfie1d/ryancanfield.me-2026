import { type ChangeEventHandler, type MouseEventHandler, type ReactNode } from "react";
import { PlayLink, usePlayLocation } from "~/play/routing";
import classNames from "classnames";
import { useOrientation } from "~/hooks/useOrientation";
import Button from "~/components/Button";
import Icon from "~/components/Icon";
import { useUiStrings } from "~/hooks/useSanityContent";
import styles from "./IconMenu.module.scss";

const IconMenu = ({
  vertical,
  reverse,
  align,
  actions,
  justify,
}: {
  vertical?: boolean;
  reverse?: boolean;
  align?: "left" | "right";
  justify?: "start" | "end" | "center";
  actions: {
    icon?: string;
    iconNode?: ReactNode;
    label: string;
    href?: string;
    checked?: boolean;
    active?: boolean;
    disabled?: boolean;
    onClick?: MouseEventHandler;
    onChange?: ChangeEventHandler<HTMLInputElement>;
    target?: string;
    testId?: string;
  }[];
}) => {
  const isHome = usePlayLocation().pathname === "/";
  const isPortrait = useOrientation() === "portrait";
  const { data: ui } = useUiStrings();
  const ariaLockColor = ui?.ariaLockColor ?? "";

  const renderColumns = () => {
    return actions.map((action, i) => {
      return (
        <div
          key={i}
          className={classNames(
            styles.iconMenuAction,
            action.active && styles.iconMenuActionActive,
          )}
        >
          {action.href ?
            action.href.startsWith("http") ?
              <a
                href={action.href}
                aria-label={action.label}
                target={action.target || "_blank"}
                rel="noreferrer"
                className={classNames(
                  styles.iconMenuLink,
                  reverse && !isHome && !isPortrait && styles.iconMenuLinkHome,
                )}
                onClick={action.onClick ? action.onClick : undefined}
              >
                {action.iconNode ?? (
                  <Icon
                    name={action.icon ?? ""}
                    size="small"
                  />
                )}
              </a>
            : <PlayLink
                to={action.href as string}
                aria-label={action.label}
                target={action.target || "_self"}
                className={classNames(
                  styles.iconMenuLink,
                  reverse && !isHome && !isPortrait && styles.iconMenuLinkHome,
                )}
                onClick={action.onClick ? action.onClick : undefined}
              >
                {action.iconNode ?? (
                  <Icon
                    name={action.icon ?? ""}
                    size="small"
                  />
                )}
              </PlayLink>

          : action.onClick ?
            <Button
              onClick={action.onClick}
              variant="transparent"
              className={classNames(
                styles.iconMenuButton,
                reverse && !isHome && !isPortrait && styles.iconMenuButtonHome,
              )}
              ariaLabel={action.label}
              disabled={action.disabled}
              testId={action.testId}
            >
              {action.iconNode ?? (
                <Icon
                  name={action.icon ?? ""}
                  size="small"
                />
              )}
            </Button>
          : <label
              className={classNames(
                styles.iconMenuCheckbox,
                reverse && !isHome && !isPortrait && styles.iconMenuCheckboxHome,
              )}
            >
              <input
                id={`checkbox-${i + 1}`}
                type="checkbox"
                className="visually-hidden"
                checked={action.checked || false}
                aria-label={action.label || ariaLockColor}
                onChange={action.onChange}
                disabled={action.disabled}
              />
              <Icon
                name={action.checked ? "lock" : "unlock"}
                size="small"
              />
            </label>
          }
        </div>
      );
    });
  };
  return (
    <div
      className={classNames(
        styles.iconMenu,
        align === "left" && styles.iconMenuLeft,
        align === "right" && styles.iconMenuRight,
        justify === "start" && styles.iconMenuStart,
        justify === "end" && styles.iconMenuEnd,
        justify === "center" && styles.iconMenuCenter,
        reverse && styles.iconMenuReverse,
        vertical && styles.iconMenuVertical,
      )}
    >
      {renderColumns()}
    </div>
  );
};

export default IconMenu;
