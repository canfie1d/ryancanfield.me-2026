import { BRANCH_STROKE, MIDRIB_STROKE } from "./constants";
import type { FoliageLeaf } from "./types";

export function FoliageLeaves({ leaves }: { leaves: FoliageLeaf[] }) {
  return (
    <>
      {leaves.map((l, i) => (
        <g key={i}>
          <path
            d={l.branchPath}
            stroke={BRANCH_STROKE}
            strokeWidth={2.5}
            fill="none"
            strokeLinecap="round"
          />
          <path
            d={l.leafPath}
            fill={l.fill}
          />
          <path
            d={`M ${l.stemTip[0]} ${l.stemTip[1]} L ${l.apex[0]} ${l.apex[1]}`}
            stroke={MIDRIB_STROKE}
            strokeWidth={1.2}
            fill="none"
            opacity={0.65}
          />
        </g>
      ))}
    </>
  );
}
