#!/usr/bin/env python3
"""
Extract individual icons from the sprite sheet with transparent backgrounds.

Each output PNG is a square whose side = max(icon_w, icon_h) + 2, with the
icon content centred.  Background removal uses two-sweep boundary-seeding.
Label text left floating after tile-bg removal is discarded via connected-
component analysis (keep largest opaque region).

Usage:
    /tmp/imgenv/bin/python3 scripts/extract-icons.py
"""

from PIL import Image
import numpy as np
from scipy.ndimage import label as nd_label
from pathlib import Path

SRC = Path(
    "/Users/ryancanfield/.cursor/projects/"
    "Users-ryancanfield-Repos-ryancanfield-me-2026/assets/"
    "SCR-20260312-qako-bce04ed0-4e31-4a4e-bc89-3d3f9918ceda.png"
)
OUT_DIR = Path("public/icons")

# ---------------------------------------------------------------------------
# Bounding boxes — full tile extents, no manual label trimming.
# Tile-gray bottom edges confirmed by pixel scan:
#   Row 1: outer cols ~y=179, inner cols ~y=173 → use y2=180 (safe)
#   Row 2: all cols y=344                       → y2=345
#   Row 3: all cols y=505                       → y2=506
# Label text fragments in the tile area are discarded by keep_largest_component.
# ---------------------------------------------------------------------------
ICONS = [
    # Row 1
    ("old-rolled-scroll",    12,  10, 172, 180),
    ("golden-spade",        178,  10, 340, 180),
    ("ruby-signet",         598,  10, 762, 180),
    ("moon",                766,  10, 922, 180),

    # Row 2
    ("curved-blade-sword",   12, 180, 172, 345),
    ("gem-sword",           178, 180, 340, 345),
    ("tarnished-key-1",     598, 180, 762, 345),
    ("tarnished-key-2",     766, 180, 922, 345),

    # Row 3
    ("torn-page",            12, 342, 172, 506),
    ("scrap-of-torn-paper", 178, 342, 340, 506),
    ("broken-compass",      606, 342, 757, 506),
    ("tied-pouch",          762, 342, 922, 506),

    # Centre logo (wider crop; right capped at 600 to avoid adjacent tile bleed)
    # Logo content ends at y=470; y2=472 adds 2px margin below.
    ("guild-logo-rmc",      316,   8, 600, 472),
]

# Icons that need the single-sword post-process
SINGLE_SWORD = {"curved-blade-sword"}

# Icons whose art has multiple disconnected regions that must all be kept.
# (Use threshold filtering instead of keep-largest for these.)
MULTI_COMPONENT = {"guild-logo-rmc"}


# ---------------------------------------------------------------------------
# Background removal
# ---------------------------------------------------------------------------

def flood_fill_transparent(
    img_rgba: Image.Image,
    seed_pixels: list[tuple[int, int]],
    tolerance: int = 30,
) -> Image.Image:
    """BFS flood fill — makes connected near-uniform pixels transparent."""
    arr = np.array(img_rgba, dtype=np.uint8)
    h, w = arr.shape[:2]
    visited = np.zeros((h, w), dtype=bool)
    alpha = arr[:, :, 3].copy()

    seeds: list[tuple[int, int]] = []
    for sx, sy in seed_pixels:
        if 0 <= sy < h and 0 <= sx < w and not visited[sy, sx]:
            seeds.append((sy, sx))
            visited[sy, sx] = True

    if not seeds:
        return img_rgba

    queue = list(seeds)
    ref = np.array([arr[sy, sx, :3] for sy, sx in seeds], dtype=float).mean(0)

    while queue:
        y, x = queue.pop()
        alpha[y, x] = 0
        for dy, dx in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            ny, nx = y + dy, x + dx
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx]:
                visited[ny, nx] = True
                if np.max(np.abs(arr[ny, nx, :3].astype(float) - ref)) <= tolerance:
                    queue.append((ny, nx))

    result = arr.copy()
    result[:, :, 3] = alpha
    return Image.fromarray(result)


def _boundary_sweep(img: Image.Image, tol: int, lo: int = 40) -> Image.Image:
    """
    One sweep: find opaque near-neutral pixels bordering already-transparent
    regions; flood-fill them away.  Running two sweeps handles the dark
    rounded-corner shadow ring (lo..130) then the bright tile centre (130..240).
    """
    a = np.array(img)
    rc, gc, bc, ac = (a[:, :, i].astype(int) for i in range(4))
    brightness = (rc + gc + bc) / 3.0
    max_diff = np.max(
        np.stack([np.abs(rc - gc), np.abs(gc - bc), np.abs(rc - bc)]), axis=0
    )
    is_bg = (brightness > lo) & (brightness < 240) & (max_diff < 40)
    is_trans = ac == 0
    t = is_trans
    has_t = (
        np.roll(t, 1, 0) | np.roll(t, -1, 0) |
        np.roll(t, 1, 1) | np.roll(t, -1, 1)
    )
    has_t[0, :] = t[1, :];  has_t[-1, :] = t[-2, :]
    has_t[:, 0] = t[:, 1];  has_t[:, -1] = t[:, -2]
    boundary = is_bg & ~is_trans & has_t
    ys, xs = np.where(boundary)
    seeds = list(zip(xs.tolist(), ys.tolist()))
    if seeds:
        step = max(1, len(seeds) // 300)
        img = flood_fill_transparent(img, seeds[::step], tolerance=tol)
    return img


def remove_backgrounds(tile: Image.Image) -> Image.Image:
    w, h = tile.size
    rgba = tile.convert("RGBA")
    # Pass 1: dark stone corners
    rgba = flood_fill_transparent(
        rgba, [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)], tolerance=35
    )
    # Pass 2a: dark corner-shadow ring  (lo=40, tol=50)
    rgba = _boundary_sweep(rgba, tol=50, lo=40)
    # Pass 2b: bright tile centre       (lo=40, tol=60)
    rgba = _boundary_sweep(rgba, tol=60, lo=40)
    return rgba


# ---------------------------------------------------------------------------
# Connected-component cleanup
# ---------------------------------------------------------------------------

def keep_largest_component(img_rgba: Image.Image) -> Image.Image:
    """Discard all opaque regions except the single largest one."""
    arr = np.array(img_rgba)
    labeled, n = nd_label(arr[:, :, 3] > 0)
    if n == 0:
        return img_rgba
    sizes = np.bincount(labeled.ravel())
    sizes[0] = 0
    largest = int(sizes.argmax())
    result = arr.copy()
    result[:, :, 3] = np.where(labeled == largest, result[:, :, 3], 0).astype(np.uint8)
    return Image.fromarray(result)


def keep_significant_components(
    img_rgba: Image.Image, min_size: int = 250
) -> Image.Image:
    """
    Discard opaque regions smaller than `min_size` pixels.

    This removes floating label-text fragments (~10-100 px each) while
    preserving all meaningful icon parts — including disconnected sub-shapes
    of complex icons like the guild logo whose lower C-shape is only thinly
    connected to the upper RR monogram.
    """
    arr = np.array(img_rgba)
    labeled, n = nd_label(arr[:, :, 3] > 0)
    if n == 0:
        return img_rgba
    sizes = np.bincount(labeled.ravel())
    sizes[0] = 0
    keep = np.zeros(arr.shape[:2], dtype=bool)
    for lbl in range(1, n + 1):
        if sizes[lbl] >= min_size:
            keep |= labeled == lbl
    result = arr.copy()
    result[:, :, 3] = np.where(keep, result[:, :, 3], 0).astype(np.uint8)
    return Image.fromarray(result)


# ---------------------------------------------------------------------------
# Single-sword extraction (curved-blade-sword only)
# ---------------------------------------------------------------------------

def extract_single_sword(img_rgba: Image.Image) -> Image.Image:
    """
    Isolate the sword running upper-left → lower-right.

    1. Hard diagonal mask (D=18) cleanly separates blade and handle into
       two pieces with no '/' ghost.
    2. Find the closest pixel pair across the gap and draw a colour-
       interpolated bridge line to reconnect them into one sword.
    """
    from PIL import ImageDraw
    import math

    arr = np.array(img_rgba, dtype=np.int32)
    h, w = arr.shape[:2]
    cx, cy = w / 2.0, h / 2.0

    y_g, x_g = np.mgrid[0:h, 0:w].astype(float)
    dist_bs = np.abs((y_g - cy) - (x_g - cx))
    dist_s  = np.abs((y_g - cy) + (x_g - cx))

    masked = arr.copy()
    masked[:, :, 3] = np.where((dist_s - dist_bs) >= 18, arr[:, :, 3], 0).astype(np.int32)

    img = Image.fromarray(masked.astype(np.uint8))

    # Label the two surviving pieces and identify blade vs handle by centroid
    a = np.array(img)
    labeled, n = nd_label(a[:, :, 3] > 0)
    if n < 2:
        bbox = img.getbbox()
        return img.crop(bbox) if bbox else img

    sizes = np.bincount(labeled.ravel()); sizes[0] = 0
    top2 = sorted(range(1, n + 1), key=lambda l: -sizes[l])[:2]
    cents = {}
    for lbl in top2:
        ys, xs = np.where(labeled == lbl)
        cents[lbl] = (float(xs.mean()), float(ys.mean()))
    blade_lbl  = min(top2, key=lambda l: cents[l][0] + cents[l][1])
    handle_lbl = max(top2, key=lambda l: cents[l][0] + cents[l][1])

    # Find closest pixel pair between the two pieces (subsampled for speed)
    bys, bxs = np.where(labeled == blade_lbl)
    hys, hxs = np.where(labeled == handle_lbl)
    step_b = max(1, len(bxs) // 200)
    step_h = max(1, len(hxs) // 200)
    b_pts = list(zip(bxs[::step_b].tolist(), bys[::step_b].tolist()))
    h_pts = list(zip(hxs[::step_h].tolist(), hys[::step_h].tolist()))

    best_d, best_pair = 1e9, None
    for bx, by in b_pts:
        for hx, hy in h_pts:
            d = (bx - hx) ** 2 + (by - hy) ** 2
            if d < best_d:
                best_d, best_pair = d, ((bx, by), (hx, hy))

    (x0, y0), (x1, y1) = best_pair
    r0, g0, b0 = int(arr[y0, x0, 0]), int(arr[y0, x0, 1]), int(arr[y0, x0, 2])
    r1, g1, b1 = int(arr[y1, x1, 0]), int(arr[y1, x1, 1]), int(arr[y1, x1, 2])

    # Draw a colour-interpolated 3-px-wide line to bridge the gap
    draw = ImageDraw.Draw(img)
    steps = max(abs(x1 - x0), abs(y1 - y0)) + 1
    for i in range(steps + 1):
        t = i / steps if steps else 0
        px = round(x0 + t * (x1 - x0))
        py = round(y0 + t * (y1 - y0))
        r  = round(r0 + t * (r1 - r0))
        g  = round(g0 + t * (g1 - g0))
        b  = round(b0 + t * (b1 - b0))
        for dx in range(-1, 2):
            for dy in range(-1, 2):
                nx, ny = px + dx, py + dy
                if 0 <= nx < w and 0 <= ny < h:
                    img.putpixel((nx, ny), (r, g, b, 255))

    bbox = img.getbbox()
    return img.crop(bbox) if bbox else img


# ---------------------------------------------------------------------------
# Square canvas
# ---------------------------------------------------------------------------

def make_square(img_rgba: Image.Image) -> Image.Image:
    """
    Return a square canvas sized max(w, h) + 2 with the icon centred.
    The extra 2 pixels provide 1 px of transparent breathing room on each
    end of the longer axis.
    """
    w, h = img_rgba.size
    size = max(w, h) + 2
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    canvas.paste(img_rgba, ((size - w) // 2, (size - h) // 2), img_rgba)
    return canvas


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

def extract_icons() -> None:
    for stale in ("broken-compass-1.png", "broken-compass-2.png"):
        p = OUT_DIR / stale
        if p.exists():
            p.unlink()
            print(f"  removed stale {stale}")

    src = Image.open(SRC).convert("RGBA")
    print(f"Source: {src.size[0]}×{src.size[1]}")
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    for name, x1, y1, x2, y2 in ICONS:
        tile = src.crop((
            max(0, x1), max(0, y1),
            min(src.width, x2), min(src.height, y2),
        ))

        result = remove_backgrounds(tile)
        if name in MULTI_COMPONENT:
            # Logo has disconnected sub-shapes; keep all regions >= 250 px
            result = keep_significant_components(result, min_size=250)
        else:
            # For normal icons the largest component IS the icon; this also
            # discards adjacent-tile bleed and floating label-text fragments.
            result = keep_largest_component(result)

        if name in SINGLE_SWORD:
            result = extract_single_sword(result)

        bbox = result.getbbox()
        if bbox:
            result = result.crop(bbox)

        result = make_square(result)
        result.save(OUT_DIR / f"{name}.png", "PNG")
        print(f"  ✓  {name}  {result.size[0]}×{result.size[1]}")

    print(f"\nDone — {len(ICONS)} icons saved to {OUT_DIR}/")


if __name__ == "__main__":
    extract_icons()
