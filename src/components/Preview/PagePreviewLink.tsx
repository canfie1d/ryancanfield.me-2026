import { PlayLink, usePlayLocation } from "~/play/routing";
import Loader from "~/components/Loader";
import Icon from "~/components/Icon";
import Text from "~/components/Text";
import styles from "./PagePreviewLink.module.scss";
import { useGameStore, type VineArea } from "~/stores/game";
import {
  GAME_ROUTE_FOR_PAGE,
  previewTargetsUseGameUrls,
  type GamePageName,
} from "~/constants/gameRoutes";

const PagePreviewLink = ({
  pageName,
  metaData,
  textColor,
}: {
  pageName: string;
  metaData: { title: string; icon: string };
  textColor: string;
}) => {
  const { pathname } = usePlayLocation();
  const vineCut = useGameStore((store) => store.vineCut[pageName as VineArea]);
  const markVineCut = useGameStore((store) => store.markVineCut);

  const gameRoute = GAME_ROUTE_FOR_PAGE[pageName as GamePageName];
  const useGameUrls = previewTargetsUseGameUrls(pathname);
  const gameModeActive = useGameUrls;

  const handleClick = (e: React.MouseEvent) => {
    if (useGameUrls && !vineCut) {
      e.preventDefault();
      markVineCut(pageName as VineArea);
    }
  };

  const to = (gameModeActive && gameRoute ? gameRoute : `/${pageName}`) as string;

  return (
    <PlayLink
      className={styles.pagePreviewLink}
      to={to}
      viewTransition={gameModeActive && !!gameRoute}
      onClick={handleClick}
      aria-label={`Go to ${metaData.title || pageName} page`}
    >
      <div className={styles.previewContent}>
        {pageName === "eryndor" ?
          <Loader />
        : <div className={styles.previewContentBody}>
            <Icon name={metaData.icon} />
            {!gameModeActive && <Text color={textColor}>{metaData.title}</Text>}
          </div>
        }
      </div>
    </PlayLink>
  );
};

export default PagePreviewLink;
