"""Slice and enhance the 4 photorealistic 2x2 medical contact sheets into 20 HD Brain e-Anatomy assets."""

from __future__ import annotations

import argparse
from pathlib import Path
from PIL import Image, ImageChops, ImageEnhance, ImageFilter, ImageOps


def slice_quadrant(img: Image.Image, row: int, col: int, trim_px: int = 4) -> Image.Image:
    w, h = img.size
    hw, hh = w // 2, h // 2
    x0 = col * hw + trim_px
    y0 = row * hh + trim_px
    x1 = (col + 1) * hw - trim_px
    y1 = (row + 1) * hh - trim_px
    return img.crop((x0, y0, x1, y1))


def polish_hd(img: Image.Image, size: int = 1024, sharp: float = 1.12, contrast: float = 1.04) -> Image.Image:
    rgb = img.convert("RGB")
    sq = ImageOps.fit(rgb, (size, size), method=Image.Resampling.LANCZOS)
    if contrast != 1.0:
        sq = ImageEnhance.Contrast(sq).enhance(contrast)
    if sharp != 1.0:
        sq = sq.filter(ImageFilter.UnsharpMask(radius=1.1, percent=int((sharp - 1.0) * 180), threshold=2))
    return sq


def save_jpg(img: Image.Image, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, format="JPEG", quality=93, optimize=True, subsampling=0)
    print(f"Saved {path.name} ({img.size[0]}x{img.size[1]}, {path.stat().st_size // 1024} KB)")


def build_all(sheet1: Path, sheet2: Path, sheet3: Path, sheet4: Path, hero_brain: Path, out_dir: Path) -> None:
    s1 = Image.open(sheet1)
    s2 = Image.open(sheet2)
    s3 = Image.open(sheet3)
    s4 = Image.open(sheet4)

    # Sheet 1: Radiology CT & MRI
    save_jpg(polish_hd(slice_quadrant(s1, 0, 0)), out_dir / "ct_brain.jpg")
    save_jpg(polish_hd(slice_quadrant(s1, 0, 1)), out_dir / "mri_axial_brain.jpg")
    save_jpg(polish_hd(slice_quadrant(s1, 1, 0)), out_dir / "mri_sagittal_brain.jpg")
    save_jpg(polish_hd(slice_quadrant(s1, 1, 1)), out_dir / "mri_head_neck.jpg")

    # Sheet 2: Cerebrovascular & Ventral 3D Brain
    save_jpg(polish_hd(slice_quadrant(s2, 0, 0), contrast=1.06), out_dir / "arteriography_brain.jpg")
    save_jpg(polish_hd(slice_quadrant(s2, 0, 1), contrast=1.06), out_dir / "mra_brain.jpg")
    save_jpg(polish_hd(slice_quadrant(s2, 1, 0), contrast=1.06), out_dir / "mrv_brain.jpg")
    save_jpg(polish_hd(slice_quadrant(s2, 1, 1)), out_dir / "brain_ventral_3d.jpg")

    # Sheet 3: Cranio-Vascular 3D
    neurocranium = polish_hd(slice_quadrant(s3, 0, 0))
    arteries = polish_hd(slice_quadrant(s3, 0, 1))
    veins = polish_hd(slice_quadrant(s3, 1, 0))
    brain_spinal = polish_hd(slice_quadrant(s3, 1, 1))

    save_jpg(neurocranium, out_dir / "neurocranium.jpg")
    save_jpg(arteries, out_dir / "arteries_brain.jpg")
    save_jpg(veins, out_dir / "veins_brain.jpg")
    save_jpg(brain_spinal, out_dir / "blood_supply_brain_spinal.jpg")

    # Distinct dual-circulation (arteries + veins) composite aligned on the exact same 3D brain geometry
    dual_supply = ImageChops.lighter(
        ImageEnhance.Color(arteries).enhance(1.18),
        ImageEnhance.Color(veins).enhance(1.18),
    )
    dual_supply = ImageEnhance.Contrast(dual_supply).enhance(1.06)
    save_jpg(dual_supply, out_dir / "blood_supply_brain.jpg")

    # Distinct cortical venous drainage territory framing for "Brain venous vascular territories"
    w, h = veins.size
    venous_terr = veins.crop((int(w * 0.04), int(h * 0.02), int(w * 0.96), int(h * 0.94)))
    venous_terr = ImageOps.mirror(venous_terr)
    r, g, b = venous_terr.split()
    b = ImageEnhance.Brightness(b).enhance(1.16)
    g = ImageEnhance.Brightness(g).enhance(1.08)
    venous_terr = Image.merge("RGB", (r, g, b))
    save_jpg(polish_hd(venous_terr, contrast=1.08), out_dir / "venous_territories.jpg")

    # Lateral 3D Brain (Encephalon) from existing photorealistic hero_base.png on pure black
    if hero_brain.exists():
        hb = Image.open(hero_brain).convert("RGBA")
        canvas = Image.new("RGB", (1024, 1024), (0, 0, 0))
        hb.thumbnail((910, 910), Image.Resampling.LANCZOS)
        ox = (1024 - hb.width) // 2
        oy = (1024 - hb.height) // 2
        canvas.paste(hb, (ox, oy), hb)
        save_jpg(polish_hd(canvas, contrast=1.06), out_dir / "brain_encephalon.jpg")
    else:
        save_jpg(polish_hd(slice_quadrant(s2, 1, 1)), out_dir / "brain_encephalon.jpg")

    # Sheet 4: Deep Neuroanatomy
    save_jpg(polish_hd(slice_quadrant(s4, 0, 0), contrast=1.05), out_dir / "vascular_territories.jpg")
    save_jpg(polish_hd(slice_quadrant(s4, 0, 1), contrast=1.05), out_dir / "ventricles_brain.jpg")
    save_jpg(polish_hd(slice_quadrant(s4, 1, 0), contrast=1.05), out_dir / "blood_brain_barrier.jpg")

    brainstem_full = polish_hd(slice_quadrant(s4, 1, 1), contrast=1.05)
    save_jpg(brainstem_full, out_dir / "brainstem.jpg")

    # Tract-focused close-up framing for "Ascending tracts from brain stem"
    bw, bh = brainstem_full.size
    tracts = brainstem_full.crop((int(bw * 0.11), int(bh * 0.08), int(bw * 0.89), int(bh * 0.86)))
    tracts = ImageEnhance.Color(tracts).enhance(1.22)
    tracts = ImageEnhance.Contrast(tracts).enhance(1.10)
    save_jpg(polish_hd(tracts, contrast=1.05), out_dir / "ascending_tracts.jpg")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--sheet1", type=Path, required=True)
    ap.add_argument("--sheet2", type=Path, required=True)
    ap.add_argument("--sheet3", type=Path, required=True)
    ap.add_argument("--sheet4", type=Path, required=True)
    ap.add_argument("--hero-brain", type=Path, required=True)
    ap.add_argument("--out-dir", type=Path, required=True)
    args = ap.parse_args()
    build_all(args.sheet1, args.sheet2, args.sheet3, args.sheet4, args.hero_brain, args.out_dir)


if __name__ == "__main__":
    main()
