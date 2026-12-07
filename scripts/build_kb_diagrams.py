#!/usr/bin/env python3
"""
Generate 7 publication-grade, Obsidian & Champagne-Amber composite realistic
scientific diagrams for the Knowledge Base tab of bci-research-portal.
"""
from __future__ import annotations

import os
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.patches as patches
from matplotlib.patches import FancyBboxPatch, Circle, FancyArrowPatch
from matplotlib.offsetbox import OffsetImage, AnnotationBbox

PORTAL = Path(r"c:\Users\ravid\WorkSpace\BCI projects\bci-research-portal")
ASSETS_EA = PORTAL / "static" / "assets" / "eanatomy"
ASSETS_BR = PORTAL / "static" / "assets" / "brain"
OUT_DIR = PORTAL / "static" / "assets" / "kb"
OUT_DIR.mkdir(parents=True, exist_ok=True)

# Obsidian & Champagne-Amber Palette
BG = "#07090d"
CARD = "#0e121a"
WELL = "#0a0d13"
BORDER = "#242c39"
BORDER_GOLD = "#6b5431"
GOLD = "#e2b66d"
GOLD_BRIGHT = "#f5d79c"
CYAN = "#38bdf8"
TEAL = "#2dd4bf"
GREEN = "#4ade80"
RED = "#f87171"
RED_DEEP = "#991b1b"
ORANGE = "#fb923c"
PURPLE = "#c084fc"
INK = "#f1f5f9"
INK_SUB = "#a8b4c4"
INK_MUTED = "#6d7a8e"

plt.rcParams.update({
    "font.family": "DejaVu Sans",
    "axes.edgecolor": BORDER,
    "axes.facecolor": WELL,
    "figure.facecolor": BG,
    "text.color": INK,
})


def load_vignetted(path: Path, size: tuple[int, int] | None = None,
                   circular: bool = False, amber_tint: bool = False,
                   contrast: float = 1.08, brightness: float = 1.0) -> np.ndarray:
    """Load an existing photorealistic medical render and softly vignette it into Obsidian."""
    im = Image.open(path).convert("RGBA")
    if size is not None:
        im = im.resize(size, Image.Resampling.LANCZOS)
    if contrast != 1.0:
        im = ImageEnhance.Contrast(im).enhance(contrast)
    if brightness != 1.0:
        im = ImageEnhance.Brightness(im).enhance(brightness)

    arr = np.asarray(im).astype(np.float32)
    h, w, _ = arr.shape

    if amber_tint:
        # Subtle champagne-amber warmth on highlights while preserving darks
        lum = (0.299 * arr[:, :, 0] + 0.587 * arr[:, :, 1] + 0.114 * arr[:, :, 2]) / 255.0
        arr[:, :, 0] = np.clip(arr[:, :, 0] * 0.96 + lum * 28, 0, 255)
        arr[:, :, 1] = np.clip(arr[:, :, 1] * 0.90 + lum * 12, 0, 255)
        arr[:, :, 2] = np.clip(arr[:, :, 2] * 0.78, 0, 255)

    # Remove near-black square backdrop softly via alpha
    yy, xx = np.mgrid[0:h, 0:w]
    cy, cx = h / 2.0, w / 2.0
    if circular:
        r = np.sqrt(((xx - cx) / (w * 0.49)) ** 2 + ((yy - cy) / (h * 0.49)) ** 2)
        alpha = np.clip((1.0 - r) / 0.08, 0.0, 1.0)
    else:
        rx = np.abs(xx - cx) / (w * 0.48)
        ry = np.abs(yy - cy) / (h * 0.48)
        r = np.sqrt(rx ** 2 + ry ** 2)
        alpha = np.clip((1.12 - r) / 0.28, 0.0, 1.0)

    arr[:, :, 3] = arr[:, :, 3] * alpha
    return arr.astype(np.uint8)


def add_header(fig, kicker: str, title: str, subtitle: str):
    fig.text(0.032, 0.955, kicker.upper(), fontsize=9.5, fontweight="bold",
             color=GOLD, family="DejaVu Sans Mono")
    fig.text(0.032, 0.916, title, fontsize=19, fontweight="bold", color=INK)
    fig.text(0.032, 0.884, subtitle, fontsize=10.5, color=INK_SUB)
    # Subtle top accent bar
    line = patches.Rectangle((0.032, 0.868), 0.936, 0.0022, transform=fig.transFigure,
                             facecolor=BORDER_GOLD, edgecolor="none", alpha=0.7)
    fig.patches.append(line)


def add_footer(fig, text: str):
    fig.text(0.032, 0.018, text, fontsize=8.3, color=INK_MUTED)
    fig.text(0.968, 0.018, "BIO-SCAN KNOWLEDGE BASE · REFERENCE FIGURE",
             fontsize=8.0, color=BORDER_GOLD, ha="right", family="DejaVu Sans Mono")


def rounded_box(ax, x, y, w, h, fc=CARD, ec=BORDER, lw=1.2, r=0.018, alpha=1.0, zorder=2):
    box = FancyBboxPatch((x, y), w, h, boxstyle=f"round,pad=0,rounding_size={r}",
                         facecolor=fc, edgecolor=ec, linewidth=lw, alpha=alpha, zorder=zorder)
    ax.add_patch(box)
    return box


# ==============================================================================
# DIAGRAM 1: Biological Hardware, Functional Lobes & 6 Brainwave Rhythms
# ==============================================================================
def build_brainwaves_hardware():
    fig = plt.figure(figsize=(16, 9.6), dpi=130, facecolor=BG)
    add_header(
        fig,
        "CHAPTER 01 · NEUROSCIENCE & BIOLOGICAL HARDWARE",
        "The 20-Watt Biological Computer: Cortical Lobes, Action Potentials & EEG Rhythms",
        "~86 billion neurons & >100 trillion synapses generate measurable electrical waves (milliseconds) and hemodynamic blood flow (seconds)."
    )

    # Left panel: 3D brain + anatomical callouts + action potential inset
    axL = fig.add_axes([0.032, 0.06, 0.445, 0.785], facecolor=CARD)
    axL.set_xlim(0, 1)
    axL.set_ylim(0, 1)
    axL.axis("off")
    rounded_box(axL, 0.0, 0.0, 1.0, 1.0, fc=CARD, ec=BORDER, lw=1.2, r=0.025, zorder=0)

    axL.text(0.04, 0.955, "FUNCTIONAL CORTICAL MAP (3D LATERAL VIEW)",
             fontsize=10, fontweight="bold", color=GOLD, family="DejaVu Sans Mono")
    axL.text(0.04, 0.922, "Contralateral motor wiring: Left hemisphere moves right body & vice versa",
             fontsize=8.8, color=INK_SUB)

    brain_img = load_vignetted(ASSETS_EA / "brain_encephalon.jpg", size=(640, 500),
                               circular=False, contrast=1.12, brightness=1.05)
    axL.imshow(brain_img, extent=[0.11, 0.89, 0.34, 0.88], aspect="auto", zorder=2)

    # Anatomically verified callouts on the 3D lateral cortex (anterior left, posterior right)
    # Each tuple: (title, sub, dot_xy, line_start_xy, text_xy, ha, color)
    callouts = [
        ("Frontal Lobe (dlPFC/mPFC)", "Executive control & trust", (0.30, 0.66), (0.12, 0.818), (0.04, 0.855), "left", GOLD),
        ("Motor Cortex (M1)", "Voluntary movement (Mu)", (0.47, 0.72), (0.44, 0.838), (0.44, 0.875), "center", CYAN),
        ("Somatosensory (S1)", "Touch & proprioception", (0.55, 0.72), (0.82, 0.818), (0.96, 0.855), "right", TEAL),
        ("Parietal Lobe", "Spatial integration", (0.67, 0.68), (0.80, 0.718), (0.96, 0.725), "right", INK_SUB),
        ("Occipital Lobe", "Vision & SSVEP", (0.745, 0.59), (0.80, 0.59), (0.96, 0.59), "right", PURPLE),
        ("Temporal Lobe", "Hearing, speech, memory", (0.47, 0.56), (0.24, 0.452), (0.04, 0.445), "left", ORANGE),
        ("Cerebellum", "Balance & coordination", (0.64, 0.505), (0.77, 0.452), (0.96, 0.445), "right", GREEN),
        ("Brainstem & Spine", "Breathing (pre-Bötzinger)", (0.585, 0.47), (0.535, 0.382), (0.52, 0.342), "center", RED),
    ]
    for title, sub, xy, lstart, txy, ha, col in callouts:
        axL.annotate(
            "", xy=xy, xytext=lstart,
            arrowprops=dict(arrowstyle="-|>", color=col, lw=1.3, alpha=0.9,
                            connectionstyle="arc3,rad=0.06"),
            zorder=5
        )
        axL.scatter([xy[0]], [xy[1]], s=40, color=col, edgecolor=BG, linewidth=1.3, zorder=6)
        axL.text(txy[0], txy[1] + 0.015, title, fontsize=8.4, fontweight="bold",
                 color=col, ha=ha, va="bottom", zorder=7)
        axL.text(txy[0], txy[1] + 0.002, sub, fontsize=7.3,
                 color=INK_SUB, ha=ha, va="top", zorder=7)

    # Bottom inset inside left panel: Intracellular Action Potential + Neuroplasticity
    rounded_box(axL, 0.035, 0.03, 0.93, 0.25, fc=WELL, ec=BORDER, lw=1.0, r=0.018, zorder=3)
    axL.text(0.06, 0.246, "ELECTRICAL (AXON) + CHEMICAL (SYNAPSE) SIGNALING",
             fontsize=8.8, fontweight="bold", color=GOLD, family="DejaVu Sans Mono", zorder=4)

    # Plot realistic action potential curve inside inset
    ax_ap = fig.add_axes([0.068, 0.095, 0.21, 0.135], facecolor=WELL)
    t_ap = np.linspace(0, 5.0, 400)
    v_ap = np.full_like(t_ap, -70.0)
    # Rise + spike + afterhyperpolarization
    v_ap += 105.0 * np.exp(-((t_ap - 1.55) / 0.22) ** 2)
    v_ap -= 18.0 * np.exp(-((t_ap - 2.35) / 0.55) ** 2)
    ax_ap.axhline(-55, color=ORANGE, ls="--", lw=0.8, alpha=0.7)
    ax_ap.axhline(-70, color=INK_MUTED, ls=":", lw=0.7, alpha=0.6)
    ax_ap.plot(t_ap, v_ap, color=GOLD_BRIGHT, lw=2.0)
    ax_ap.fill_between(t_ap, -90, v_ap, color=GOLD, alpha=0.10)
    ax_ap.set_ylim(-92, 48)
    ax_ap.set_xlim(0, 5.0)
    ax_ap.set_xlabel("Time (ms)", fontsize=7.5, color=INK_MUTED, labelpad=1)
    ax_ap.set_ylabel("mV", fontsize=7.5, color=INK_MUTED, labelpad=1)
    ax_ap.tick_params(colors=INK_MUTED, labelsize=7)
    ax_ap.text(1.75, 36, "+35 mV Spike", fontsize=7.3, color=GOLD_BRIGHT, fontweight="bold")
    ax_ap.text(3.05, -51, "Threshold (-55 mV)", fontsize=6.8, color=ORANGE)
    ax_ap.text(3.05, -83, "Refractory dip", fontsize=6.8, color=CYAN)
    for sp in ("top", "right"):
        ax_ap.spines[sp].set_visible(False)

    axL.text(0.57, 0.205, "1. Electrical Spike (Inside Neuron)", fontsize=8.4, fontweight="bold", color=INK, zorder=5)
    axL.text(0.57, 0.168, "Voltage impulse races down the\naxon in ~1–2 ms.", fontsize=7.7, color=INK_SUB, zorder=5)
    axL.text(0.57, 0.120, "2. Chemical Synapse (Between Cells)", fontsize=8.4, fontweight="bold", color=TEAL, zorder=5)
    axL.text(0.57, 0.082, "Neurotransmitters cross the cleft;\nrepeated firing drives neuroplasticity.", fontsize=7.7, color=INK_SUB, zorder=5)
    axL.text(0.57, 0.044, "Scalp EEG sums millions of dipoles.", fontsize=7.4, color=GOLD, style="italic", zorder=5)

    # Right panel: 6 Mathematical Brainwave Oscillations (Delta -> Gamma)
    axR = fig.add_axes([0.495, 0.06, 0.473, 0.785], facecolor=CARD)
    axR.set_xlim(0, 1)
    axR.set_ylim(0, 1)
    axR.axis("off")
    rounded_box(axR, 0.0, 0.0, 1.0, 1.0, fc=CARD, ec=BORDER, lw=1.2, r=0.025, zorder=0)

    axR.text(0.035, 0.955, "OSCILLATORY BRAINWAVE SPECTRUM (HERTZ · CYCLES / SEC)",
             fontsize=10, fontweight="bold", color=GOLD, family="DejaVu Sans Mono")
    axR.text(0.035, 0.922, "Simulated physiological 2.0-second EEG band traces & BCI decoding significance",
             fontsize=8.8, color=INK_SUB)

    bands = [
        ("DELTA", "0.5–4 Hz", 2.0, PURPLE, "Deep, dreamless sleep", "Sleep staging & clinical coma / brain-injury checks", False),
        ("THETA", "4–8 Hz", 6.0, CYAN, "Drowsiness, daydreaming, memory", "Tracks mental fatigue & cognitive workload (passive BCI)", False),
        ("ALPHA", "8–12 Hz", 10.0, TEAL, "Calm wakefulness (eyes closed)", "Biofeedback benchmark; peaks over occipital cortex", False),
        ("MU (SMR)", "8–13 Hz", 11.0, GOLD, "Motor cortex idling when still", "ERD DROP when moving or imagining a limb (MI-BCI!)", True),
        ("BETA", "13–30 Hz", 20.0, ORANGE, "Active thinking, motor prep", "Tracks engagement, stress & motor planning", False),
        ("GAMMA", "30+ Hz", 40.0, RED, "High-level sensory binding", "Attenuated by skull; high SNR in ECoG & intracortical BCIs", False),
    ]

    rng = np.random.default_rng(42)
    t = np.linspace(0, 2.0, 900)
    y_top = 0.875
    row_h = 0.136

    for idx, (name, hz, freq, col, state, bci_note, is_mu) in enumerate(bands):
        y0 = y_top - (idx + 1) * row_h + 0.012
        rounded_box(axR, 0.03, y0, 0.94, row_h - 0.016, fc=WELL,
                    ec=BORDER_GOLD if is_mu else BORDER, lw=1.3 if is_mu else 0.9, r=0.015, zorder=2)

        # Left label column
        axR.text(0.052, y0 + 0.085, name, fontsize=10.2, fontweight="bold", color=col, zorder=4)
        axR.text(0.052, y0 + 0.052, hz, fontsize=8.6, color=INK, family="DejaVu Sans Mono", zorder=4)
        axR.text(0.052, y0 + 0.020, state, fontsize=7.6, color=INK_SUB, zorder=4)

        # Waveform box
        ax_w = fig.add_axes([0.655, 0.06 + (y0 + 0.018) * 0.785, 0.285, (row_h - 0.052) * 0.785], facecolor=WELL)
        env = 0.82 + 0.18 * np.sin(2 * np.pi * 0.65 * t + idx)
        if is_mu:
            # Show vivid Event-Related Desynchronization (ERD) drop between 0.85s and 1.65s
            erd = np.where((t >= 0.82) & (t <= 1.65), 0.26, 1.0)
            # Smooth edges
            erd = np.convolve(erd, np.ones(25) / 25.0, mode="same")
            env = env * erd
            ax_w.axvspan(0.82, 1.65, color=GOLD, alpha=0.14)
            ax_w.text(1.235, 0.82, "MOTOR IMAGERY ERD DROP", fontsize=6.9,
                      color=GOLD_BRIGHT, fontweight="bold", ha="center", family="DejaVu Sans Mono")

        sig = env * (np.sin(2 * np.pi * freq * t) + 0.25 * np.sin(2 * np.pi * (freq * 1.37) * t + 0.7))
        sig += rng.normal(0, 0.06, size=t.shape)
        sig = sig / (np.max(np.abs(sig)) + 1e-6) * 0.78
        ax_w.plot(t, sig, color=col, lw=1.45)
        ax_w.set_xlim(0, 2.0)
        ax_w.set_ylim(-1.12, 1.12)
        ax_w.axis("off")

        # Bottom BCI note inside row
        axR.text(0.355, y0 + 0.012, f"BCI Role: {bci_note}", fontsize=7.4,
                 color=GOLD_BRIGHT if is_mu else INK_SUB, zorder=4)

    add_footer(fig, "Sources: Herculano-Houzel (PNAS 2009/2012); Hans Berger (1929); Pfurtscheller ERD (1990s); BCI & Neuroscience Knowledge Base.")
    out = OUT_DIR / "kb_brainwaves_hardware.jpg"
    fig.savefig(out, dpi=130, facecolor=BG, pil_kwargs={"quality": 93})
    plt.close(fig)
    print("Saved", out)


# ==============================================================================
# DIAGRAM 2: 5-Step Closed-Loop BCI Pipeline & 5 Core BCI Paradigms
# ==============================================================================
def build_bci_pipeline_paradigms():
    fig = plt.figure(figsize=(16, 9.8), dpi=130, facecolor=BG)
    add_header(
        fig,
        "CHAPTER 02 · BCI & HCI ARCHITECTURE",
        "Closed-Loop 5-Step BCI Signal Pipeline & Canonical Decoding Paradigms",
        "Translating microvolt neural recordings into real-time action with continuous sensory feedback across Active, Reactive & Passive modes."
    )

    # Top Panel: 5-Step Pipeline
    axP = fig.add_axes([0.032, 0.47, 0.936, 0.375], facecolor=CARD)
    axP.set_xlim(0, 1)
    axP.set_ylim(0, 1)
    axP.axis("off")
    rounded_box(axP, 0, 0, 1, 1, fc=CARD, ec=BORDER, lw=1.2, r=0.025, zorder=0)
    axP.text(0.022, 0.915, "THE 5-STEP CLOSED-LOOP BCI PIPELINE (REAL-TIME BIDIRECTIONAL ADAPTATION)",
             fontsize=10, fontweight="bold", color=GOLD, family="DejaVu Sans Mono")

    steps = [
        ("01", "SIGNAL ACQUISITION", CYAN,
         "Microvolt (µV) capture via\nEEG, fNIRS, ECoG, or spikes.\nAmplify & digitize at\n250–1,000+ Hz; sync via LSL."),
        ("02", "PREPROCESSING & CLEANING", TEAL,
         "Ref/Ground (mastoid), Active\nShielding, 50/60 Hz Notch,\nBandpass, ICA, ASR, ICLabel,\nBag-of-Waves & OSCAR LIVE."),
        ("03", "FEATURE EXTRACTION", GOLD,
         "Compact neural markers:\nMu/Beta bandpower, CSP,\nERP time-locks, FFT peaks,\nor motor-unit spike trains."),
        ("04", "TRANSLATION / DECODER", PURPLE,
         "Maps features to intent:\nLDA/SVM, Deep EEG/Conformer,\nFoundation Models (LaBraM),\nor transparent population vectors."),
        ("05", "ACTION & FEEDBACK", GREEN,
         "Drives cursor, synthetic voice,\nbionic arm, wheelchair, or RNS.\nVisual/tactile/haptic return\ncloses the brain–machine loop."),
    ]

    w_box = 0.174
    gap = 0.022
    x_start = 0.021
    y_box = 0.25
    h_box = 0.59

    for i, (num, title, col, desc) in enumerate(steps):
        x = x_start + i * (w_box + gap)
        rounded_box(axP, x, y_box, w_box, h_box, fc=WELL, ec=col, lw=1.3, r=0.018, zorder=2)
        axP.text(x + 0.012, y_box + h_box - 0.095, f"STEP {num}", fontsize=8.5,
                 fontweight="bold", color=col, family="DejaVu Sans Mono", zorder=4)
        axP.text(x + 0.012, y_box + h_box - 0.185, title, fontsize=9.0,
                 fontweight="bold", color=INK, zorder=4)
        axP.plot([x + 0.012, x + w_box - 0.012], [y_box + h_box - 0.23, y_box + h_box - 0.23],
                 color=BORDER, lw=1.0, zorder=3)
        axP.text(x + 0.012, y_box + h_box - 0.28, desc, fontsize=7.9,
                 color=INK_SUB, va="top", linespacing=1.42, zorder=4)

        if i < 4:
            axP.annotate("", xy=(x + w_box + gap - 0.002, y_box + h_box * 0.5),
                         xytext=(x + w_box + 0.002, y_box + h_box * 0.5),
                         arrowprops=dict(arrowstyle="-|>", color=GOLD_BRIGHT, lw=2.0), zorder=5)

    # Closed-loop return arrow along the bottom of the pipeline card
    axP.plot([0.895, 0.895, 0.108, 0.108], [0.25, 0.10, 0.10, 0.235],
             color=GOLD, lw=2.0, ls="-", zorder=4)
    axP.annotate("", xy=(0.108, 0.25), xytext=(0.108, 0.21),
                 arrowprops=dict(arrowstyle="-|>", color=GOLD, lw=2.2), zorder=5)
    rounded_box(axP, 0.31, 0.045, 0.38, 0.115, fc="#17140d", ec=GOLD, lw=1.1, r=0.014, zorder=5)
    axP.text(0.50, 0.102, "CLOSED-LOOP SENSORY FEEDBACK  ·  NEUROPLASTICITY CO-ADAPTATION",
             fontsize=8.6, fontweight="bold", color=GOLD_BRIGHT, ha="center", va="center",
             family="DejaVu Sans Mono", zorder=6)

    # Bottom Panel: 5 Canonical BCI Paradigms with physiological signature waveforms
    axM = fig.add_axes([0.032, 0.055, 0.936, 0.39], facecolor=CARD)
    axM.set_xlim(0, 1)
    axM.set_ylim(0, 1)
    axM.axis("off")
    rounded_box(axM, 0, 0, 1, 1, fc=CARD, ec=BORDER, lw=1.2, r=0.025, zorder=0)
    axM.text(0.022, 0.918, "THE FIVE CANONICAL BCI PARADIGMS (ACTIVE · REACTIVE · PASSIVE · THERAPEUTIC)",
             fontsize=10, fontweight="bold", color=GOLD, family="DejaVu Sans Mono")

    paradigms = [
        ("ACTIVE BCI", "Motor Imagery (ERD)", GOLD,
         "Imagine left/right hand move;\nMu/Beta power drops over\ncontralateral motor cortex.\nUse: Stroke rehab + FES, drones."),
        ("REACTIVE BCI", "P300 Speller", CYAN,
         "Flashing letter matrix triggers\nautomatic +300 ms ERP peak\nwhen target symbol lights up.\nUse: ALS hands-free spelling."),
        ("REACTIVE BCI", "SSVEP Flicker", PURPLE,
         "Gazing at 10 Hz vs. 15 Hz targets\ndrives matching occipital cortex\nspectral resonance spikes.\nUse: Fast low-training menus."),
        ("PASSIVE BCI", "Neuroergonomics", TEAL,
         "No voluntary command; system\ntracks workload, fatigue, stress\n& trust via EEG/fNIRS.\nUse: Adaptive cockpits & HRI."),
        ("THERAPEUTIC", "Closed-Loop RNS", RED,
         "Intracranial monitor detects\npre-ictal spike onset and fires\ngentle pulse to halt seizure.\nUse: Drug-resistant epilepsy."),
    ]

    for i, (mode, name, col, note) in enumerate(paradigms):
        x = x_start + i * (w_box + gap)
        rounded_box(axM, x, 0.055, w_box, 0.81, fc=WELL, ec=BORDER, lw=1.0, r=0.018, zorder=2)
        axM.text(x + 0.011, 0.815, mode, fontsize=7.6, fontweight="bold", color=col,
                 family="DejaVu Sans Mono", zorder=4)
        axM.text(x + 0.011, 0.745, name, fontsize=9.8, fontweight="bold", color=INK, zorder=4)
        axM.text(x + 0.011, 0.345, note, fontsize=7.55, color=INK_SUB, va="top", linespacing=1.38, zorder=4)

        # Mini physiological plot inside each paradigm card
        fig_x = 0.032 + (x + 0.012) * 0.936
        fig_w = (w_box - 0.024) * 0.936
        ax_s = fig.add_axes([fig_x, 0.215, fig_w, 0.115], facecolor="#070a0f")
        for sp in ("top", "right"):
            ax_s.spines[sp].set_visible(False)
        ax_s.tick_params(colors=INK_MUTED, labelsize=6.5, length=2)

        if i == 0:  # MI ERD
            tt = np.linspace(0, 4, 240)
            mu_p = 1.0 - 0.62 * (1 / (1 + np.exp(-6 * (tt - 1.3)))) + 0.55 * (1 / (1 + np.exp(-5 * (tt - 3.0))))
            ax_s.plot(tt, mu_p, color=GOLD, lw=1.8)
            ax_s.axvspan(1.2, 2.9, color=GOLD, alpha=0.14)
            ax_s.text(2.05, 0.48, "ERD -58%", fontsize=6.8, color=GOLD_BRIGHT, ha="center", fontweight="bold")
            ax_s.set_ylim(0.15, 1.2)
            ax_s.set_xticks([0, 2, 4]); ax_s.set_xticklabels(["0s", "2s", "4s"])
            ax_s.set_yticks([])
        elif i == 1:  # P300
            tt = np.linspace(-100, 700, 240)
            targ = 6.8 * np.exp(-((tt - 305) / 55) ** 2) - 1.4 * np.exp(-((tt - 180) / 35) ** 2)
            nont = 0.5 * np.sin(tt / 70.0)
            ax_s.plot(tt, nont, color=INK_MUTED, lw=1.0, ls="--")
            ax_s.plot(tt, targ, color=CYAN, lw=1.9)
            ax_s.axvline(300, color=GOLD, ls=":", lw=0.9)
            ax_s.text(320, 6.2, "+300 ms", fontsize=6.8, color=CYAN, fontweight="bold")
            ax_s.set_ylim(-2.5, 8.2)
            ax_s.set_xticks([0, 300, 600]); ax_s.set_xticklabels(["0", "300ms", "600"])
            ax_s.set_yticks([])
        elif i == 2:  # SSVEP PSD
            ff = np.linspace(4, 24, 240)
            psd = 0.8 + 7.5 * np.exp(-((ff - 10.0) / 0.38) ** 2) + 5.2 * np.exp(-((ff - 15.0) / 0.38) ** 2)
            ax_s.plot(ff, psd, color=PURPLE, lw=1.7)
            ax_s.fill_between(ff, 0, psd, color=PURPLE, alpha=0.18)
            ax_s.text(10, 8.6, "10Hz", fontsize=6.8, color=INK, ha="center", fontweight="bold")
            ax_s.text(15, 6.3, "15Hz", fontsize=6.8, color=INK, ha="center", fontweight="bold")
            ax_s.set_ylim(0, 10.2)
            ax_s.set_xticks([5, 10, 15, 20]); ax_s.set_xticklabels(["5", "10", "15", "20Hz"])
            ax_s.set_yticks([])
        elif i == 3:  # Passive workload
            tt = np.linspace(0, 10, 180)
            wl = 0.32 + 0.48 * np.exp(-((tt - 5.2) / 2.1) ** 2) + 0.05 * np.sin(3 * tt)
            ax_s.axhline(0.68, color=ORANGE, ls="--", lw=0.9)
            ax_s.plot(tt, wl, color=TEAL, lw=1.8)
            ax_s.fill_between(tt, 0.68, np.maximum(wl, 0.68), color=ORANGE, alpha=0.22)
            ax_s.text(5.2, 0.84, "Adapt UI", fontsize=6.8, color=ORANGE, ha="center", fontweight="bold")
            ax_s.set_ylim(0.1, 1.05)
            ax_s.set_xticks([0, 5, 10]); ax_s.set_xticklabels(["Low", "Peak", "Recov"])
            ax_s.set_yticks([])
        else:  # RNS seizure arrest
            tt = np.linspace(0, 4, 400)
            sig = np.zeros_like(tt)
            m1 = tt < 1.3
            m2 = (tt >= 1.3) & (tt < 2.2)
            m3 = (tt >= 2.2) & (tt < 2.45)
            m4 = tt >= 2.45
            sig[m1] = 0.14 * np.sin(2 * np.pi * 6 * tt[m1])
            sig[m2] = 0.85 * np.sin(2 * np.pi * 19 * tt[m2]) * (0.6 + 0.4 * np.sin(2 * np.pi * 3 * tt[m2]))
            sig[m3] = 1.0 * np.sign(np.sin(2 * np.pi * 24 * tt[m3]))
            sig[m4] = 0.15 * np.sin(2 * np.pi * 7 * tt[m4]) * np.exp(-(tt[m4] - 2.45) * 0.4)
            ax_s.plot(tt[m1], sig[m1], color=INK_SUB, lw=1.1)
            ax_s.plot(tt[m2], sig[m2], color=RED, lw=1.4)
            ax_s.axvspan(2.2, 2.45, color=GOLD, alpha=0.28)
            ax_s.plot(tt[m3], sig[m3], color=GOLD_BRIGHT, lw=1.6)
            ax_s.plot(tt[m4], sig[m4], color=GREEN, lw=1.2)
            ax_s.text(2.33, 1.06, "RNS", fontsize=6.6, color=GOLD_BRIGHT, ha="center", fontweight="bold",
                      bbox=dict(boxstyle="round,pad=0.15", facecolor=BG, edgecolor=GOLD, lw=0.7))
            ax_s.set_ylim(-1.18, 1.32)
            ax_s.set_xticks([0.6, 1.75, 3.2]); ax_s.set_xticklabels(["Base", "Ictal", "Arrest"])
            ax_s.set_yticks([])

    add_footer(fig, "Sources: Vidal (1973); Farwell & Donchin (1988); Makeig et al. (1996); Wolpaw et al. (2002); Zander & Kothe (2011); Kothe et al. LSL (2025).")
    out = OUT_DIR / "kb_bci_pipeline_paradigms.jpg"
    fig.savefig(out, dpi=130, facecolor=BG, pil_kwargs={"quality": 93})
    plt.close(fig)
    print("Saved", out)


# ==============================================================================
# DIAGRAM 3: 5-Layer Neural Sensing Depth Stack + Spatial/Temporal Trade-Off
# ==============================================================================
def build_sensing_invasiveness_loop():
    fig = plt.figure(figsize=(16, 9.8), dpi=130, facecolor=BG)
    add_header(
        fig,
        "CHAPTER 03 · SENSING MODALITIES & NEURAL DEPTH",
        "The 5-Layer Neural Sensing Stack: Surgical Depth vs. Signal Bandwidth",
        "Cranial bone blurs electrical fields outward — defining the core neuroengineering trade-off between signal fidelity and surgical risk."
    )

    # Left Card: Real 3T Sagittal MRI + Real 3D Meninges Cutaway + 5 Depth Callouts
    axL = fig.add_axes([0.032, 0.055, 0.545, 0.79], facecolor=CARD)
    axL.set_xlim(0, 1)
    axL.set_ylim(0, 1)
    axL.axis("off")
    rounded_box(axL, 0, 0, 1, 1, fc=CARD, ec=BORDER, lw=1.2, r=0.025, zorder=0)
    axL.text(0.03, 0.952, "ANATOMICAL DEPTH STACK (3T SAGITTAL MRI + 3D MENINGEAL LAYERS)",
             fontsize=9.8, fontweight="bold", color=GOLD, family="DejaVu Sans Mono")

    # Sagittal MRI on left side
    mri = load_vignetted(ASSETS_EA / "mri_sagittal_brain.jpg", size=(520, 520),
                         circular=False, contrast=1.18, brightness=1.08)
    axL.imshow(mri, extent=[0.025, 0.505, 0.25, 0.90], aspect="auto", zorder=2)

    # Circular zoomed Meninges & Cortical Cutaway inset (bottom-left overlap)
    men = load_vignetted(ASSETS_EA / "meninges_layers.jpg", size=(360, 360),
                         circular=True, contrast=1.15, brightness=1.05)
    axL.imshow(men, extent=[0.18, 0.50, 0.04, 0.44], aspect="auto", zorder=4)
    circ = Circle((0.34, 0.24), 0.162, fill=False, edgecolor=GOLD, linewidth=2.2, zorder=5)
    axL.add_patch(circ)
    axL.text(0.34, 0.016, "CORTICAL LAYER MAGNIFICATION (SCALP → DURA → PIA → CORTEX)",
             fontsize=7.3, color=GOLD_BRIGHT, ha="center", family="DejaVu Sans Mono", zorder=6)

    # 5 Depth Layer cards stacked cleanly on the right side of axL
    layers = [
        ("1", "Non-Invasive Wearable", "Scalp EEG · fNIRS · Ear-EEG · OPM-MEG",
         "Outside skin; zero surgery; skull attenuates high-gamma.", (0.28, 0.855), CYAN),
        ("2", "Sub-Scalp Implant", "Under Skin, Outside Skull (Epiminder · UNEEG)",
         "3-year continuous epilepsy telemetry; no craniotomy.", (0.35, 0.815), TEAL),
        ("3", "Endovascular Stentrode", "Inside Cerebral Blood Vessel (Synchron)",
         "Jugular catheter mesh; avoids open skull surgery.", (0.29, 0.305), GOLD),
        ("4", "Cortical Surface Film", "ECoG / Epidural (Precision Layer 7 · INBRAIN · NEO)",
         "Rests gently on cortex without piercing neural tissue.", (0.39, 0.225), ORANGE),
        ("5", "Penetrating Microelectrodes", "Inside Cortex (Utah Array · Neuralink N1 · Paradromics · Axoft)",
         "Single-neuron spikes; peak speech/cursor bandwidth.", (0.355, 0.135), RED),
    ]

    for idx, (num, title, ex, note, anchor, col) in enumerate(layers):
        y0 = 0.775 - idx * 0.175
        rounded_box(axL, 0.545, y0, 0.43, 0.152, fc=WELL, ec=col, lw=1.2, r=0.016, zorder=4)
        axL.text(0.562, y0 + 0.108, f"LAYER {num} · {title}", fontsize=9.1, fontweight="bold", color=col, zorder=5)
        axL.text(0.562, y0 + 0.068, ex, fontsize=7.6, color=INK, zorder=5)
        axL.text(0.562, y0 + 0.025, note, fontsize=7.2, color=INK_SUB, zorder=5)
        axL.annotate("", xy=anchor, xytext=(0.545, y0 + 0.076),
                     arrowprops=dict(arrowstyle="-|>", color=col, lw=1.4, alpha=0.9), zorder=6)
        axL.scatter([anchor[0]], [anchor[1]], s=42, color=col, edgecolor=BG, linewidth=1.3, zorder=7)

    # Right Card: Quantitative Spatial vs Temporal Resolution Quadrant + Neuromodulation Strip
    axR_bg = fig.add_axes([0.595, 0.055, 0.373, 0.79], facecolor=CARD)
    axR_bg.set_xlim(0, 1)
    axR_bg.set_ylim(0, 1)
    axR_bg.axis("off")
    rounded_box(axR_bg, 0, 0, 1, 1, fc=CARD, ec=BORDER, lw=1.2, r=0.025, zorder=0)
    axR_bg.text(0.045, 0.952, "SPATIAL VS. TEMPORAL RESOLUTION LANDSCAPE",
                fontsize=9.8, fontweight="bold", color=GOLD, family="DejaVu Sans Mono")
    axR_bg.text(0.045, 0.916, "Log-scale physical trade-off across 10 neural sensing modalities",
                fontsize=8.5, color=INK_SUB)

    axS = fig.add_axes([0.635, 0.355, 0.312, 0.395], facecolor=WELL)
    axS.set_xscale("log")
    axS.set_yscale("log")
    axS.set_xlim(0.5, 15000)      # Temporal resolution (ms): 0.5 ms to 15 s
    axS.set_ylim(0.02, 80)        # Spatial resolution (mm): 20 µm to 80 mm
    axS.invert_xaxis()            # Faster (left->right? No: put 1ms on right or left? Keep faster on left, label clearly!)
    axS.invert_xaxis()            # Actually keep 1 ms on LEFT (faster) -> 10 s on RIGHT (slower)
    axS.invert_yaxis()            # Finer spatial (0.05 mm) at TOP, coarser (50 mm) at BOTTOM!
    axS.grid(True, which="major", color=BORDER, ls="--", lw=0.6, alpha=0.65)
    axS.set_xlabel("Temporal Resolution (ms — Faster Left)", fontsize=8.4, color=INK_SUB)
    axS.set_ylabel("Spatial Resolution (mm — Finer Top)", fontsize=8.4, color=INK_SUB)
    axS.tick_params(colors=INK_MUTED, labelsize=7.5)
    axS.set_xticks([1, 10, 100, 1000, 10000])
    axS.set_xticklabels(["1 ms", "10 ms", "100 ms", "1 s", "10 s"])
    axS.set_yticks([0.05, 0.5, 5, 50])
    axS.set_yticklabels(["50 µm", "0.5 mm", "5 mm", "50 mm"])
    for sp in ("top", "right"):
        axS.spines[sp].set_visible(False)

    # Ideal corner highlight
    axS.axvspan(0.5, 12, ymin=0.62, ymax=1.0, color=GOLD, alpha=0.07)
    axS.text(0.7, 0.032, "HIGHEST BANDWIDTH\n(SURGICAL)", fontsize=7.0,
             color=GOLD, fontweight="bold", family="DejaVu Sans Mono")

    pts = [
        ("Intracortical\nSpikes", 1.0, 0.06, RED, (10, -4)),
        ("ECoG / Layer 7", 2.5, 0.7, ORANGE, (10, -6)),
        ("Endovascular", 5.0, 3.2, GOLD, (10, -4)),
        ("Sub-Scalp", 4.0, 14.0, TEAL, (10, -5)),
        ("Scalp EEG", 2.0, 34.0, CYAN, (10, 2)),
        ("Ear-EEG", 3.5, 50.0, CYAN, (10, -2)),
        ("OPM-MEG", 2.2, 6.5, PURPLE, (10, -6)),
        ("fUS / tFUS", 220, 0.45, GREEN, (-8, -16)),
        ("fMRI (BOLD)", 1800, 1.4, INK_SUB, (-10, 10)),
        ("fNIRS / TD-fNIRS", 1200, 12.0, TEAL, (-22, 10)),
    ]
    for lbl, tx, sy, col, ofs in pts:
        axS.scatter([tx], [sy], s=95, color=col, edgecolor=BG, linewidth=1.3, zorder=5)
        axS.annotate(lbl, (tx, sy), xytext=ofs, textcoords="offset points",
                     fontsize=7.3, fontweight="bold", color=col,
                     ha="left" if ofs[0] >= 0 else "center", zorder=6)

    # Bottom section of Right Card: Neuromodulation ("Writing to the Brain") + Peripheral Fusion
    rounded_box(axR_bg, 0.045, 0.035, 0.91, 0.275, fc=WELL, ec=BORDER_GOLD, lw=1.0, r=0.018, zorder=3)
    axR_bg.text(0.075, 0.275, "WRITING TO THE BRAIN & PERIPHERAL FUSION",
                fontsize=8.8, fontweight="bold", color=GOLD, family="DejaVu Sans Mono", zorder=4)
    mods = [
        ("TMS / Robotic TMS", "Magnetic pulses through skull (SAINT depression; visor2)", CYAN),
        ("tFUS & Temporal Interference", "Non-invasive deep-brain focus (hippocampus, Nudge, Merge)", GREEN),
        ("sEMG + Wearable Ultrasound", "Motor-unit decomposition (Delsys) & <$5 graphene EMD patch", GOLD),
        ("Multimodal LSL Sync", "EEG + fNIRS + ECG/PPG + EDA + IMU aligned <1 ms", PURPLE),
    ]
    for j, (m_t, m_d, m_c) in enumerate(mods):
        yy = 0.222 - j * 0.055
        axR_bg.scatter([0.082], [yy + 0.007], s=26, color=m_c, zorder=5)
        axR_bg.text(0.11, yy + 0.011, m_t, fontsize=8.0, fontweight="bold", color=INK, va="center", zorder=5)
        axR_bg.text(0.11, yy - 0.014, m_d, fontsize=7.1, color=INK_SUB, va="center", zorder=5)

    add_footer(fig, "Sources: BCI, HCI & Neuroscience Guide (Dec 2026); Real 3T Sagittal MRI & 3D Meninges Bio-Scan Renders; Violante (Nat. Neurosci. 2023).")
    out = OUT_DIR / "kb_sensing_invasiveness_loop.jpg"
    fig.savefig(out, dpi=130, facecolor=BG, pil_kwargs={"quality": 93})
    plt.close(fig)
    print("Saved", out)


# ==============================================================================
# DIAGRAM 4: Epilepsy Neurotech Scorecard (MORTEMUS, NeuroPace RNS, SeizeIT2)
# ==============================================================================
def build_epilepsy_scorecard():
    fig = plt.figure(figsize=(16, 10.6), dpi=130, facecolor=BG)
    add_header(
        fig,
        "CHAPTER 04 · APPLIED CLINICAL NEUROTECHNOLOGY",
        "Epilepsy Neurotech Scorecard: Post-Seizure SUDEP Window, RNS Outcomes & SeizeIT2 Scale",
        "~3.4M Americans live with epilepsy (~1/3 drug-resistant). Tiered sensing links nocturnal convulsive alerts, open focal AI, and closed-loop RNS."
    )

    # Panel 1: MORTEMUS Timeline
    ax1 = fig.add_axes([0.032, 0.635, 0.936, 0.21], facecolor=CARD)
    ax1.set_xlim(0, 1)
    ax1.set_ylim(0, 1)
    ax1.axis("off")
    rounded_box(ax1, 0, 0, 1, 1, fc=CARD, ec=BORDER, lw=1.2, r=0.022, zorder=0)
    ax1.text(0.02, 0.84, "1 · MORTEMUS POST-SEIZURE SUDEP WINDOW (MINUTES AFTER GTCS END — LANCET NEUROLOGY 2013)",
             fontsize=9.8, fontweight="bold", color=GOLD, family="DejaVu Sans Mono")
    rounded_box(ax1, 0.725, 0.77, 0.255, 0.16, fc="#2b1215", ec=RED, lw=1.0, r=0.015, zorder=3)
    ax1.text(0.852, 0.85, "●  14 of 16 SUDEP cases occurred at night",
             fontsize=8.4, fontweight="bold", color=RED, ha="center", va="center", zorder=4)

    # Timeline bar scaled 0..15 min across x = 0.02..0.98
    x0, xw = 0.02, 0.96
    # 0-3 min (20%), 3-11 min (53.3%), 11-15 min (26.7%)
    w1, w2, w3 = xw * (3 / 15), xw * (8 / 15), xw * (4 / 15)
    rounded_box(ax1, x0, 0.54, w1 - 0.005, 0.16, fc="#c2651a", ec=ORANGE, lw=1.0, r=0.014, zorder=3)
    rounded_box(ax1, x0 + w1, 0.54, w2 - 0.005, 0.16, fc="#b91c1c", ec=RED, lw=1.0, r=0.014, zorder=3)
    rounded_box(ax1, x0 + w1 + w2, 0.54, w3, 0.16, fc="#5c1118", ec="#f43f5e", lw=1.0, r=0.014, zorder=3)

    ax1.text(x0 + w1 / 2, 0.62, "0–3 min", fontsize=9.5, fontweight="bold", color=INK, ha="center", va="center", zorder=4)
    ax1.text(x0 + w1 + w2 / 2, 0.62, "3–11 min  (Critical Intervention Window)", fontsize=9.5, fontweight="bold", color=INK, ha="center", va="center", zorder=4)
    ax1.text(x0 + w1 + w2 + w3 / 2, 0.62, "11–15 min", fontsize=9.5, fontweight="bold", color=INK, ha="center", va="center", zorder=4)

    # 3 descriptive cards below bar
    cards_m = [
        (0.02, 0.305, ORANGE, "0–3 MIN · ONSET",
         "Tachycardia & Rapid Breathing (18–50/min)\nAll patients alive on EEG at GTCS end"),
        (0.345, 0.31, RED, "3–11 MIN · CRITICAL WINDOW",
         "Cardiorespiratory Collapse → Terminal Apnea (≤11 min)\nPre-Bötzinger brainstem hypoxia precedes arrest"),
        (0.675, 0.305, "#f43f5e", "11–15 MIN · TERMINAL",
         "Cardiac Arrest / Asystole (5.1 / 1,000 py EMU)\nLast breath preceded asystole in 10/10 monitored cases"),
    ]
    for cx, cw, col, hd, bd in cards_m:
        rounded_box(ax1, cx, 0.07, cw, 0.40, fc=WELL, ec=col, lw=1.0, r=0.015, zorder=3)
        ax1.text(cx + 0.014, 0.36, hd, fontsize=8.3, fontweight="bold", color=col, family="DejaVu Sans Mono", zorder=4)
        ax1.text(cx + 0.014, 0.28, bd, fontsize=8.0, color=INK_SUB, va="top", linespacing=1.35, zorder=4)

    # Panel 2: NeuroPace RNS Median Seizure Reduction Curves
    ax2_bg = fig.add_axes([0.032, 0.255, 0.936, 0.355], facecolor=CARD)
    ax2_bg.set_xlim(0, 1)
    ax2_bg.set_ylim(0, 1)
    ax2_bg.axis("off")
    rounded_box(ax2_bg, 0, 0, 1, 1, fc=CARD, ec=BORDER, lw=1.2, r=0.022, zorder=0)
    ax2_bg.text(0.02, 0.90, "2 · NEUROPACE RNS CLOSED-LOOP MEDIAN SEIZURE REDUCTION OVER TIME (%)",
                fontsize=9.8, fontweight="bold", color=GOLD, family="DejaVu Sans Mono")
    rounded_box(ax2_bg, 0.72, 0.855, 0.26, 0.105, fc="#17140d", ec=GOLD, lw=1.0, r=0.014, zorder=3)
    ax2_bg.text(0.85, 0.907, "RNS SUDEP Rate: 2.8 / 1,000 patient-years",
                fontsize=8.3, fontweight="bold", color=GOLD_BRIGHT, ha="center", va="center", zorder=4)

    ax2 = fig.add_axes([0.082, 0.305, 0.655, 0.255], facecolor=WELL)
    yrs_ltt = np.arange(1, 10)
    ltt = np.array([44, 53, 58, 62, 63, 67, 72, 73, 75])
    yrs_rwo = np.array([1, 2, 3])
    rwo = np.array([67, 75, 82])

    ax2.grid(True, axis="y", color=BORDER, ls="--", lw=0.7, alpha=0.7)
    ax2.plot(yrs_ltt, ltt, color=GOLD, lw=2.6, marker="o", markersize=7, markerfacecolor=GOLD_BRIGHT,
             markeredgecolor=BG, markeredgewidth=1.2, label="9-Year Prospective LTT Study (n=230)")
    ax2.fill_between(yrs_ltt, 0, ltt, color=GOLD, alpha=0.08)

    ax2.plot(yrs_rwo, rwo, color=CYAN, lw=2.8, marker="o", markersize=8, markerfacecolor=CYAN,
             markeredgecolor=BG, markeredgewidth=1.2, label="Real-World Outcomes Cohort (n=150)")
    ax2.fill_between(yrs_rwo, 0, rwo, color=CYAN, alpha=0.10)

    for x, y in zip([1, 2, 3, 9], [44, 53, 58, 75]):
        ax2.text(x, y - 9.5 if x < 9 else y + 5.5, f"{y}%", fontsize=9.0, fontweight="bold",
                 color=GOLD_BRIGHT, ha="center")
    for x, y in zip(yrs_rwo, rwo):
        ax2.text(x, y + 5.5, f"{y}%", fontsize=9.2, fontweight="bold", color=CYAN, ha="center")

    ax2.annotate("Real-World Outcomes: 82% at Yr 3+\nRetrospective cohort (n=150, Razavi 2020)",
                 xy=(3.05, 82), xytext=(3.45, 85), fontsize=8.5, fontweight="bold", color=CYAN,
                 va="center")
    ax2.annotate("9-Year LTT Study: 75% at Yr 9\n(n=230, Nair Neurology 2020)",
                 xy=(9.0, 75), xytext=(6.65, 53), fontsize=8.4, fontweight="bold", color=GOLD_BRIGHT,
                 arrowprops=dict(arrowstyle="-|>", color=GOLD, lw=1.2))

    ax2.set_xlim(0.7, 9.4)
    ax2.set_ylim(0, 102)
    ax2.set_xticks(yrs_ltt)
    ax2.set_xticklabels([f"Yr {k}" for k in yrs_ltt], fontsize=8.5, color=INK_SUB)
    ax2.set_yticks([0, 25, 50, 75, 100])
    ax2.set_yticklabels(["0%", "25%", "50%", "75%", "100%"], fontsize=8.5, color=INK_SUB)
    ax2.set_xlabel("Years Post-Implant", fontsize=8.8, color=INK_SUB)
    for sp in ("top", "right"):
        ax2.spines[sp].set_visible(False)

    # Right summary box beside RNS plot
    rounded_box(ax2_bg, 0.805, 0.14, 0.175, 0.66, fc=WELL, ec=BORDER, lw=1.0, r=0.016, zorder=3)
    ax2_bg.text(0.822, 0.72, "LTT KEY OUTCOMES", fontsize=8.2, fontweight="bold", color=GOLD, family="DejaVu Sans Mono", zorder=4)
    stats_rns = [
        ("73%", "Responder rate (≥50% drop)", GREEN),
        ("35%", "Super-responders (≥90%)", CYAN),
        ("18%", "≥12 mo seizure freedom", GOLD_BRIGHT),
        ("4.1%", "Per-procedure infection risk", ORANGE),
        ("2.7%", "Non-seizure hemorrhage", RED),
    ]
    for k, (val, lbl, col) in enumerate(stats_rns):
        yy = 0.61 - k * 0.105
        ax2_bg.text(0.822, yy, val, fontsize=11.5, fontweight="bold", color=col, zorder=4)
        ax2_bg.text(0.822, yy - 0.042, lbl, fontsize=7.2, color=INK_SUB, zorder=4)

    # Panel 3: SeizeIT2 Open Wearable Focal Epilepsy Benchmark (2025)
    ax3 = fig.add_axes([0.032, 0.055, 0.936, 0.18], facecolor=CARD)
    ax3.set_xlim(0, 1)
    ax3.set_ylim(0, 1)
    ax3.axis("off")
    rounded_box(ax3, 0, 0, 1, 1, fc=CARD, ec=BORDER, lw=1.2, r=0.022, zorder=0)
    ax3.text(0.02, 0.81, "3 · SEIZEIT2 OPEN WEARABLE FOCAL EPILEPSY BENCHMARK (SCIENTIFIC DATA, JULY 2025)",
             fontsize=9.8, fontweight="bold", color=GOLD, family="DejaVu Sans Mono")
    rounded_box(ax3, 0.73, 0.74, 0.25, 0.17, fc=WELL, ec=TEAL, lw=1.0, r=0.014, zorder=3)
    ax3.text(0.855, 0.825, "5 European Centers · Open BIDS (CC0)",
             fontsize=8.2, fontweight="bold", color=TEAL, ha="center", va="center", zorder=4)

    tiles = [
        ("125", "Patients", "Focal epilepsy cohort (6.3g Byteflies Sensor Dot)", CYAN),
        ("11,626", "Wearable Hours", "Synchronized 250 Hz behind-the-ear recordings", GOLD_BRIGHT),
        ("883", "Focal Seizures", "316 aware + 391 impaired awareness (mean 58 s)", GREEN),
        ("4", "Modalities", "Behind-ear EEG · ECG · EMG · 25 Hz MOV (IMU)", PURPLE),
    ]
    for idx, (big, ttl, sub, col) in enumerate(tiles):
        tx = 0.02 + idx * 0.244
        rounded_box(ax3, tx, 0.09, 0.228, 0.59, fc=WELL, ec=col, lw=1.1, r=0.016, zorder=3)
        ax3.text(tx + 0.016, 0.47, big, fontsize=19, fontweight="bold", color=col, zorder=4)
        ax3.text(tx + 0.016, 0.30, ttl, fontsize=9.2, fontweight="bold", color=INK, zorder=4)
        ax3.text(tx + 0.016, 0.16, sub, fontsize=7.2, color=INK_SUB, zorder=4)

    add_footer(fig, "Caveat (2026 AES / Epilepsy Foundation / Danny Did): Wearables aid convulsive alerts but lack proven SUDEP prevention. Sources: Ryvlin 2013; Nair 2020; Razavi 2020; Bhagubai 2025.")
    out = OUT_DIR / "kb_epilepsy_scorecard.jpg"
    fig.savefig(out, dpi=130, facecolor=BG, pil_kwargs={"quality": 93})
    plt.close(fig)
    print("Saved", out)


# ==============================================================================
# DIAGRAM 5: 2026 Social Human-Robot Trust & Oxytocin Vigilance Pathway
# ==============================================================================
def build_hri_trust_pathway():
    fig = plt.figure(figsize=(16, 9.4), dpi=130, facecolor=BG)
    add_header(
        fig,
        "CHAPTER 04 · NEUROERGONOMICS & HUMAN–ROBOT TEAMING (SCIENCE ROBOTICS, JULY 2026)",
        "\"Expressiveness Is Not Free\": Prefrontal Norm Violation & Oxytocin Vigilance in HRI",
        "Topoglu, Krueger, de Visser & Ayaz (2026, n=50, 2.5-hr Pepper HRI): Human-like gestures accelerate rapport — and amplify trust collapse upon social errors."
    )

    # Load photorealistic 3D Prefrontal Cortex highlight!
    pfc_hot = load_vignetted(ASSETS_BR / "hero_prefrontal-cortex.png", size=(360, 280),
                             circular=False, contrast=1.18, brightness=1.08)
    pfc_calm = load_vignetted(ASSETS_BR / "hero_base.png", size=(360, 280),
                              circular=False, contrast=1.05, brightness=0.88)

    # TOP TRACK: EXPRESSIVE ROBOT ERROR
    axT = fig.add_axes([0.032, 0.48, 0.936, 0.365], facecolor=CARD)
    axT.set_xlim(0, 1)
    axT.set_ylim(0, 1)
    axT.axis("off")
    rounded_box(axT, 0, 0, 1, 1, fc="#130f12", ec=RED, lw=1.3, r=0.024, zorder=0)
    axT.text(0.02, 0.90, "PATHWAY A · EXPRESSIVE HUMANOID ROBOT (EYE CONTACT, NODDING, GESTURES, \"UH-HUH\")",
             fontsize=9.6, fontweight="bold", color=RED, family="DejaVu Sans Mono")

    # 4 stages across Pathway A
    stages_a = [
        (0.02, 0.21, "01 · SOCIAL ERROR", ORANGE,
         "Interrupts participant, gives\nillogical arguments & irrelevant\nremarks in Session 3 after 2\nrapport-building sessions."),
        (0.265, 0.23, "02 · dlPFC ↔ mPFC SURGE", CYAN,
         "Wearable fNIRS records tight\nprefrontal coupling — coded\nas an interpersonal social\nnorm violation."),
        (0.53, 0.21, "03 · OXYTOCIN ALARM", GOLD,
         "Salivary oxytocin rises across\n3 timed samples — acting as\nan evolutionary vigilance\nwarning, not bonding."),
        (0.775, 0.205, "04 · TRUST COLLAPSE", RED,
         "Perceived trust drops sharply;\nrobot influence over human\ndecisions is slashed by\nMORE THAN HALF (>50%)."),
    ]
    for idx, (sx, sw, stitle, scol, sdesc) in enumerate(stages_a):
        rounded_box(axT, sx, 0.08, sw, 0.76, fc=WELL, ec=scol, lw=1.15, r=0.018, zorder=2)
        axT.text(sx + 0.012, 0.76, stitle, fontsize=8.8, fontweight="bold", color=scol, family="DejaVu Sans Mono", zorder=4)
        axT.text(sx + 0.012, 0.33, sdesc, fontsize=7.8, color=INK_SUB, va="top", linespacing=1.38, zorder=4)
        if idx < 3:
            nxt_x = stages_a[idx + 1][0]
            axT.annotate("", xy=(nxt_x - 0.004, 0.47), xytext=(sx + sw + 0.004, 0.47),
                         arrowprops=dict(arrowstyle="-|>", color=RED, lw=2.2), zorder=5)

    # Visual inside Stage 1A (Social Error Alert Gauge)
    axT.text(0.125, 0.56, "HIGH SOCIAL\nEXPECTATION", fontsize=10.5, fontweight="bold",
             color=ORANGE, ha="center", va="center", zorder=4)
    axT.text(0.125, 0.43, "Norm Breach Triggered", fontsize=7.6, color=RED, ha="center", zorder=4)

    # Visual inside Stage 2A: Real 3D Prefrontal Cortex glowing render!
    axT.imshow(pfc_hot, extent=[0.285, 0.475, 0.35, 0.72], aspect="auto", zorder=3)
    axT.text(0.38, 0.37, "dlPFC ↔ mPFC COUPLING ▲", fontsize=7.4, fontweight="bold",
             color=GOLD_BRIGHT, ha="center", family="DejaVu Sans Mono", zorder=5)

    # Visual inside Stage 3A: Oxytocin vigilance bar/curve
    ax_ox = fig.add_axes([0.558, 0.642, 0.145, 0.095], facecolor="#070a0f")
    ax_ox.bar(["S1", "S2", "S3"], [1.0, 1.04, 1.48], color=[INK_MUTED, INK_MUTED, GOLD], width=0.52)
    ax_ox.set_ylim(0, 1.82)
    ax_ox.set_ylabel("OXT", fontsize=6.8, color=INK_MUTED, labelpad=2)
    ax_ox.tick_params(colors=INK_SUB, labelsize=6.8, pad=2)
    ax_ox.text(2, 1.56, "+Vigilance", fontsize=6.8, color=GOLD_BRIGHT, ha="center", fontweight="bold")
    for sp in ("top", "right"):
        ax_ox.spines[sp].set_visible(False)

    # Visual inside Stage 4A: >50% Influence Drop graphic
    axT.text(0.878, 0.57, "−50%+", fontsize=24, fontweight="bold", color=RED, ha="center", va="center", zorder=4)
    axT.text(0.878, 0.43, "Decision Influence Lost", fontsize=7.8, fontweight="bold", color=INK, ha="center", zorder=4)

    # BOTTOM TRACK: MOTIONLESS ROBOT ERROR
    axB = fig.add_axes([0.032, 0.115, 0.936, 0.34], facecolor=CARD)
    axB.set_xlim(0, 1)
    axB.set_ylim(0, 1)
    axB.axis("off")
    rounded_box(axB, 0, 0, 1, 1, fc="#0c1016", ec=BORDER, lw=1.2, r=0.024, zorder=0)
    axB.text(0.02, 0.89, "PATHWAY B · MOTIONLESS ROBOT CONTROL (IDENTICAL SCRIPT & IDENTICAL SESSION-3 ERRORS)",
             fontsize=9.6, fontweight="bold", color=CYAN, family="DejaVu Sans Mono")

    stages_b = [
        (0.02, 0.28, "01 · SAME SCRIPTED ERROR", INK_SUB,
         "Delivers the exact same scripted\ninterruptions & illogical arguments\nwithout anthropomorphic gestures."),
        (0.345, 0.31, "02 · BASELINE PREFRONTAL fNIRS", TEAL,
         "No dlPFC–mPFC social-norm violation\nsignature; oxytocin stays at baseline."),
        (0.70, 0.28, "03 · TECHNICAL GLITCH FRAME", GREEN,
         "Participants interpret mistakes as\nexpected machine bugs — preserving\nfar more baseline task reliance."),
    ]
    for idx, (sx, sw, stitle, scol, sdesc) in enumerate(stages_b):
        rounded_box(axB, sx, 0.08, sw, 0.75, fc=WELL, ec=BORDER, lw=1.0, r=0.018, zorder=2)
        axB.text(sx + 0.014, 0.74, stitle, fontsize=8.8, fontweight="bold", color=scol, family="DejaVu Sans Mono", zorder=4)
        axB.text(sx + 0.014, 0.31, sdesc, fontsize=7.9, color=INK_SUB, va="top", linespacing=1.38, zorder=4)
        if idx < 2:
            nxt_x = stages_b[idx + 1][0]
            axB.annotate("", xy=(nxt_x - 0.005, 0.45), xytext=(sx + sw + 0.005, 0.45),
                         arrowprops=dict(arrowstyle="-|>", color=INK_SUB, lw=2.0), zorder=5)

    axB.text(0.16, 0.52, "NEUTRAL TOOL\nEXPECTATION", fontsize=10.2, fontweight="bold",
             color=INK_SUB, ha="center", va="center", zorder=4)
    axB.imshow(pfc_calm, extent=[0.405, 0.595, 0.34, 0.70], aspect="auto", zorder=3)
    axB.text(0.50, 0.36, "BASELINE PFC · NO NORM BREACH", fontsize=7.2,
             color=TEAL, ha="center", family="DejaVu Sans Mono", zorder=5)
    axB.text(0.84, 0.52, "GLITCH ≠ BETRAYAL", fontsize=11.5, fontweight="bold",
             color=GREEN, ha="center", va="center", zorder=4)
    axB.text(0.84, 0.40, "Dependability before charm", fontsize=8.0, color=INK_SUB, ha="center", zorder=4)

    # Bottom Engineering Rule Banner
    axRule = fig.add_axes([0.032, 0.052, 0.936, 0.048], facecolor="#17140d")
    axRule.set_xlim(0, 1); axRule.set_ylim(0, 1); axRule.axis("off")
    rounded_box(axRule, 0, 0, 1, 1, fc="#17140d", ec=BORDER_GOLD, lw=1.0, r=0.014)
    axRule.text(0.5, 0.5,
                "HCI DESIGN RULE:  Prioritize transparent competence & reliability BEFORE adding human-like expressiveness. (Sample caveat: n=50 healthy adult men; diverse replication needed.)",
                fontsize=8.6, fontweight="bold", color=GOLD_BRIGHT, ha="center", va="center")

    add_footer(fig, "Source: Topoglu, Krueger, de Visser & Ayaz, Science Robotics (July 2026); 3D Prefrontal Cortex Bio-Scan Render.")
    out = OUT_DIR / "kb_hri_trust_pathway.jpg"
    fig.savefig(out, dpi=130, facecolor=BG, pil_kwargs={"quality": 93})
    plt.close(fig)
    print("Saved", out)


# ==============================================================================
# DIAGRAM 6: Neural Communication Benchmarks (2023-2026)
# ==============================================================================
def build_speech_bci_benchmarks():
    fig = plt.figure(figsize=(16, 10.6), dpi=130, facecolor=BG)
    add_header(
        fig,
        "CHAPTER 06 · 2023–2026 FRONTIER BREAKTHROUGHS",
        "Neural Communication Benchmarks (2023–2026): Invasive Speech Gains vs. Non-Invasive Gap",
        "Intracortical implants reached 97.5% sustained ALS accuracy, 10 ms direct voice synthesis & 98.75% mental-password privacy gates."
    )

    # Top 4 KPI Tiles
    axK = fig.add_axes([0.032, 0.71, 0.936, 0.14], facecolor=BG)
    axK.set_xlim(0, 1); axK.set_ylim(0, 1); axK.axis("off")
    kpis = [
        ("97.5%", "Sustained ALS Speech Accuracy", "Card et al., NEJM 2024 (~32 wpm, 8.4 mos)", CYAN),
        ("10 ms", "Direct Voice Synthesis Latency", "Wairagkar et al., Nature 2025 (pitch + singing)", GOLD_BRIGHT),
        ("80 ms", "Streaming Voice & Text Frames", "Littlejohn et al., Nat. Neurosci. 2025", TEAL),
        ("98.75%", "Mental Password Unlock Gate", "Kunz et al., Cell 2025 (\"chittychittybangbang\")", GREEN),
    ]
    for i, (val, ttl, cit, col) in enumerate(kpis):
        kx = i * 0.255
        rounded_box(axK, kx, 0.05, 0.235, 0.90, fc=CARD, ec=col, lw=1.3, r=0.018)
        axK.text(kx + 0.015, 0.65, val, fontsize=22, fontweight="bold", color=col)
        axK.text(kx + 0.015, 0.37, ttl, fontsize=9.2, fontweight="bold", color=INK)
        axK.text(kx + 0.015, 0.15, cit, fontsize=7.4, color=INK_SUB)

    # Middle Chart: Word Error Rate (WER % - Lower is Better)
    axW_bg = fig.add_axes([0.032, 0.28, 0.936, 0.41], facecolor=CARD)
    axW_bg.set_xlim(0, 1); axW_bg.set_ylim(0, 1); axW_bg.axis("off")
    rounded_box(axW_bg, 0, 0, 1, 1, fc=CARD, ec=BORDER, lw=1.2, r=0.022)
    axW_bg.text(0.022, 0.915, "WORD ERROR RATE (WER % — LOWER IS BETTER · 0% = PERFECT TRANSCRIPTION)",
                fontsize=9.8, fontweight="bold", color=GOLD, family="DejaVu Sans Mono")
    # Legend pills
    leg = [("Invasive BCI", CYAN), ("Min–Max Range", TEAL), ("Non-Invasive MEG+LLM", ORANGE), ("Unassisted Baseline", INK_MUTED)]
    lx = 0.56
    for lbl, col in leg:
        axW_bg.scatter([lx], [0.928], s=42, color=col, zorder=4)
        axW_bg.text(lx + 0.011, 0.928, lbl, fontsize=8.0, color=INK_SUB, va="center")
        lx += 0.105 if len(lbl) < 16 else 0.135

    axW = fig.add_axes([0.34, 0.32, 0.53, 0.31], facecolor=WELL)
    labels_w = [
        "Wairagkar et al. (2025)\nUnassisted Natural ALS Speech (Baseline)",
        "Wairagkar et al. (2025)\nInvasive Direct Synthetic Voice (Listeners)",
        "Kunz et al. (2025)\nInvasive Inner Speech (Large Vocab)",
        "Meta Brain2Qwerty v2 (2026)\nNon-Invasive MEG Typing + LLM",
        "Kunz et al. (2025)\nInvasive Inner Speech (50-Word Vocab)",
        "Willett et al. (2023)\nInvasive Attempted Speech (125k Vocab)",
    ]
    y_pos = np.arange(len(labels_w))
    axW.grid(True, axis="x", color=BORDER, ls="--", lw=0.7, alpha=0.7)

    # Bar rows
    axW.barh(0, 96.0, height=0.48, color=INK_MUTED, alpha=0.85, zorder=3)
    axW.barh(1, 43.75, height=0.48, color=CYAN, zorder=3)
    # Range bar for Kunz Large Vocab (26-54%)
    axW.plot([0, 26], [2, 2], color=BORDER, lw=1.4, zorder=2)
    axW.barh(2, 54 - 26, left=26, height=0.36, color=TEAL, zorder=3)
    axW.scatter([26, 54], [2, 2], s=55, color=TEAL, edgecolor=BG, linewidth=1.2, zorder=4)
    # Meta v2 MEG+LLM
    axW.barh(3, 39.0, height=0.48, color=ORANGE, zorder=3)
    # Range bar for Kunz 50-word (14-33%)
    axW.plot([0, 14], [4, 4], color=BORDER, lw=1.4, zorder=2)
    axW.barh(4, 33 - 14, left=14, height=0.36, color=TEAL, zorder=3)
    axW.scatter([14, 33], [4, 4], s=55, color=TEAL, edgecolor=BG, linewidth=1.2, zorder=4)
    # Willett 2023
    axW.barh(5, 23.8, height=0.48, color=CYAN, zorder=3)

    right_vals = ["96.0%", "43.75%", "26%–54%", "39.0%", "14%–33%", "23.8%"]
    right_cols = [INK_SUB, CYAN, TEAL, ORANGE, TEAL, CYAN]
    for y, rv, rc in zip(y_pos, right_vals, right_cols):
        axW.text(103.5, y, rv, fontsize=9.8, fontweight="bold", color=rc, va="center", family="DejaVu Sans Mono")

    axW.set_xlim(0, 102)
    axW.set_yticks(y_pos)
    axW.set_yticklabels(labels_w, fontsize=8.4, color=INK)
    axW.set_xticks([0, 25, 50, 75, 100])
    axW.set_xticklabels(["0%", "25%", "50%", "75%", "100%"], fontsize=8.3, color=INK_SUB)
    for sp in ("top", "right"):
        axW.spines[sp].set_visible(False)

    # Bottom Chart: Non-Invasive CER Gap (Shielded MEG vs Wearable Scalp EEG)
    axC_bg = fig.add_axes([0.032, 0.055, 0.936, 0.205], facecolor=CARD)
    axC_bg.set_xlim(0, 1); axC_bg.set_ylim(0, 1); axC_bg.axis("off")
    rounded_box(axC_bg, 0, 0, 1, 1, fc=CARD, ec=BORDER, lw=1.2, r=0.022)
    axC_bg.text(0.022, 0.85, "NON-INVASIVE TYPING CHARACTER ERROR RATE (CER % — SHIELDED MEG ROOM VS. WEARABLE SCALP EEG)",
                fontsize=9.6, fontweight="bold", color=GOLD, family="DejaVu Sans Mono")

    axC = fig.add_axes([0.34, 0.088, 0.53, 0.12], facecolor=WELL)
    axC.grid(True, axis="x", color=BORDER, ls="--", lw=0.7, alpha=0.7)
    axC.barh(0, 67.0, height=0.52, color=RED, zorder=3)
    axC.barh(1, 29.0, height=0.52, color=ORANGE, zorder=3)
    axC.text(103.5, 0, "67.0%", fontsize=10.2, fontweight="bold", color=RED, va="center", family="DejaVu Sans Mono")
    axC.text(103.5, 1, "29.0%", fontsize=10.2, fontweight="bold", color=ORANGE, va="center", family="DejaVu Sans Mono")
    axC.set_xlim(0, 102)
    axC.set_yticks([0, 1])
    axC.set_yticklabels([
        "Meta Brain2Qwerty (2025)\nWearable Scalp EEG Typing",
        "Meta Brain2Qwerty (Nat. Neurosci. 2026)\nShielded-Room MEG Typing",
    ], fontsize=8.4, color=INK)
    axC.set_xticks([0, 25, 50, 75, 100])
    axC.set_xticklabels(["0%", "25%", "50%", "75%", "100%"], fontsize=8.3, color=INK_SUB)
    for sp in ("top", "right"):
        axC.spines[sp].set_visible(False)

    add_footer(fig, "Caveat: Free, unprompted inner monologue cannot be silently decoded (Kunz, Cell 2025); Meta Brain2Qwerty requires active typing offline.")
    out = OUT_DIR / "kb_speech_bci_benchmarks.jpg"
    fig.savefig(out, dpi=130, facecolor=BG, pil_kwargs={"quality": 93})
    plt.close(fig)
    print("Saved", out)


# ==============================================================================
# DIAGRAM 7: 2026 Neurotechnology Ecosystem & Disclosed Capital Momentum
# ==============================================================================
def build_2026_ecosystem_funding():
    fig = plt.figure(figsize=(16, 11.2), dpi=130, facecolor=BG)
    add_header(
        fig,
        "CHAPTER 08 · 2026 NEUROTECHNOLOGY LANDSCAPE (AS OF DECEMBER 2026)",
        "The 2026 Neurotech Ecosystem: Regulatory Maturity vs. Disclosed Capital Momentum",
        "Commercial U.S. patient access is led by non-invasive/sub-scalp systems & temporary (<30d) arrays, while permanent implants enter pivotal trials."
    )

    # Top Panel: 4 Regulatory Maturity Tiers
    axT = fig.add_axes([0.032, 0.495, 0.936, 0.355], facecolor=CARD)
    axT.set_xlim(0, 1); axT.set_ylim(0, 1); axT.axis("off")
    rounded_box(axT, 0, 0, 1, 1, fc=CARD, ec=BORDER, lw=1.2, r=0.022)
    axT.text(0.02, 0.92, "REGULATORY MATURITY ACROSS FEATURED ORGANIZATIONS (AS OF DEC 2026)",
             fontsize=9.6, fontweight="bold", color=GOLD, family="DejaVu Sans Mono")
    axT.text(0.98, 0.92, "[Dashed = Temporary <30d 510(k)]   ● Red = Trial Paused",
             fontsize=8.0, color=INK_SUB, ha="right")

    tiers = [
        ("TIER 1", "Commercial Cleared / Approved (FDA 510(k)/De Novo, CE, EU MDR, or NMPA)", "11 orgs", GREEN, 0.65, 0.22, [
            ("ONWARD (ARC-EX)", False, False), ("Ceribell", False, False), ("Epiminder", False, False),
            ("Epitel", False, False), ("Firefly Neuro", False, False), ("Kandu (IpsiHand)", False, False),
            ("Science (PRIMA CE)", False, False), ("WISE SpA (MDR)", False, False),
            ("Precision (<30d 510k)", True, False), ("Blackrock (<30d Utah)", True, False),
            ("Neuracle NEO (NMPA)", False, False),
        ]),
        ("TIER 2", "Pivotal & Active Human Clinical Trials", "8 orgs", CYAN, 0.415, 0.20, [
            ("Neuralink (LINK Pivotal)", False, False), ("Paradromics (Connect-One)", False, False),
            ("Axoft (FIH)", False, False), ("INBRAIN (FIH)", False, False),
            ("Amber (AURA-4X)", False, False), ("CoMind (Feasibility)", False, False),
            ("ONWARD (ARC-IM / BCI)", False, False), ("Synchron (Gen-2 Paused Nov '26)", False, True),
        ]),
        ("TIER 3", "Preclinical / Platform R&D & Breakthrough Stage", "6 orgs", ORANGE, 0.22, 0.16, [
            ("Nia Therapeutics (Breakthrough)", False, False), ("Coherence Neuro", False, False),
            ("Merge Labs", False, False), ("Gestala", False, False),
            ("Nudge", False, False), ("Hemispheric", False, False),
        ]),
        ("TIER 4", "Consumer, Research & Robotics Wearables", "5 orgs", PURPLE, 0.035, 0.15, [
            ("Kernel (Flow 2)", False, False), ("Neurable (One)", False, False),
            ("NextSense (Smartbuds)", False, False), ("BrainCo", False, False),
            ("OYMotion", False, False),
        ]),
    ]

    for tag, desc, cnt, col, y0, hh, pills in tiers:
        rounded_box(axT, 0.018, y0, 0.964, hh, fc=WELL, ec=col, lw=1.0, r=0.014, zorder=2)
        rounded_box(axT, 0.028, y0 + hh - 0.068, 0.068, 0.050, fc=col, ec="none", r=0.008, zorder=3)
        axT.text(0.062, y0 + hh - 0.043, tag, fontsize=8.0, fontweight="bold", color=BG, ha="center", va="center", zorder=4)
        axT.text(0.108, y0 + hh - 0.043, desc, fontsize=8.5, fontweight="bold", color=INK, va="center", zorder=4)
        axT.text(0.968, y0 + hh - 0.043, cnt, fontsize=8.2, fontweight="bold", color=col, ha="right", va="center", family="DejaVu Sans Mono", zorder=4)

        # Flow pills in 1 or 2 clean rows
        px = 0.028
        py = y0 + hh - 0.125
        for name, is_temp, is_paused in pills:
            pw = max(0.088, 0.0074 * len(name) + 0.022)
            if px + pw > 0.968:
                px = 0.028
                py -= 0.062
            ec_p = RED if is_paused else (GOLD if is_temp else BORDER)
            ls_p = "--" if is_temp else "-"
            pbox = FancyBboxPatch((px, py), pw, 0.048, boxstyle="round,pad=0,rounding_size=0.01",
                                  facecolor="#131822" if not is_paused else "#261216",
                                  edgecolor=ec_p, linewidth=1.0, linestyle=ls_p, zorder=3)
            axT.add_patch(pbox)
            lbl_txt = f"● {name}" if is_paused else name
            axT.text(px + pw / 2, py + 0.024, lbl_txt, fontsize=7.4,
                     color=RED if is_paused else (GOLD_BRIGHT if is_temp else INK),
                     ha="center", va="center", zorder=4)
            px += pw + 0.010

    # Bottom Panel: Disclosed 2025-2026 Single-Round Financings
    axF_bg = fig.add_axes([0.032, 0.052, 0.936, 0.425], facecolor=CARD)
    axF_bg.set_xlim(0, 1); axF_bg.set_ylim(0, 1); axF_bg.axis("off")
    rounded_box(axF_bg, 0, 0, 1, 1, fc=CARD, ec=BORDER, lw=1.2, r=0.022)
    axF_bg.text(0.02, 0.92, "SELECTED DISCLOSED SINGLE-ROUND FINANCINGS (2025–2026, $M USD)",
                fontsize=9.6, fontweight="bold", color=GOLD, family="DejaVu Sans Mono")

    # Modality legend
    fleg = [("Invasive / Retinal & Cortical", CYAN), ("Non-Invasive Ultrasound / Optical", TEAL), ("NeuroAI & Wearable EEG", PURPLE)]
    fx = 0.50
    for fl, fc in fleg:
        axF_bg.scatter([fx], [0.93], s=48, color=fc, zorder=4)
        axF_bg.text(fx + 0.011, 0.93, fl, fontsize=8.0, color=INK_SUB, va="center")
        fx += 0.17

    axF = fig.add_axes([0.285, 0.095, 0.625, 0.33], facecolor=WELL)
    deals = [
        ("NextSense (Launch Round, Feb 2026)", 16, PURPLE),
        ("Epitel (Growth Round)", 26, PURPLE),
        ("WISE SpA (Series D, Jun 2026)", 30, CYAN),
        ("Coherence Neuro (Series A, Oct 2026)", 45, CYAN),
        ("Hemispheric (Stealth Exit, Jul 2026)", 52, PURPLE),
        ("Axoft (Series A)", 55, CYAN),
        ("Gestala (Angel+, Jul 2026*)", 62, TEAL),
        ("CoMind (Financing, Oct 2025)", 102, TEAL),
        ("Precision Neuroscience (Series D, Sep 2026)", 250, CYAN),
        ("Merge Labs (Seed, Jan 2026)", 252, TEAL),
        ("Science Corp (Series D, Nov 2026)", 400, CYAN),
    ]
    y_d = np.arange(len(deals))
    axF.grid(True, axis="x", color=BORDER, ls="--", lw=0.7, alpha=0.65)
    for y, (nm, amt, col) in zip(y_d, deals):
        axF.barh(y, amt, height=0.60, color=col, alpha=0.92, zorder=3)
        axF.text(amt + 6, y, f"${amt}M", fontsize=8.8, fontweight="bold", color=INK,
                 va="center", family="DejaVu Sans Mono")

    axF.set_xlim(0, 455)
    axF.set_yticks(y_d)
    axF.set_yticklabels([d[0] for d in deals], fontsize=8.3, color=INK)
    axF.set_xticks([0, 100, 200, 300, 400])
    axF.set_xticklabels(["$0", "$100M", "$200M", "$300M", "$400M"], fontsize=8.3, color=INK_SUB)
    for sp in ("top", "right"):
        axF.spines[sp].set_visible(False)

    add_footer(fig, "*Gestala also closed ~$45M Pre-A in Dec 2026. No permanently implanted motor/speech BCI holds full U.S. FDA PMA as of Dec 2026.")
    out = OUT_DIR / "kb_2026_ecosystem_funding.jpg"
    fig.savefig(out, dpi=130, facecolor=BG, pil_kwargs={"quality": 93})
    plt.close(fig)
    print("Saved", out)


if __name__ == "__main__":
    build_brainwaves_hardware()
    build_bci_pipeline_paradigms()
    build_sensing_invasiveness_loop()
    build_epilepsy_scorecard()
    build_hri_trust_pathway()
    build_speech_bci_benchmarks()
    build_2026_ecosystem_funding()
    print("ALL 7 KB DIAGRAMS GENERATED SUCCESSFULLY.")
