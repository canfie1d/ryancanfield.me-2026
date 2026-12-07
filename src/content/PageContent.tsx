import { type ReactNode, useRef, useEffect } from "react";
import classNames from "classnames";
import { usePlayLocation } from "~/play/routing";
import { useOrientation } from "~/hooks/useOrientation";
import { usePageScrollStore } from "~/stores/scroll";
import { corePages, pagesUsingThemeColor, PageNames, pageNames } from "~/data/themeConfig";
import ColorMenu from "~/components/ColorMenu";
import Icon from "~/components/Icon";
import Text from "~/components/Text";
import styles from "./PageContent.module.scss";
import { useGetColorsFromTheme } from "~/helpers/getColorsFromTheme";
import { toRoman } from "~/helpers/toRoman";
import { GAME_ROUTE_FOR_PAGE, type GamePageName } from "~/constants/gameRoutes";

const SCROLL_COLLAPSE_THRESHOLD = 40;

const PageContent = ({
  header,
  pageName,
  children,
}: {
  header: {
    meta: ReactNode | string;
    title: string;
    subtitle?: string;
    icon?: string;
  };
  pageName: PageNames;
  children: ReactNode;
}) => {
  const ref = useRef<HTMLElement | null>(null);
  const ignoreNextScrollRef = useRef(false);

  const setRef = (node: HTMLElement | null) => {
    ref.current = node;
  };
  const { pathname } = usePlayLocation();
  const gameRoute = GAME_ROUTE_FOR_PAGE[pageName as GamePageName];
  const gameModeActive = gameRoute ? pathname === gameRoute : false;
  const orientation = useOrientation();
  const isPortrait = orientation === "portrait";
  const { textColor, backgroundColor } = useGetColorsFromTheme(pageName);
  const setScrolled = usePageScrollStore((store) => store.setScrolled);
  const indexOfPage = pageNames.indexOf(pageName);

  useEffect(() => {
    const scrollContainer = ref.current;
    if (!scrollContainer) return;

    const checkScrolled = () => {
      const scrollTop = scrollContainer.scrollTop;
      const newScrolled = scrollTop > SCROLL_COLLAPSE_THRESHOLD;
      const currentScrolled = usePageScrollStore.getState().scrolled;

      if (ignoreNextScrollRef.current && !newScrolled) {
        ignoreNextScrollRef.current = false;
        return;
      }

      if (newScrolled && !currentScrolled) {
        ignoreNextScrollRef.current = true;
      }

      setScrolled(newScrolled);
    };

    checkScrolled();
    scrollContainer.addEventListener("scroll", checkScrolled, { passive: true });
    return () => scrollContainer.removeEventListener("scroll", checkScrolled);
  }, [setScrolled]);

  return (
    <main
      ref={setRef}
      style={{
        color: textColor,
        backgroundColor: backgroundColor,
      }}
      className={classNames(styles.main)}
    >
      <div className={styles.pageContentWrapper}>
        <div className={styles.content}>
          <div
            className={classNames(styles.contentMeta, {
              [styles.contentMetaRoman]:
                gameModeActive &&
                typeof header.meta === "string" &&
                corePages.includes(pageName as (typeof corePages)[number]),
            })}
          >
            <Text
              as="span"
              color={textColor}
            >
              {(
                gameModeActive &&
                typeof header.meta === "string" &&
                corePages.includes(pageName as (typeof corePages)[number])
              ) ?
                toRoman(indexOfPage + 1)
              : header.meta}
            </Text>
            {pagesUsingThemeColor.includes(pageName as string) && (
              <ColorMenu
                index={indexOfPage}
                hidden={gameModeActive}
                backgroundColor={backgroundColor}
                colorPickerLocation={{ top: "25px", left: "-210px" }}
                hideLabel={isPortrait}
                vertical={!isPortrait}
                collapsed
                alignRight
              />
            )}
          </div>

          <div className={styles.contentHeader}>
            {header.icon && (
              <Icon
                name={header.icon}
                size="large"
              />
            )}
            <h1>{header.title}</h1>
            <h2>{header.subtitle}</h2>
          </div>
          {children}
        </div>
      </div>
    </main>
  );
};

export default PageContent;
