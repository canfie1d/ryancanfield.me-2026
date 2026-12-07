import { usePlayLocation } from "~/play/routing";
import { PageNames, pageNames } from "~/data/themeConfig";
import { isGameLanePath, previewTargetsUseGameUrls } from "~/constants/gameRoutes";
import { usePageMeta } from "~/hooks/usePageMeta";
import { useOrientation } from "~/hooks/useOrientation";
import PagePreviewLink from "./PagePreviewLink";
import ColorMenu from "~/components/ColorMenu";
import ScreenVineFrame from "~/components/ScreenVineFrame/ScreenVineFrame";
import styles from "./PagePreview.module.scss";
import { useGetColorsFromTheme } from "~/helpers/getColorsFromTheme";

const PagePreview = ({ pageName, hideAll }: { pageName: PageNames; hideAll?: boolean }) => {
  const orientation = useOrientation();
  const isPortrait = orientation === "portrait";
  const { pathname } = usePlayLocation();
  const metaData = usePageMeta(pageName);
  const gameModeActive = previewTargetsUseGameUrls(pathname);
  const indexOfPage = pageNames.indexOf(pageName);

  const { textColor, backgroundColor } = useGetColorsFromTheme(pageName);

  return (
    <aside
      aria-label={metaData.title || `Preview of ${pageName} page`}
      data-page={pageName}
      style={{
        color: textColor,
        backgroundColor: backgroundColor,
      }}
      className={styles.pagePreview}
    >
      {isGameLanePath(pathname) && (
        <ScreenVineFrame
          area={pageName}
          contained
        />
      )}
      {!hideAll && (
        <>
          <ColorMenu
            index={indexOfPage}
            hidden={gameModeActive}
            backgroundColor={backgroundColor}
            vertical={pathname !== "/" && !isPortrait}
            hideLabel={isPortrait}
            extraPadded={pathname === "/" && isPortrait}
            colorPickerLocation={
              !isPortrait ? { top: "200px", left: "-50px" }
              : pathname === "/" ?
                { top: "95px", left: "95px" }
              : { top: "60px", left: "95px" }
            } // @todo add html popover api
          />
          <PagePreviewLink
            textColor={textColor}
            metaData={metaData}
            pageName={pageName}
          />
        </>
      )}
    </aside>
  );
};

export default PagePreview;
