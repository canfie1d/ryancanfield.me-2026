import { usePlayLocation } from "~/play/routing";
import { PageNames } from "~/data/themeConfig";
import { usePageContent } from "~/hooks/useSanityContent";
import { GAME_ROUTE_FOR_PAGE, type GamePageName } from "~/constants/gameRoutes";

export const usePageMeta = (pageName: PageNames) => {
  const { pathname } = usePlayLocation();
  const gameRoute = GAME_ROUTE_FOR_PAGE[pageName as GamePageName];
  const gameModeActive = gameRoute ? pathname === gameRoute : false;

  const { data: pageContent } = usePageContent(pageName);

  const title = pageContent?.title ?? "";
  const subtitle = pageContent?.subtitle ?? "";
  const icon = pageContent?.icon ?? "";
  const gameTitle = pageContent?.gameTitle ?? "";
  const gameSubtitle = pageContent?.gameSubtitle ?? "";
  const gameIcon = pageContent?.gameIcon ?? "";

  return {
    title: gameModeActive ? gameTitle : title,
    subtitle: gameModeActive ? gameSubtitle : subtitle,
    icon: gameModeActive ? gameIcon : icon,
  };
};
