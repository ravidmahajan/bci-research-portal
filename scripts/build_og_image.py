"""Generate 1200x630 Obsidian & Champagne-Amber Open Graph / Twitter social preview image."""
from pathlib import Path
import matplotlib.pyplot as plt
import matplotlib.patches as patches
from PIL import Image
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
BRAIN_SRC = ROOT / "static" / "assets" / "eanatomy" / "brain_encephalon.jpg"
OUT_PATH = ROOT / "static" / "og-preview.jpg"

BG = "#07090e"
CARD = "#0f131b"
GOLD = "#e2b66d"
GOLD_SOFT = "#f4d399"
TEAL = "#2dd4bf"
CYAN = "#38bdf8"
TEXT = "#f8fafc"
MUTED = "#94a3b8"


def build():
    fig = plt.figure(figsize=(12, 6.3), dpi=100, facecolor=BG)
    ax = fig.add_axes([0, 0, 1, 1], facecolor=BG)
    ax.set_xlim(0, 1200)
    ax.set_ylim(0, 630)
    ax.axis("off")

    border = patches.FancyBboxPatch(
        (24, 24), 1152, 582,
        boxstyle="round,pad=0,rounding_size=18",
        facecolor=CARD, edgecolor="#3d311f", linewidth=2.0
    )
    ax.add_patch(border)

    # Top kicker (left column max x ~ 695)
    ax.text(60, 550, "BRAIN / BIO-SCAN PORTAL  ·  BY RAVI MAHAJAN",
            fontsize=11.5, fontweight="bold", color=GOLD, family="DejaVu Sans Mono")

    # Headline strictly sized to stay well left of x=710
    ax.text(60, 496, "Neuroanatomy, BCI, Disorders\n& Computational Neuroscience",
            fontsize=24.5, fontweight="bold", color=TEXT, va="top", linespacing=1.24)

    # Subtitle wrapped cleanly inside left column
    ax.text(60, 382,
            "3D cortical & 10-20 EEG mapping  ·  3T MRI clinical cases\n"
            "12 neurological disorders & verified DOI papers\n"
            "Live EEG/FFT & spiking neuron labs  ·  Embodied robotics",
            fontsize=12.5, color=MUTED, va="top", linespacing=1.52)

    # Simulated neural wave strictly left of x=695
    xs = np.linspace(60, 685, 260)
    ys = 232 + 15 * np.sin((xs - 60) * 0.042) * np.exp(-0.0012 * (xs - 60)) + 7 * np.sin((xs - 60) * 0.095)
    ax.plot(xs, ys, color=GOLD, linewidth=2.4, alpha=0.92)
    ax.fill_between(xs, 198, ys, color=GOLD, alpha=0.09)

    # Clean 2x2 grid of feature pills inside left column (x = 60..680)
    pills = [
        ("3D EEG CORTEX", GOLD, 60, 128, 295),
        ("3T MRI E-ANATOMY", CYAN, 375, 128, 305),
        ("12 DISORDERS + DOIS", TEAL, 60, 74, 295),
        ("LIVE COMP-NEURO & ROBOTICS", GOLD_SOFT, 375, 74, 305),
    ]
    for label, col, px, py, pw in pills:
        box = patches.FancyBboxPatch(
            (px, py), pw, 38,
            boxstyle="round,pad=0,rounding_size=8",
            facecolor="#161b26", edgecolor=col, linewidth=1.2
        )
        ax.add_patch(box)
        ax.text(px + pw / 2, py + 19, label, fontsize=9.8, fontweight="bold",
                color=col, ha="center", va="center", family="DejaVu Sans Mono")

    # Right showcase frame (x = 732..1142)
    frame = patches.FancyBboxPatch(
        (732, 74), 410, 482,
        boxstyle="round,pad=0,rounding_size=16",
        facecolor="#05070b", edgecolor="#3d311f", linewidth=1.5
    )
    ax.add_patch(frame)

    if BRAIN_SRC.exists():
        img = Image.open(BRAIN_SRC).convert("RGB")
        ax_img = fig.add_axes([747 / 1200, 134 / 630, 380 / 1200, 380 / 630])
        ax_img.imshow(img)
        ax_img.axis("off")

    ax.text(937, 102, "86B NEURONS  ·  20W  ·  11 KB CHAPTERS",
            fontsize=10, fontweight="bold", color=GOLD_SOFT, ha="center", va="center", family="DejaVu Sans Mono")

    fig.savefig(OUT_PATH, dpi=100, facecolor=BG, pil_kwargs={"quality": 92})
    plt.close(fig)
    print(f"Generated {OUT_PATH} ({OUT_PATH.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    build()
