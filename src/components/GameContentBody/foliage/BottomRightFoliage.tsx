import { useMemo } from "react";
import { useLocation } from "@tanstack/react-router";
import { getFoliageVariant } from "~/helpers/foliageVariant";
import { BR_FOLIAGE } from "~/data/foliageConfig";
import { FoliageLeaves } from "./FoliageLeaves";
import { BRANCH_STROKE, segmentCutStyle, VINE_STROKE } from "./constants";
import type { FoliageCornerProps } from "./types";

export const BottomRightFoliage = ({ className, vineCut = false }: FoliageCornerProps) => {
  const { pathname } = useLocation();
  const variant = useMemo(() => getFoliageVariant(pathname, "br"), [pathname]);
  const leaves = useMemo(
    () => BR_FOLIAGE.getLeaves(variant.locationIndex, variant.stemLengthIndex, variant.leafCount),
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
          d="M 172 205 C 167 172 178 140 171 105 C 164 70 178 40 172 8"
          stroke={VINE_STROKE}
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 205 172 C 172 167 140 178 105 171 C 70 164 40 178 8 172"
          stroke={VINE_STROKE}
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      <g style={cut1 ? segmentCutStyle : undefined}>
        <FoliageLeaves leaves={leaves} />
        <path
          d="M 162 180 C 168 175 175 179 172 186 C 169 193 161 190 162 182"
          stroke="#2d5c32"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 172 8 C 168 -4 174 -15 170 -28"
          stroke="#2d5c32"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          opacity={0.65}
        />
        <path
          d="M 8 172 C -4 168 -15 174 -28 170"
          stroke={BRANCH_STROKE}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          opacity={0.65}
        />
        <circle
          cx="186"
          cy="186"
          r="16"
          fill="#3a683a"
          opacity={0.48}
        />
        <circle
          cx="174"
          cy="192"
          r="11"
          fill="#3a683a"
          opacity={0.54}
        />
        <circle
          cx="192"
          cy="174"
          r="11"
          fill="#3a683a"
          opacity={0.52}
        />
        <circle
          cx="180"
          cy="180"
          r="10"
          fill="#2a4e2a"
          opacity={0.62}
        />
        <circle
          cx="190"
          cy="168"
          r="7"
          fill="#4e824e"
          opacity={0.56}
        />
        <circle
          cx="168"
          cy="190"
          r="7"
          fill="#4e824e"
          opacity={0.54}
        />
        <circle
          cx="186"
          cy="196"
          r="6"
          fill="#659865"
          opacity={0.5}
        />
        <circle
          cx="196"
          cy="186"
          r="5"
          fill="#78ae78"
          opacity={0.46}
        />
        <circle
          cx="174"
          cy="182"
          r="5"
          fill="#659865"
          opacity={0.48}
        />
        <circle
          cx="184"
          cy="175"
          r="4"
          fill="#78ae78"
          opacity={0.43}
        />
      </g>
    </svg>
  );
};
