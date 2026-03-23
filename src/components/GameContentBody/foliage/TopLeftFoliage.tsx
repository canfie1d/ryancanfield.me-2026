import { useMemo } from "react";
import { useLocation } from "@tanstack/react-router";
import { getFoliageVariant } from "~/helpers/foliageVariant";
import { TL_FOLIAGE } from "~/data/foliageConfig";
import { FoliageLeaves } from "./FoliageLeaves";
import { segmentCutStyle, VINE_STROKE } from "./constants";
import type { FoliageCornerProps } from "./types";

export const TopLeftFoliage = ({ className, vineCut = false }: FoliageCornerProps) => {
  const { pathname } = useLocation();
  const variant = useMemo(() => getFoliageVariant(pathname, "tl"), [pathname]);
  const leaves = useMemo(
    () => TL_FOLIAGE.getLeaves(variant.locationIndex, variant.stemLengthIndex, variant.leafCount),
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
          d="M 28 -5 C 33 28 22 58 28 92 C 34 126 21 155 26 192"
          stroke={VINE_STROKE}
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M -5 28 C 28 33 58 22 92 28 C 126 34 155 21 192 26"
          stroke={VINE_STROKE}
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      <g style={cut1 ? segmentCutStyle : undefined}>
        <FoliageLeaves leaves={leaves} />
        <path
          d="M 40 22 C 47 17 52 21 48 28 C 44 35 35 31 38 24"
          stroke="#2d5c32"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 22 40 C 17 47 21 52 28 48 C 35 44 31 35 24 38"
          stroke="#2d5c32"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 26 192 C 22 204 28 212 24 222"
          stroke="#2d5c32"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          opacity={0.65}
        />
        <path
          d="M 192 26 C 204 22 212 28 222 24"
          stroke="#2d5c32"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          opacity={0.65}
        />
        <circle
          cx="14"
          cy="14"
          r="20"
          fill="#3a683a"
          opacity={0.52}
        />
        <circle
          cx="26"
          cy="8"
          r="15"
          fill="#3a683a"
          opacity={0.58}
        />
        <circle
          cx="8"
          cy="26"
          r="15"
          fill="#3a683a"
          opacity={0.58}
        />
        <circle
          cx="33"
          cy="17"
          r="11"
          fill="#4e824e"
          opacity={0.62}
        />
        <circle
          cx="17"
          cy="33"
          r="11"
          fill="#4e824e"
          opacity={0.62}
        />
        <circle
          cx="40"
          cy="8"
          r="9"
          fill="#4e824e"
          opacity={0.58}
        />
        <circle
          cx="8"
          cy="40"
          r="9"
          fill="#4e824e"
          opacity={0.58}
        />
        <circle
          cx="24"
          cy="24"
          r="10"
          fill="#2a4e2a"
          opacity={0.68}
        />
        <circle
          cx="36"
          cy="28"
          r="7"
          fill="#659865"
          opacity={0.6}
        />
        <circle
          cx="28"
          cy="36"
          r="7"
          fill="#659865"
          opacity={0.6}
        />
        <circle
          cx="43"
          cy="16"
          r="6"
          fill="#78ae78"
          opacity={0.52}
        />
        <circle
          cx="16"
          cy="43"
          r="6"
          fill="#78ae78"
          opacity={0.52}
        />
        <circle
          cx="44"
          cy="30"
          r="5"
          fill="#659865"
          opacity={0.48}
        />
        <circle
          cx="30"
          cy="44"
          r="5"
          fill="#659865"
          opacity={0.48}
        />
        <circle
          cx="48"
          cy="20"
          r="4"
          fill="#78ae78"
          opacity={0.45}
        />
        <circle
          cx="20"
          cy="48"
          r="4"
          fill="#78ae78"
          opacity={0.45}
        />
      </g>
    </svg>
  );
};
