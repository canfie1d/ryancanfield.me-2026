import { useMemo } from "react";
import { usePlayLocation } from "~/play/routing";
import { getFoliageVariant } from "~/helpers/foliageVariant";
import { BL_FOLIAGE } from "~/data/foliageConfig";
import { FoliageLeaves } from "./FoliageLeaves";
import { segmentCutStyle, VINE_STROKE } from "./constants";
import type { FoliageCornerProps } from "./types";

export const BottomLeftFoliage = ({ className, vineCut = false }: FoliageCornerProps) => {
  const { pathname } = usePlayLocation();
  const variant = useMemo(() => getFoliageVariant(pathname, "bl"), [pathname]);
  const leaves = useMemo(
    () => BL_FOLIAGE.getLeaves(variant.locationIndex, variant.stemLengthIndex, variant.leafCount),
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
          d="M 28 205 C 33 172 22 142 28 108 C 34 74 21 45 26 8"
          stroke={VINE_STROKE}
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M -5 172 C 28 167 58 178 92 172 C 126 166 155 179 192 174"
          stroke={VINE_STROKE}
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      <g style={cut1 ? segmentCutStyle : undefined}>
        <FoliageLeaves leaves={leaves} />
        <path
          d="M 28 8 C 22 2 16 6 20 13 C 24 20 32 17 28 10"
          stroke="#2d5c32"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 40 168 C 34 162 28 166 32 173 C 36 180 44 177 40 168"
          stroke="#2d5c32"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 162 175 C 169 169 175 173 171 180 C 167 187 159 184 162 175"
          stroke="#2d5c32"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 26 8 C 22 -3 27 -11 23 -22"
          stroke="#2d5c32"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          opacity={0.65}
        />
        <path
          d="M 192 174 C 203 170 211 175 222 171"
          stroke="#2d5c32"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          opacity={0.65}
        />
        <circle
          cx="14"
          cy="186"
          r="22"
          fill="#3a683a"
          opacity={0.55}
        />
        <circle
          cx="26"
          cy="192"
          r="16"
          fill="#3a683a"
          opacity={0.6}
        />
        <circle
          cx="8"
          cy="174"
          r="15"
          fill="#3a683a"
          opacity={0.58}
        />
        <circle
          cx="34"
          cy="182"
          r="13"
          fill="#4e824e"
          opacity={0.64}
        />
        <circle
          cx="18"
          cy="167"
          r="11"
          fill="#4e824e"
          opacity={0.62}
        />
        <circle
          cx="42"
          cy="192"
          r="10"
          fill="#4e824e"
          opacity={0.6}
        />
        <circle
          cx="8"
          cy="160"
          r="9"
          fill="#4e824e"
          opacity={0.58}
        />
        <circle
          cx="24"
          cy="176"
          r="12"
          fill="#2a4e2a"
          opacity={0.7}
        />
        <circle
          cx="38"
          cy="168"
          r="7"
          fill="#659865"
          opacity={0.62}
        />
        <circle
          cx="28"
          cy="162"
          r="7"
          fill="#659865"
          opacity={0.6}
        />
        <circle
          cx="44"
          cy="180"
          r="6"
          fill="#78ae78"
          opacity={0.54}
        />
        <circle
          cx="12"
          cy="154"
          r="6"
          fill="#78ae78"
          opacity={0.52}
        />
        <circle
          cx="48"
          cy="168"
          r="5"
          fill="#659865"
          opacity={0.5}
        />
        <circle
          cx="36"
          cy="156"
          r="5"
          fill="#659865"
          opacity={0.5}
        />
        <circle
          cx="50"
          cy="182"
          r="4"
          fill="#78ae78"
          opacity={0.46}
        />
        <circle
          cx="16"
          cy="148"
          r="4"
          fill="#78ae78"
          opacity={0.45}
        />
        <circle
          cx="52"
          cy="195"
          r="4"
          fill="#659865"
          opacity={0.48}
        />
      </g>
    </svg>
  );
};
