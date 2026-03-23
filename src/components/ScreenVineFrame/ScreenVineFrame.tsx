import { useGameStore, type VineArea } from "~/stores/game";
import { useThemeStore } from "~/stores/theme";
import { useInventoryStore } from "~/stores/inventory";
import classNames from "classnames";
import {
  TopLeftFoliage,
  TopRightFoliage,
  BottomLeftFoliage,
  BottomRightFoliage,
} from "~/components/GameContentBody/GameContentBody";
import styles from "./ScreenVineFrame.module.scss";

type ScreenVineFrameProps = {
  area: VineArea;
  contained?: boolean;
};

const CORNERS = [
  { key: "tl", styleKey: "cutZoneTopLeft" },
  { key: "tr", styleKey: "cutZoneTopRight" },
  { key: "bl", styleKey: "cutZoneBottomLeft" },
  { key: "br", styleKey: "cutZoneBottomRight" },
] as const;

const ScreenVineFrame = ({ area, contained = false }: ScreenVineFrameProps) => {
  const themeName = useThemeStore((store) => store.name);
  const hasSword = useInventoryStore((store) => store.hasItem("sword"));
  const vineCut = useGameStore((store) => store.vineCut[area]);
  const markVineCut = useGameStore((store) => store.markVineCut);
  const cuttingActive = themeName === "eryndor" && hasSword;

  if (!cuttingActive || vineCut) return null;

  const handleCutZoneInteraction = () => {
    markVineCut(area);
  };

  return (
    <div
      className={classNames(styles.frame, contained && styles.frameContained)}
      aria-hidden="true"
    >
      <TopLeftFoliage
        className={classNames(styles.foliage, styles.foliageTopLeft)}
        vineCut={false}
      />
      <TopRightFoliage
        className={classNames(styles.foliage, styles.foliageTopRight)}
        vineCut={false}
      />
      <BottomLeftFoliage
        className={classNames(styles.foliage, styles.foliageBottomLeft)}
        vineCut={false}
      />
      <BottomRightFoliage
        className={classNames(styles.foliage, styles.foliageBottomRight)}
        vineCut={false}
      />
      {CORNERS.map(({ key, styleKey }) => (
        <div
          key={key}
          className={classNames(styles.cutZone, styles[styleKey])}
          onMouseEnter={handleCutZoneInteraction}
          onClick={handleCutZoneInteraction}
          aria-hidden
        />
      ))}
    </div>
  );
};

export default ScreenVineFrame;
