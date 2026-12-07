#!/usr/bin/env python
"""Builds photorealistic 3D medical-CGI brain region renders (Hero Pink/Violet & Mini Blue/Red).

Takes a studio-lit 3D lateral human brain render on a pure black background,
extracts a smooth anti-aliased transparent alpha matte, and generates luminance-
and specular-preserving volumetric highlights for all 11 BCI anatomical regions.
"""

from __future__ import annotations

import json
import shutil
from pathlib import Path
from typing import Dict, List, Tuple

import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import binary_closing, binary_fill_holes, gaussian_filter

SCRIPT_DIR = Path(__file__).resolve().parent
PORTAL_DIR = SCRIPT_DIR.parent
OUT_DIR = PORTAL_DIR / "static" / "assets" / "brain"

# Exact anatomical fissure-aligned polygons in (1000 x 860) cropped brain space
REGION_POLYGONS: Dict[str, List[Tuple[int, int]]] = {
    "temporal-lobe": [
        (240, 520), (260, 455), (312, 408), (420, 392), (542, 358),
        (652, 358), (722, 415), (755, 505), (730, 588), (640, 602),
        (500, 618), (380, 642), (295, 622), (242, 568),
    ],
    "primary-motor-cortex": [
        (492, 42), (582, 58), (548, 128), (506, 196), (486, 265),
        (470, 330), (454, 385), (388, 396), (396, 345), (410, 272),
        (428, 195), (464, 114),
    ],
    "somatosensory-cortex": [
        (582, 58), (662, 78), (625, 152), (595, 222), (566, 295),
        (542, 358), (454, 385), (470, 330), (486, 265), (506, 196),
        (548, 128),
    ],
    "supplementary-motor-area": [
        (314, 66), (422, 40), (528, 42), (512, 100), (436, 110), (344, 118),
    ],
    "premotor-cortex": [
        (344, 118), (464, 110), (428, 195), (410, 272), (396, 345),
        (388, 396), (314, 406), (308, 325), (318, 225),
    ],
    "frontal-lobe": [
        (172, 130), (314, 66), (344, 118), (318, 225), (308, 325),
        (314, 406), (258, 460), (206, 488), (184, 360), (176, 240),
    ],
    "prefrontal-cortex": [
        (54, 290), (88, 195), (172, 130), (178, 240), (186, 360),
        (225, 488), (196, 528), (112, 505), (56, 425), (36, 355),
    ],
    "parietal-lobe": [
        (662, 78), (766, 125), (842, 215), (856, 315), (788, 386),
        (712, 408), (652, 358), (542, 358), (566, 295), (595, 222),
        (625, 152),
    ],
    "occipital-lobe": [
        (842, 215), (926, 310), (964, 425), (960, 520), (898, 595),
        (810, 608), (734, 582), (755, 505), (722, 415), (788, 386),
        (856, 315),
    ],
    "cerebellum": [
        (550, 604), (675, 598), (836, 606), (866, 636), (840, 702),
        (770, 740), (668, 750), (602, 718), (564, 666),
    ],
    "brainstem": [
        (482, 622), (550, 604), (578, 680), (624, 735), (658, 756),
        (676, 822), (645, 834), (610, 814), (556, 725), (496, 660),
    ],
}


def extract_clean_alpha(rgb: np.ndarray) -> np.ndarray:
    """Extract clean, hole-filled, edge-feathered transparent alpha matte from black background."""
    # Max channel luminance separates brain cleanly from pure black studio backdrop
    val = rgb.max(axis=2).astype(np.float32) / 255.0
    fg = val > 0.055
    fg = binary_closing(fg, iterations=3)
    fg = binary_fill_holes(fg)
    # Soft ramp near outer boundary ONLY (never punch holes in interior dark sulci/Sylvian fissure!)
    alpha = gaussian_filter(fg.astype(np.float32), sigma=1.4)
    alpha = np.clip((alpha - 0.14) / 0.80, 0.0, 1.0)
    return alpha


def rasterize_polygon_mask(pts: List[Tuple[int, int]], size: Tuple[int, int], feather_sigma: float = 9.0) -> np.ndarray:
    """Rasterize polygon in (1000x860) space to target image size with smooth volumetric feathering."""
    w, h = size
    sx, sy = w / 1000.0, h / 860.0
    scaled = [(x * sx, y * sy) for x, y in pts]
    m_im = Image.new("L", (w, h), 0)
    ImageDraw.Draw(m_im).polygon(scaled, fill=255)
    m = np.asarray(m_im, dtype=np.float32) / 255.0
    return gaussian_filter(m, sigma=feather_sigma)


def color_grade_hero_base(rgb_f: np.ndarray) -> np.ndarray:
    """Enhance studio rose-pink cortical warmth while preserving deep sulci & specular sheen."""
    # Boost gentle pink/rose warmth slightly so it pops vividly on dark #070a12 studio backdrop
    r = np.clip(rgb_f[:, :, 0] * 1.12 + 0.02, 0.0, 1.0)
    g = np.clip(rgb_f[:, :, 1] * 0.90, 0.0, 1.0)
    b = np.clip(rgb_f[:, :, 2] * 0.96 + 0.01, 0.0, 1.0)
    return np.stack([r, g, b], axis=-1)


def color_grade_mini_base(rgb_f: np.ndarray) -> np.ndarray:
    """Grade photorealistic 3D brain into cool icy steel-blue medical atlas aesthetic."""
    lum = 0.299 * rgb_f[:, :, 0] + 0.587 * rgb_f[:, :, 1] + 0.114 * rgb_f[:, :, 2]
    # Preserve sulcal depth & specular highlights in cool desaturated azure-slate
    spec = np.clip((lum - 0.68) / 0.32, 0.0, 1.0) ** 1.6
    r = np.clip(lum * 0.66 + 0.07 + 0.28 * spec, 0.0, 1.0)
    g = np.clip(lum * 0.80 + 0.10 + 0.24 * spec, 0.0, 1.0)
    b = np.clip(lum * 1.04 + 0.14 + 0.18 * spec, 0.0, 1.0)
    return np.stack([r, g, b], axis=-1)


def composite_volumetric_region(
    base_rgb: np.ndarray,
    raw_rgb: np.ndarray,
    brain_alpha: np.ndarray,
    region_mask: np.ndarray,
    target_tint: Tuple[float, float, float],
    glow_color: Tuple[float, float, float],
    glow_strength: float = 0.42,
    glow_sigma: float = 16.0,
) -> Image.Image:
    """Luminance- and specular-preserving 3D volumetric illumination of one anatomical brain region."""
    lum = 0.299 * raw_rgb[:, :, 0] + 0.587 * raw_rgb[:, :, 1] + 0.114 * raw_rgb[:, :, 2]
    # Real glossy highlights from the 3D CGI render shine right through the glowing lobe!
    spec = np.clip((lum - 0.58) / 0.42, 0.0, 1.0) ** 1.5
    # Deep sulcal shadows stay dark for authentic 3D folded relief
    relief = np.clip((lum - 0.05) / 0.78, 0.0, 1.15)

    tint = np.array(target_tint, dtype=np.float32)[None, None, :]
    lit_region = np.clip(
        tint * (0.18 + 0.98 * relief[:, :, None]) + 0.55 * spec[:, :, None],
        0.0,
        1.0,
    )

    m = np.clip(region_mask, 0.0, 1.0)[:, :, None]
    out_rgb = base_rgb * (1.0 - m) + lit_region * m

    # Volumetric outer + subsurface neon bloom halo strictly emanating from the active lobe
    active_core = region_mask * brain_alpha
    halo = gaussian_filter(active_core, sigma=glow_sigma)
    halo_col = np.array(glow_color, dtype=np.float32)[None, None, :]
    # Add soft bloom on outer edge & slightly inside
    out_alpha = np.clip(brain_alpha + halo * glow_strength * 0.85, 0.0, 1.0)
    # Blend halo color where brain_alpha is low (transparent aura outside cortex boundary)
    aura_weight = np.clip((1.0 - brain_alpha) * halo * glow_strength * 2.0, 0.0, 1.0)[:, :, None]
    out_rgb = np.clip(out_rgb + halo[:, :, None] * halo_col * (glow_strength * 0.35), 0.0, 1.0)
    out_rgb = out_rgb * (1.0 - aura_weight) + halo_col * aura_weight

    rgba = np.concatenate([out_rgb, out_alpha[:, :, None]], axis=-1)
    return Image.fromarray(np.clip(rgba * 255.0, 0, 255).astype(np.uint8), mode="RGBA")


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    src_jpg = Path(
        r"C:\Users\ravid\.gemini\antigravity\brain\699a2d0e-0d47-478c-a794-018c36198cc5\brain_base_raw_1796515149143.jpg"
    )
    raw_png = OUT_DIR / "brain_base_raw.png"
    im_orig = Image.open(src_jpg).convert("RGB")
    im_orig.save(raw_png)

    # Tight anatomical crop matching exact grid coordinates (pad=36)
    arr_orig = np.asarray(im_orig)
    ys, xs = np.where(arr_orig.max(axis=2) > 14)
    pad = 36
    x0, x1 = max(0, int(xs.min()) - pad), min(im_orig.width, int(xs.max()) + pad)
    y0, y1 = max(0, int(ys.min()) - pad), min(im_orig.height, int(ys.max()) + pad)
    cropped = im_orig.crop((x0, y0, x1, y1))

    # Hero size (800 x 688) and Reference Mini size (380 x 327)
    hero_size = (800, 688)
    mini_size = (380, 327)

    hero_im = cropped.resize(hero_size, Image.Resampling.LANCZOS)
    mini_im = cropped.resize(mini_size, Image.Resampling.LANCZOS)

    hero_raw = np.asarray(hero_im, dtype=np.float32) / 255.0
    mini_raw = np.asarray(mini_im, dtype=np.float32) / 255.0

    hero_alpha = extract_clean_alpha(np.asarray(hero_im))
    mini_alpha = extract_clean_alpha(np.asarray(mini_im))

    hero_base = color_grade_hero_base(hero_raw)
    mini_base = color_grade_mini_base(mini_raw)

    # Save clean neutral transparent base pink brain (for left peek / neutral state)
    base_rgba = np.concatenate([hero_base, hero_alpha[:, :, None]], axis=-1)
    Image.fromarray(np.clip(base_rgba * 255.0, 0, 255).astype(np.uint8), mode="RGBA").save(OUT_DIR / "hero_base.png")

    # Generate all 11 hero (rose-pink + glowing electric violet) & mini (icy-blue + coral-red) renders
    for reg_id, poly in REGION_POLYGONS.items():
        # Slightly tighter feather for cerebellum/brainstem so separation is crisp
        f_hero = 6.0 if reg_id in ("cerebellum", "brainstem") else 10.5
        f_mini = 3.0 if reg_id in ("cerebellum", "brainstem") else 5.2

        m_hero = rasterize_polygon_mask(poly, hero_size, feather_sigma=f_hero)
        m_mini = rasterize_polygon_mask(poly, mini_size, feather_sigma=f_mini)

        # Hero: Vivid neon electric violet/magenta highlight (matching user screenshot!)
        out_hero = composite_volumetric_region(
            base_rgb=hero_base,
            raw_rgb=hero_raw,
            brain_alpha=hero_alpha,
            region_mask=m_hero,
            target_tint=(0.72, 0.24, 1.00),
            glow_color=(0.68, 0.30, 1.00),
            glow_strength=0.45,
            glow_sigma=16.0,
        )
        out_hero.save(OUT_DIR / f"hero_{reg_id}.png", optimize=True)

        # Right Mini Reference: Icy steel-blue cortex + vivid coral-red highlight (matching screenshot!)
        out_mini = composite_volumetric_region(
            base_rgb=mini_base,
            raw_rgb=mini_raw,
            brain_alpha=mini_alpha,
            region_mask=m_mini,
            target_tint=(1.00, 0.27, 0.29),
            glow_color=(0.98, 0.28, 0.32),
            glow_strength=0.32,
            glow_sigma=8.0,
        )
        out_mini.save(OUT_DIR / f"mini_{reg_id}.png", optimize=True)

    # Save exact hit-map polygon geometry for clickable SVG overlay
    geom = {
        "viewBox": "0 0 1000 860",
        "polygons": {
            k: " ".join(f"{x},{y}" for x, y in v)
            for k, v in REGION_POLYGONS.items()
        },
    }
    (OUT_DIR / "regions_geometry.json").write_text(json.dumps(geom, indent=2), encoding="utf-8")
    print(f"Generated 22 photorealistic 3D brain region renders + base + geometry in {OUT_DIR}")


if __name__ == "__main__":
    main()
