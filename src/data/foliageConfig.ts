/**
 * Foliage leaf config: 3 location options, 3 stem lengths, 4–8 leaves per corner.
 * Each leaf: stemTip (where branch meets leaf), apex (pointed end).
 */

export type LeafDef = {
  stemTip: [number, number]
  apex: [number, number]
  branchPath: string
  fill: string
}

/** Build pointed leaf path from stem and apex. Width 2x for larger leaves. */
export function buildLeafPath(stem: [number, number], apex: [number, number]): string {
  const [sx, sy] = stem
  const [ax, ay] = apex
  const dx = ax - sx
  const dy = ay - sy
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const perpX = (-dy / len) * 0.7 * len
  const perpY = (dx / len) * 0.7 * len
  const c2x = ax - dx * 0.12
  const c2y = ay - dy * 0.12
  const c3x = ax - dx * 0.12
  const c3y = ay - dy * 0.12
  const c1x = sx + perpX
  const c1y = sy + perpY
  const c4x = sx - perpX
  const c4y = sy - perpY
  return `M ${sx} ${sy} C ${c1x} ${c1y} ${c2x} ${c2y} ${ax} ${ay} C ${c3x} ${c3y} ${c4x} ${c4y} ${sx} ${sy}`
}

function applyOffset(
  stem: [number, number],
  apex: [number, number],
  offset: [number, number],
): { stem: [number, number]; apex: [number, number] } {
  return {
    stem: [stem[0] + offset[0], stem[1] + offset[1]],
    apex: [apex[0] + offset[0], apex[1] + offset[1]],
  }
}

function offsetPath(path: string, dx: number, dy: number): string {
  return path.replace(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g, (_, a, b) =>
    `${Number(a) + dx} ${Number(b) + dy}`,
  )
}

const STEM_OFFSETS: [number, number][] = [
  [-6, -6],
  [0, 0],
  [6, 6],
]

// ─── TOP-LEFT ─────────────────────────────────────────────────────────────────

const TL_LOCATIONS: LeafDef[][] = [
  [
    { stemTip: [62, 10], apex: [94, 24], branchPath: 'M 28 36 C 36 24 48 16 62 10', fill: '#4e8a54' },
    { stemTip: [62, 76], apex: [82, 88], branchPath: 'M 28 80 C 44 70 56 72 62 76', fill: '#3d7244' },
    { stemTip: [54, 122], apex: [76, 134], branchPath: 'M 26 134 C 36 126 48 124 54 122', fill: '#4e8a54' },
    { stemTip: [22, 72], apex: [24, 100], branchPath: 'M 48 28 C 38 42 30 58 22 72', fill: '#3d7244' },
    { stemTip: [96, 66], apex: [118, 80], branchPath: 'M 104 24 C 116 22 112 48 96 66', fill: '#4e8a54' },
    { stemTip: [156, 56], apex: [162, 80], branchPath: 'M 158 26 C 160 38 158 48 156 56', fill: '#3d7244' },
    { stemTip: [50, 20], apex: [32, 28], branchPath: 'M 28 20 C 32 12 36 16 50 20', fill: '#60a464' },
    { stemTip: [78, 14], apex: [62, 22], branchPath: 'M 48 14 C 58 8 68 10 78 14', fill: '#60a464' },
  ],
  [
    { stemTip: [58, 14], apex: [88, 30], branchPath: 'M 28 36 C 36 26 46 18 58 14', fill: '#4e8a54' },
    { stemTip: [66, 72], apex: [84, 84], branchPath: 'M 28 80 C 44 72 56 74 66 72', fill: '#3d7244' },
    { stemTip: [50, 126], apex: [72, 138], branchPath: 'M 26 134 C 34 128 44 126 50 126', fill: '#4e8a54' },
    { stemTip: [26, 68], apex: [28, 96], branchPath: 'M 48 28 C 40 36 32 52 26 68', fill: '#3d7244' },
    { stemTip: [92, 70], apex: [114, 84], branchPath: 'M 104 24 C 114 28 108 52 92 70', fill: '#4e8a54' },
    { stemTip: [152, 60], apex: [158, 84], branchPath: 'M 158 26 C 160 40 156 52 152 60', fill: '#3d7244' },
    { stemTip: [46, 24], apex: [30, 32], branchPath: 'M 28 24 C 34 18 40 20 46 24', fill: '#60a464' },
    { stemTip: [72, 18], apex: [58, 26], branchPath: 'M 48 18 C 58 14 66 16 72 18', fill: '#60a464' },
  ],
  [
    { stemTip: [66, 8], apex: [96, 22], branchPath: 'M 28 36 C 38 22 52 14 66 8', fill: '#4e8a54' },
    { stemTip: [58, 80], apex: [78, 92], branchPath: 'M 28 80 C 42 68 52 76 58 80', fill: '#3d7244' },
    { stemTip: [58, 118], apex: [78, 130], branchPath: 'M 26 134 C 38 128 50 122 58 118', fill: '#4e8a54' },
    { stemTip: [20, 76], apex: [22, 104], branchPath: 'M 48 28 C 36 40 26 58 20 76', fill: '#3d7244' },
    { stemTip: [100, 62], apex: [122, 76], branchPath: 'M 104 24 C 116 20 114 46 100 62', fill: '#4e8a54' },
    { stemTip: [154, 52], apex: [160, 76], branchPath: 'M 158 26 C 162 36 158 46 154 52', fill: '#3d7244' },
    { stemTip: [54, 16], apex: [36, 24], branchPath: 'M 28 16 C 38 10 48 12 54 16', fill: '#60a464' },
    { stemTip: [82, 10], apex: [66, 18], branchPath: 'M 48 10 C 62 6 74 8 82 10', fill: '#60a464' },
  ],
]

export const TL_FOLIAGE = {
  locations: TL_LOCATIONS,
  stemOffsets: STEM_OFFSETS,
  getLeaves: (locIdx: number, stemIdx: number, leafCount: number) => {
    const offset = STEM_OFFSETS[stemIdx]
    const pool = TL_LOCATIONS[locIdx]
    const count = Math.min(Math.max(leafCount, 4), 8)
    return pool.slice(0, count).map((l) => {
      const { stem, apex } = applyOffset(l.stemTip, l.apex, offset)
      return {
        ...l,
        stemTip: stem,
        apex,
        branchPath: offsetPath(l.branchPath, offset[0], offset[1]),
        leafPath: buildLeafPath(stem, apex),
      }
    })
  },
}

// ─── TOP-RIGHT ──────────────────────────────────────────────────────────────

const TR_LOCATIONS: LeafDef[][] = [
  [
    { stemTip: [116, 74], apex: [92, 92], branchPath: 'M 172 62 C 152 46 136 54 116 74', fill: '#4e8a54' },
    { stemTip: [128, 136], apex: [104, 154], branchPath: 'M 174 140 C 156 136 142 142 128 136', fill: '#3d7244' },
    { stemTip: [168, 66], apex: [164, 92], branchPath: 'M 158 28 C 162 42 164 54 168 66', fill: '#3d7244' },
    { stemTip: [26, -8], apex: [2, 12], branchPath: 'M 46 26 C 40 14 34 2 26 -8', fill: '#4e8a54' },
    { stemTip: [118, 68], apex: [138, 80], branchPath: 'M 122 24 C 134 22 132 52 118 68', fill: '#4e8a54' },
    { stemTip: [112, 74], apex: [90, 92], branchPath: 'M 82 28 C 80 46 88 60 112 74', fill: '#3d7244' },
    { stemTip: [156, 16], apex: [172, 22], branchPath: 'M 158 16 C 164 10 170 14 156 16', fill: '#60a464' },
    { stemTip: [135, 18], apex: [151, 24], branchPath: 'M 122 18 C 130 12 138 14 135 18', fill: '#60a464' },
  ],
  [
    { stemTip: [112, 78], apex: [88, 96], branchPath: 'M 172 62 C 154 48 138 56 112 78', fill: '#4e8a54' },
    { stemTip: [124, 132], apex: [100, 150], branchPath: 'M 174 140 C 158 134 144 138 124 132', fill: '#3d7244' },
    { stemTip: [164, 70], apex: [160, 96], branchPath: 'M 158 28 C 162 44 166 58 164 70', fill: '#3d7244' },
    { stemTip: [24, -4], apex: [0, 14], branchPath: 'M 46 26 C 38 14 30 2 24 -4', fill: '#4e8a54' },
    { stemTip: [114, 72], apex: [134, 84], branchPath: 'M 122 24 C 132 26 128 50 114 72', fill: '#4e8a54' },
    { stemTip: [108, 78], apex: [86, 96], branchPath: 'M 82 28 C 78 48 86 62 108 78', fill: '#3d7244' },
    { stemTip: [152, 20], apex: [168, 26], branchPath: 'M 158 20 C 164 14 170 18 152 20', fill: '#60a464' },
    { stemTip: [130, 22], apex: [146, 28], branchPath: 'M 122 22 C 128 16 136 18 130 22', fill: '#60a464' },
  ],
  [
    { stemTip: [120, 70], apex: [96, 88], branchPath: 'M 172 62 C 148 50 132 58 120 70', fill: '#4e8a54' },
    { stemTip: [132, 140], apex: [108, 158], branchPath: 'M 174 140 C 152 136 136 144 132 140', fill: '#3d7244' },
    { stemTip: [172, 62], apex: [168, 88], branchPath: 'M 158 28 C 164 40 170 54 172 62', fill: '#3d7244' },
    { stemTip: [28, -12], apex: [4, 8], branchPath: 'M 46 26 C 42 12 36 -2 28 -12', fill: '#4e8a54' },
    { stemTip: [122, 64], apex: [142, 76], branchPath: 'M 122 24 C 136 20 134 48 122 64', fill: '#4e8a54' },
    { stemTip: [116, 70], apex: [94, 88], branchPath: 'M 82 28 C 76 50 84 64 116 70', fill: '#3d7244' },
    { stemTip: [160, 14], apex: [176, 20], branchPath: 'M 158 14 C 166 8 172 12 160 14', fill: '#60a464' },
    { stemTip: [138, 16], apex: [154, 22], branchPath: 'M 122 16 C 132 10 140 12 138 16', fill: '#60a464' },
  ],
]

export const TR_FOLIAGE = {
  locations: TR_LOCATIONS,
  stemOffsets: STEM_OFFSETS,
  getLeaves: (locIdx: number, stemIdx: number, leafCount: number) => {
    const offset = STEM_OFFSETS[stemIdx]
    const pool = TR_LOCATIONS[locIdx]
    const count = Math.min(Math.max(leafCount, 4), 8)
    return pool.slice(0, count).map((l) => {
      const { stem, apex } = applyOffset(l.stemTip, l.apex, offset)
      return {
        ...l,
        stemTip: stem,
        apex,
        branchPath: offsetPath(l.branchPath, offset[0], offset[1]),
        leafPath: buildLeafPath(stem, apex),
      }
    })
  },
}

// ─── BOTTOM-LEFT ─────────────────────────────────────────────────────────────

const BL_LOCATIONS: LeafDef[][] = [
  [
    { stemTip: [72, 156], apex: [98, 170], branchPath: 'M 28 148 C 44 144 60 148 72 156', fill: '#3d7244' },
    { stemTip: [62, 78], apex: [90, 92], branchPath: 'M 28 104 C 44 90 56 84 62 78', fill: '#4e8a54' },
    { stemTip: [68, 44], apex: [94, 60], branchPath: 'M 26 65 C 38 58 54 52 68 44', fill: '#3d7244' },
    { stemTip: [44, 102], apex: [46, 78], branchPath: 'M 64 172 C 54 146 60 118 44 102', fill: '#3d7244' },
    { stemTip: [70, 16], apex: [96, 30], branchPath: 'M 28 30 C 40 24 56 22 70 16', fill: '#4e8a54' },
    { stemTip: [168, 108], apex: [184, 84], branchPath: 'M 150 174 C 144 148 154 118 168 108', fill: '#4e8a54' },
    { stemTip: [52, 168], apex: [38, 174], branchPath: 'M 28 168 C 38 164 46 166 52 168', fill: '#60a464' },
    { stemTip: [88, 178], apex: [72, 184], branchPath: 'M 64 178 C 74 172 82 174 88 178', fill: '#60a464' },
  ],
  [
    { stemTip: [68, 152], apex: [94, 166], branchPath: 'M 28 148 C 42 146 56 150 68 152', fill: '#3d7244' },
    { stemTip: [66, 82], apex: [92, 96], branchPath: 'M 28 104 C 42 92 54 86 66 82', fill: '#4e8a54' },
    { stemTip: [64, 48], apex: [90, 64], branchPath: 'M 26 65 C 36 60 52 54 64 48', fill: '#3d7244' },
    { stemTip: [40, 106], apex: [42, 82], branchPath: 'M 64 172 C 52 148 58 120 40 106', fill: '#3d7244' },
    { stemTip: [66, 20], apex: [92, 34], branchPath: 'M 28 30 C 38 26 54 24 66 20', fill: '#4e8a54' },
    { stemTip: [164, 112], apex: [180, 88], branchPath: 'M 150 174 C 142 150 152 122 164 112', fill: '#4e8a54' },
    { stemTip: [48, 164], apex: [34, 170], branchPath: 'M 28 164 C 36 160 44 162 48 164', fill: '#60a464' },
    { stemTip: [84, 174], apex: [68, 180], branchPath: 'M 64 174 C 72 170 80 172 84 174', fill: '#60a464' },
  ],
  [
    { stemTip: [76, 160], apex: [102, 174], branchPath: 'M 28 148 C 46 146 62 152 76 160', fill: '#3d7244' },
    { stemTip: [58, 74], apex: [86, 88], branchPath: 'M 28 104 C 40 94 50 88 58 74', fill: '#4e8a54' },
    { stemTip: [72, 40], apex: [98, 56], branchPath: 'M 26 65 C 40 56 58 48 72 40', fill: '#3d7244' },
    { stemTip: [48, 98], apex: [50, 74], branchPath: 'M 64 172 C 56 150 62 124 48 98', fill: '#3d7244' },
    { stemTip: [74, 12], apex: [100, 26], branchPath: 'M 28 30 C 42 22 60 18 74 12', fill: '#4e8a54' },
    { stemTip: [172, 104], apex: [188, 80], branchPath: 'M 150 174 C 146 146 156 116 172 104', fill: '#4e8a54' },
    { stemTip: [56, 172], apex: [42, 178], branchPath: 'M 28 172 C 40 168 50 170 56 172', fill: '#60a464' },
    { stemTip: [92, 182], apex: [76, 188], branchPath: 'M 64 182 C 76 176 86 178 92 182', fill: '#60a464' },
  ],
]

export const BL_FOLIAGE = {
  locations: BL_LOCATIONS,
  stemOffsets: STEM_OFFSETS,
  getLeaves: (locIdx: number, stemIdx: number, leafCount: number) => {
    const offset = STEM_OFFSETS[stemIdx]
    const pool = BL_LOCATIONS[locIdx]
    const count = Math.min(Math.max(leafCount, 4), 8)
    return pool.slice(0, count).map((l) => {
      const { stem, apex } = applyOffset(l.stemTip, l.apex, offset)
      return {
        ...l,
        stemTip: stem,
        apex,
        branchPath: offsetPath(l.branchPath, offset[0], offset[1]),
        leafPath: buildLeafPath(stem, apex),
      }
    })
  },
}

// ─── BOTTOM-RIGHT ────────────────────────────────────────────────────────────

const BR_LOCATIONS: LeafDef[][] = [
  [
    { stemTip: [112, 174], apex: [88, 190], branchPath: 'M 171 155 C 150 164 128 162 112 174', fill: '#3d7244' },
    { stemTip: [114, 62], apex: [90, 78], branchPath: 'M 172 96 C 150 78 130 70 114 62', fill: '#4e8a54' },
    { stemTip: [170, 100], apex: [184, 84], branchPath: 'M 155 172 C 164 148 158 116 170 100', fill: '#4e8a54' },
    { stemTip: [124, 102], apex: [100, 118], branchPath: 'M 108 172 C 98 146 106 116 124 102', fill: '#3d7244' },
    { stemTip: [118, 24], apex: [94, 34], branchPath: 'M 171 48 C 154 38 136 30 118 24', fill: '#3d7244' },
    { stemTip: [120, 106], apex: [96, 122], branchPath: 'M 60 171 C 54 144 66 114 120 106', fill: '#3d7244' },
    { stemTip: [152, 165], apex: [168, 173], branchPath: 'M 155 165 C 162 161 168 163 152 165', fill: '#60a464' },
    { stemTip: [128, 167], apex: [144, 175], branchPath: 'M 108 167 C 118 163 126 165 128 167', fill: '#60a464' },
  ],
  [
    { stemTip: [108, 170], apex: [84, 186], branchPath: 'M 171 155 C 152 162 132 160 108 170', fill: '#3d7244' },
    { stemTip: [118, 66], apex: [94, 82], branchPath: 'M 172 96 C 148 82 128 74 118 66', fill: '#4e8a54' },
    { stemTip: [166, 104], apex: [180, 88], branchPath: 'M 155 172 C 162 150 158 120 166 104', fill: '#4e8a54' },
    { stemTip: [120, 106], apex: [96, 122], branchPath: 'M 108 172 C 96 148 104 118 120 106', fill: '#3d7244' },
    { stemTip: [114, 28], apex: [90, 38], branchPath: 'M 171 48 C 152 40 134 32 114 28', fill: '#3d7244' },
    { stemTip: [116, 110], apex: [92, 126], branchPath: 'M 60 171 C 52 146 64 116 116 110', fill: '#3d7244' },
    { stemTip: [148, 161], apex: [164, 169], branchPath: 'M 155 161 C 160 157 166 159 148 161', fill: '#60a464' },
    { stemTip: [124, 163], apex: [140, 171], branchPath: 'M 108 163 C 116 159 124 161 124 163', fill: '#60a464' },
  ],
  [
    { stemTip: [116, 178], apex: [92, 194], branchPath: 'M 171 155 C 146 166 124 164 116 178', fill: '#3d7244' },
    { stemTip: [110, 58], apex: [86, 74], branchPath: 'M 172 96 C 150 78 130 68 110 58', fill: '#4e8a54' },
    { stemTip: [174, 96], apex: [188, 80], branchPath: 'M 155 172 C 168 144 172 108 174 96', fill: '#4e8a54' },
    { stemTip: [128, 98], apex: [104, 114], branchPath: 'M 108 172 C 94 150 102 122 128 98', fill: '#3d7244' },
    { stemTip: [122, 20], apex: [98, 30], branchPath: 'M 171 48 C 150 36 130 26 122 20', fill: '#3d7244' },
    { stemTip: [124, 102], apex: [100, 118], branchPath: 'M 60 171 C 50 144 62 112 124 102', fill: '#3d7244' },
    { stemTip: [156, 169], apex: [172, 177], branchPath: 'M 155 169 C 164 165 170 167 156 169', fill: '#60a464' },
    { stemTip: [132, 171], apex: [148, 179], branchPath: 'M 108 171 C 118 167 126 169 132 171', fill: '#60a464' },
  ],
]

export const BR_FOLIAGE = {
  locations: BR_LOCATIONS,
  stemOffsets: STEM_OFFSETS,
  getLeaves: (locIdx: number, stemIdx: number, leafCount: number) => {
    const offset = STEM_OFFSETS[stemIdx]
    const pool = BR_LOCATIONS[locIdx]
    const count = Math.min(Math.max(leafCount, 4), 8)
    return pool.slice(0, count).map((l) => {
      const { stem, apex } = applyOffset(l.stemTip, l.apex, offset)
      return {
        ...l,
        stemTip: stem,
        apex,
        branchPath: offsetPath(l.branchPath, offset[0], offset[1]),
        leafPath: buildLeafPath(stem, apex),
      }
    })
  },
}
