export type FoliageLeaf = {
  branchPath: string;
  leafPath: string;
  stemTip: number[];
  apex: number[];
  fill: string;
};

export type FoliageCornerProps = {
  className: string;
  vineCut?: boolean;
};
