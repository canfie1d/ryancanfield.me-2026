import { useMemo } from "react";
import { usePlayLocation } from "~/play/routing";
import { getFoliageVariant } from "~/helpers/foliageVariant";
import { TR_FOLIAGE } from "~/data/foliageConfig";
import { FoliageLeaves } from "./FoliageLeaves";
import { segmentCutStyle, VINE_STROKE } from "./constants";
import type { FoliageCornerProps } from "./types";

export const TopRightFoliage = ({ className, vineCut = false }: FoliageCornerProps) => {
  const { pathname } = usePlayLocation();
  const variant = useMemo(() => getFoliageVariant(pathname, "tr"), [pathname]);
  const leaves = useMemo(
    () => TR_FOLIAGE.getLeaves(variant.locationIndex, variant.stemLengthIndex, variant.leafCount),
    [variant],
  );
  const cut0 = vineCut;
  const cut1 = vineCut;

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      overflow="visible"
    >
      <g style={cut0 ? segmentCutStyle : undefined}>
        <path
          d="M 172 -5 C 167 28 178 58 172 92 C 166 126 179 155 174 192"
          stroke={VINE_STROKE}
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 205 28 C 172 33 142 22 108 28 C 74 34 45 21 8 26"
          stroke={VINE_STROKE}
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      <g style={cut1 ? segmentCutStyle : undefined}>
        <FoliageLeaves leaves={leaves} />
        <path
          d="M 162 20 C 156 14 150 18 154 25 C 158 32 166 29 162 20"
          stroke="#2d5c32"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 174 192 C 178 205 172 216 177 228"
          stroke="#2d5c32"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          opacity={0.65}
        />
        <path
          d="M 8 26 C -3 22 -9 27 -16 23"
          stroke="#2d5c32"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          opacity={0.65}
        />
        <circle
          cx="186"
          cy="14"
          r="16"
          fill="#3a683a"
          opacity={0.52}
        />
        <circle
          cx="174"
          cy="8"
          r="12"
          fill="#3a683a"
          opacity={0.58}
        />
        <circle
          cx="192"
          cy="26"
          r="12"
          fill="#3a683a"
          opacity={0.55}
        />
        <circle
          cx="180"
          cy="22"
          r="9"
          fill="#4e824e"
          opacity={0.62}
        />
        <circle
          cx="192"
          cy="36"
          r="8"
          fill="#4e824e"
          opacity={0.58}
        />
        <circle
          cx="170"
          cy="18"
          r="9"
          fill="#2a4e2a"
          opacity={0.65}
        />
        <circle
          cx="184"
          cy="32"
          r="6"
          fill="#659865"
          opacity={0.58}
        />
        <circle
          cx="194"
          cy="20"
          r="5"
          fill="#78ae78"
          opacity={0.52}
        />
        <circle
          cx="166"
          cy="28"
          r="5"
          fill="#659865"
          opacity={0.5}
        />
        <circle
          cx="196"
          cy="32"
          r="4"
          fill="#78ae78"
          opacity={0.45}
        />
      </g>
    </svg>
  );
};
