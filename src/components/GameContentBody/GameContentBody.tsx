import { useLocation } from "@tanstack/react-router";
import type { ReactNode } from "react";
import classNames from "classnames";
import { pageForGameRoute } from "~/constants/gameRoutes";
import { useGameStore, type VineArea } from "~/stores/game";
import { useThemeStore } from "~/stores/theme";
import { useInventoryStore } from "~/stores/inventory";
import { BottomLeftFoliage, BottomRightFoliage, TopLeftFoliage, TopRightFoliage } from "./foliage";
import styles from "./GameContentBody.module.scss";

export { BottomLeftFoliage, BottomRightFoliage, TopLeftFoliage, TopRightFoliage };

function pathnameToVineArea(pathname: string): VineArea | null {
  const core = pageForGameRoute(pathname);
  if (core) return core;
  if (pathname === "/eryndor" || pathname === "/6374" || pathname === "/⓺⓷⓻⓸") return "eryndor";
  return null;
}

const PARCHMENT_CORNERS = [
  { styleKey: "cutZoneTopLeft", segmentIds: ["tl-0", "tl-1"] },
  { styleKey: "cutZoneTopRight", segmentIds: ["tr-0", "tr-1"] },
  { styleKey: "cutZoneBottomLeft", segmentIds: ["bl-0", "bl-1"] },
  { styleKey: "cutZoneBottomRight", segmentIds: ["br-0", "br-1"] },
] as const;

interface GameContentBodyProps {
  children: ReactNode;
}

const GameContentBody = ({ children }: GameContentBodyProps) => {
  const { pathname } = useLocation();
  const themeName = useThemeStore((store) => store.name);
  const hasSword = useInventoryStore((store) => store.hasItem("sword"));
  const area = pathnameToVineArea(pathname);
  const vineCut = useGameStore((store) => (area ? store.vineCut[area] : false));
  const markVineCut = useGameStore((store) => store.markVineCut);
  const cuttingActive = themeName === "eryndor" && hasSword && area !== null;

  const handleCutZoneInteraction = () => {
    if (cuttingActive && area) markVineCut(area);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.parchment}>
        {cuttingActive &&
          PARCHMENT_CORNERS.flatMap(({ styleKey, segmentIds }) =>
            segmentIds.map((segId, i) => (
              <div
                key={segId}
                className={classNames(
                  styles.cutZone,
                  styles[`${styleKey}${i}` as keyof typeof styles],
                )}
                onMouseEnter={handleCutZoneInteraction}
                onClick={handleCutZoneInteraction}
                aria-hidden
              />
            )),
          )}
        <TopLeftFoliage
          className={`${styles.foliage} ${styles.foliageTopLeft}`}
          vineCut={vineCut}
        />
        <TopRightFoliage
          className={`${styles.foliage} ${styles.foliageTopRight}`}
          vineCut={vineCut}
        />
        <BottomLeftFoliage
          className={`${styles.foliage} ${styles.foliageBottomLeft}`}
          vineCut={vineCut}
        />
        <BottomRightFoliage
          className={`${styles.foliage} ${styles.foliageBottomRight}`}
          vineCut={vineCut}
        />
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
};

export default GameContentBody;
