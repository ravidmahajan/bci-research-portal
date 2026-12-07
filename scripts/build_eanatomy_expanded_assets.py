"""Generate mathematically exact e-MRI physics plates and slice 4 new photorealistic 2x2 medical sheets."""

from __future__ import annotations

import argparse
from pathlib import Path
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.colors import LinearSegmentedColormap


DARK_BG = "#070a10"
PANEL_BG = "#0d121b"
CYAN = "#38bdf8"
VIOLET = "#a78bfa"
CORAL = "#fb7185"
AMBER = "#fbbf24"
EMERALD = "#34d399"
TEXT = "#f1f5f9"
MUTED = "#94a3b8"


def slice_quadrant(img: Image.Image, row: int, col: int, trim_px: int = 5) -> Image.Image:
    w, h = img.size
    hw, hh = w // 2, h // 2
    return img.crop((col * hw + trim_px, row * hh + trim_px, (col + 1) * hw - trim_px, (row + 1) * hh - trim_px))


def polish_hd(img: Image.Image, size: int = 1024, sharp: float = 1.12, contrast: float = 1.05) -> Image.Image:
    sq = ImageOps.fit(img.convert("RGB"), (size, size), method=Image.Resampling.LANCZOS)
    if contrast != 1.0:
        sq = ImageEnhance.Contrast(sq).enhance(contrast)
    if sharp != 1.0:
        sq = sq.filter(ImageFilter.UnsharpMask(radius=1.1, percent=int((sharp - 1.0) * 180), threshold=2))
    return sq


def save_jpg(img: Image.Image, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, format="JPEG", quality=93, optimize=True, subsampling=0)
    print(f"Saved {path.name} ({img.size[0]}x{img.size[1]}, {path.stat().st_size // 1024} KB)")


def fig_to_jpg(fig: plt.Figure, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".tmp.png")
    fig.savefig(tmp, dpi=128, facecolor=fig.get_facecolor())
    plt.close(fig)
    with Image.open(tmp) as im:
        save_jpg(polish_hd(im, size=1024, sharp=1.0, contrast=1.0), path)
    tmp.unlink(missing_ok=True)


def style_ax(ax: plt.Axes) -> None:
    ax.set_facecolor(PANEL_BG)
    for sp in ("top", "right"):
        ax.spines[sp].set_visible(False)
    for sp in ("left", "bottom"):
        ax.spines[sp].set_color("#334155")
        ax.spines[sp].set_linewidth(1.1)
    ax.tick_params(colors=MUTED, labelsize=10)
    ax.grid(color="#1e293b", linestyle="--", linewidth=0.8, alpha=0.8)


def lorentz(x: np.ndarray, x0: float, gamma: float, amp: float) -> np.ndarray:
    return amp * (gamma**2) / ((x - x0) ** 2 + gamma**2)


def build_emri_mrs(out_dir: Path) -> None:
    ppm = np.linspace(4.3, 0.4, 1400)
    normal = (
        lorentz(ppm, 2.02, 0.045, 1.00)   # NAA
        + lorentz(ppm, 3.03, 0.048, 0.56) # Cr
        + lorentz(ppm, 3.22, 0.045, 0.46) # Cho
        + lorentz(ppm, 3.56, 0.055, 0.30) # mI
        + lorentz(ppm, 2.35, 0.090, 0.14) # Glx
        + lorentz(ppm, 3.92, 0.050, 0.16) # Cr2
        + 0.015 * np.sin(ppm * 18) * 0.15
    )
    tumor = (
        lorentz(ppm, 2.02, 0.052, 0.32)   # Reduced NAA
        + lorentz(ppm, 3.03, 0.050, 0.44) # Cr
        + lorentz(ppm, 3.22, 0.052, 0.96) # Elevated Cho
        + lorentz(ppm, 3.56, 0.060, 0.24)
        + lorentz(ppm, 1.33, 0.040, 0.48) # Lactate doublet
        + lorentz(ppm, 1.24, 0.036, 0.42)
        + lorentz(ppm, 0.90, 0.095, 0.30) # Lipid
    )

    fig, ax = plt.subplots(figsize=(8, 8), facecolor=DARK_BG)
    style_ax(ax)
    ax.plot(ppm, normal, color=CYAN, lw=2.6, label="Healthy Brain Parenchyma (Hunter's Angle ~45°)")
    ax.fill_between(ppm, 0, normal, color=CYAN, alpha=0.14)
    ax.plot(ppm, tumor, color=CORAL, lw=2.3, ls="--", label="High-Grade Glioma (↑Cho / ↓NAA / ↑Lac-Lipid)")
    ax.fill_between(ppm, 0, tumor, color=CORAL, alpha=0.10)

    # Hunter's angle guide line
    ax.plot([3.56, 3.22, 3.03, 2.02], [0.30, 0.46, 0.56, 1.00], color=EMERALD, lw=1.4, ls=":", alpha=0.85)

    annots = [
        (2.02, 1.03, "NAA\n2.02 ppm", CYAN),
        (3.03, 0.61, "Cr\n3.03", TEXT),
        (3.22, 1.00, "Cho (↑Tumor)\n3.22 ppm", CORAL),
        (3.56, 0.36, "mI\n3.56", VIOLET),
        (1.28, 0.55, "Lactate\n1.33 ppm", AMBER),
        (0.90, 0.35, "Lipids\n0.9", AMBER),
    ]
    for x, y, txt, col in annots:
        ax.text(x, y, txt, color=col, fontsize=10, fontweight="bold", ha="center", va="bottom")

    ax.invert_xaxis()
    ax.set_xlim(4.3, 0.4)
    ax.set_ylim(-0.04, 1.22)
    ax.set_xlabel("Chemical Shift δ (ppm) — 3.0T PRESS (TE = 35 ms)", color=TEXT, fontsize=11, fontweight="bold")
    ax.set_ylabel("Relative Metabolite Signal Intensity (a.u.)", color=TEXT, fontsize=11, fontweight="bold")
    ax.set_title("Proton Magnetic Resonance Spectroscopy (¹H-MRS)\nHealthy Parenchyma vs. High-Grade Neoplasm", color=TEXT, fontsize=14, fontweight="bold", pad=16)
    ax.legend(loc="upper left", facecolor="#0f172a", edgecolor="#334155", labelcolor=TEXT, fontsize=9.5)
    fig.tight_layout(pad=1.6)
    fig_to_jpg(fig, out_dir / "emri_mrs_spectrum.jpg")


def build_emri_perfusion(out_dir: Path) -> None:
    t = np.linspace(0, 60, 1000)
    def gamma_var(t_arr, t0, alpha, beta, scale):
        dt = np.maximum(t_arr - t0, 0.0)
        y = np.where(t_arr > t0, (dt**alpha) * np.exp(-dt / beta), 0.0)
        return scale * y / (y.max() + 1e-12)

    normal = gamma_var(t, 12.0, 3.0, 2.6, 1.00) + 0.14 * (1 / (1 + np.exp(-(t - 34) / 3.5)))
    penumbra = gamma_var(t, 18.0, 3.4, 4.6, 0.64) + 0.12 * (1 / (1 + np.exp(-(t - 42) / 4.0)))

    fig, ax = plt.subplots(figsize=(8, 8), facecolor=DARK_BG)
    style_ax(ax)
    ax.plot(t, normal, color=CYAN, lw=3.0, label="Normal Cortex ΔR2*(t) (Normal CBF & MTT)")
    ax.fill_between(t, 0, normal, where=(t >= 12) & (t <= 36), color=CYAN, alpha=0.22, label="CBV = ∫ ΔR2*(t) dt")
    ax.plot(t, penumbra, color=AMBER, lw=2.6, ls="--", label="Ischemic Penumbra (↑TTP, ↑MTT, ↓CBF)")
    ax.fill_between(t, 0, penumbra, where=(t >= 18) & (t <= 52), color=AMBER, alpha=0.10)

    ttp_norm = t[np.argmax(normal)]
    ttp_pen = t[np.argmax(penumbra)]
    ax.axvline(12.0, color=MUTED, ls=":", lw=1.2)
    ax.axvline(ttp_norm, color=CYAN, ls=":", lw=1.4)
    ax.axvline(ttp_pen, color=AMBER, ls=":", lw=1.4)

    ax.annotate("Bolus Arrival\n(BAT)", xy=(12.0, 0.04), xytext=(3.0, 0.34),
                color=TEXT, fontsize=9.5, arrowprops=dict(arrowstyle="->", color=MUTED))
    ax.annotate(f"Normal TTP\n({ttp_norm:.1f} s)", xy=(ttp_norm, 1.0), xytext=(ttp_norm + 5, 1.07),
                color=CYAN, fontsize=10, fontweight="bold", arrowprops=dict(arrowstyle="->", color=CYAN))
    ax.annotate(f"Delayed TTP\n({ttp_pen:.1f} s)", xy=(ttp_pen, 0.64), xytext=(ttp_pen + 7, 0.80),
                color=AMBER, fontsize=10, fontweight="bold", arrowprops=dict(arrowstyle="->", color=AMBER))
    ax.text(20.5, 0.36, "CBV\n(Area)", color="#e0f2fe", fontsize=11, fontweight="bold", ha="center")
    ax.text(39.0, 0.96, "Central Volume Principle:\nCBF = CBV / MTT", color=EMERALD, fontsize=10.5,
            fontweight="bold", bbox=dict(boxstyle="round,pad=0.5", facecolor="#0f172a", edgecolor=EMERALD, alpha=0.9))

    ax.set_xlim(0, 60)
    ax.set_ylim(0, 1.22)
    ax.set_xlabel("Time After Gadolinium Bolus Injection (seconds)", color=TEXT, fontsize=11, fontweight="bold")
    ax.set_ylabel("Relaxivity Change ΔR2*(t) = -ln[S(t)/S₀] / TE", color=TEXT, fontsize=11, fontweight="bold")
    ax.set_title("Dynamic Susceptibility Contrast (DSC) Cerebral Perfusion MRI\nHemodynamic Bolus Kinetics: CBV, CBF, MTT & TTP", color=TEXT, fontsize=13.5, fontweight="bold", pad=16)
    ax.legend(loc="lower right", facecolor="#0f172a", edgecolor="#334155", labelcolor=TEXT, fontsize=9.2)
    fig.tight_layout(pad=1.6)
    fig_to_jpg(fig, out_dir / "emri_perfusion_dsc.jpg")


def build_emri_fmri_bold(out_dir: Path) -> None:
    mri = Image.open(out_dir / "mri_axial_brain.jpg").convert("L").resize((800, 800), Image.Resampling.LANCZOS)
    arr = np.asarray(mri, dtype=np.float32) / 255.0

    yy, xx = np.mgrid[0:800, 0:800]
    def blob(cx, cy, sx, sy, amp):
        return amp * np.exp(-(((xx - cx) ** 2) / (2 * sx**2) + ((yy - cy) ** 2) / (2 * sy**2)))

    # Realistic bilateral sensorimotor + SMA + visual occipital BOLD Z-score clusters
    zmap = (
        blob(245, 390, 32, 42, 8.2)
        + blob(555, 395, 30, 38, 7.6)
        + blob(400, 290, 26, 26, 6.4)
        + blob(345, 650, 34, 24, 7.1)
        + blob(455, 650, 34, 24, 6.8)
    )
    # Keep activation inside parenchyma mask
    brain_mask = arr > 0.14
    zmap = np.where(brain_mask & (zmap > 2.8), zmap, np.nan)

    cmap = LinearSegmentedColormap.from_list("bold_hot", ["#ef4444", "#f97316", "#facc15", "#fef08a"])

    fig, ax = plt.subplots(figsize=(8, 8), facecolor=DARK_BG)
    ax.set_facecolor(DARK_BG)
    ax.imshow(arr, cmap="gray", vmin=0.02, vmax=0.95)
    im = ax.imshow(zmap, cmap=cmap, vmin=2.8, vmax=8.5, alpha=0.84)
    ax.axis("off")

    ax.text(245, 332, "Left M1/S1\n(Z=8.2)", color="#fef08a", fontsize=9.5, fontweight="bold", ha="center",
            bbox=dict(boxstyle="round,pad=0.25", fc="#000000aa", ec="#facc15"))
    ax.text(555, 336, "Right M1/S1\n(Z=7.6)", color="#fef08a", fontsize=9.5, fontweight="bold", ha="center",
            bbox=dict(boxstyle="round,pad=0.25", fc="#000000aa", ec="#facc15"))
    ax.text(400, 245, "SMA", color="#fef08a", fontsize=9, fontweight="bold", ha="center",
            bbox=dict(boxstyle="round,pad=0.2", fc="#000000aa", ec="#f97316"))
    ax.text(400, 710, "Primary Visual Cortex (V1)", color="#fef08a", fontsize=9.5, fontweight="bold", ha="center",
            bbox=dict(boxstyle="round,pad=0.25", fc="#000000aa", ec="#facc15"))

    cbar = fig.colorbar(im, ax=ax, fraction=0.038, pad=0.02)
    cbar.set_label("BOLD Activation (Z-score, p < 0.001 FWE)", color=TEXT, fontsize=10, fontweight="bold")
    cbar.ax.yaxis.set_tick_params(color=MUTED)
    plt.setp(cbar.ax.get_yticklabels(), color=TEXT, fontsize=9)

    ax.set_title("Functional MRI (fMRI) — T2* BOLD Cortical Activation Map\n3.0T GE-EPI · Motor & Visuomotor Task Contrast", color=TEXT, fontsize=13.5, fontweight="bold", pad=12)
    fig.tight_layout(pad=1.2)
    fig_to_jpg(fig, out_dir / "emri_fmri_bold.jpg")


def build_emri_fmri_hrf(out_dir: Path) -> None:
    t = np.linspace(0, 32, 640)
    # Canonical SPM double-gamma HRF + subtle initial dip
    def gamma_pdf(x, a, b):
        from math import gamma as gfn
        x = np.maximum(x, 1e-6)
        return (b**a) * (x**(a - 1)) * np.exp(-b * x) / gfn(a)

    hrf = gamma_pdf(t, 6.0, 1.0) - 0.35 * gamma_pdf(t, 16.0, 1.0)
    hrf = hrf / np.max(hrf) * 2.4 - 0.16 * np.exp(-((t - 1.4) ** 2) / (2 * 0.55**2))

    # GLM block design
    t_blk = np.linspace(0, 120, 600)
    boxcar = ((t_blk >= 15) & (t_blk < 35)) | ((t_blk >= 55) & (t_blk < 75)) | ((t_blk >= 95) & (t_blk < 115))
    boxcar = boxcar.astype(float)
    kern_t = np.linspace(0, 30, 150)
    kern = gamma_pdf(kern_t, 6.0, 1.0) - 0.35 * gamma_pdf(kern_t, 16.0, 1.0)
    kern /= np.sum(kern)
    glm_pred = np.convolve(boxcar, kern, mode="full")[: len(t_blk)]
    rng = np.random.default_rng(7)
    observed = glm_pred + rng.normal(0, 0.08, size=len(t_blk))

    fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 8), facecolor=DARK_BG, gridspec_kw={"height_ratios": [1.15, 1]})
    style_ax(ax1)
    style_ax(ax2)

    ax1.axhline(0, color="#475569", lw=1.0)
    ax1.plot(t, hrf, color=CYAN, lw=3.0)
    ax1.fill_between(t, 0, hrf, where=(hrf >= 0), color=CYAN, alpha=0.22)
    ax1.fill_between(t, 0, hrf, where=(hrf < 0), color=CORAL, alpha=0.25)
    ax1.annotate("Initial Dip (~1.5 s)\n(↑Deoxy-Hb)", xy=(1.4, -0.15), xytext=(2.8, -0.78),
                 color=CORAL, fontsize=9, fontweight="bold", arrowprops=dict(arrowstyle="->", color=CORAL))
    ax1.annotate("BOLD Peak (~5.5 s)\n(↑Oxy-Hb Hyperemia)", xy=(5.4, 2.40), xytext=(9.5, 2.25),
                 color=EMERALD, fontsize=9.5, fontweight="bold", arrowprops=dict(arrowstyle="->", color=EMERALD))
    ax1.annotate("Post-Stimulus Undershoot (~15 s)", xy=(15.5, -0.42), xytext=(17.5, -0.82),
                 color=AMBER, fontsize=9, fontweight="bold", arrowprops=dict(arrowstyle="->", color=AMBER))
    ax1.set_xlim(0, 32)
    ax1.set_ylim(-1.0, 2.85)
    ax1.set_xlabel("Time Post-Stimulus (s)", color=TEXT, fontsize=10, fontweight="bold")
    ax1.set_ylabel("BOLD Signal ΔS / S₀ (%)", color=TEXT, fontsize=10, fontweight="bold")
    ax1.set_title("Canonical Double-Gamma Hemodynamic Response Function (HRF)", color=TEXT, fontsize=12.5, fontweight="bold")

    ax2.fill_between(t_blk, 0, boxcar * 1.15, color=VIOLET, alpha=0.18, step="post", label="Task Block Paradigm")
    ax2.plot(t_blk, observed, color="#cbd5e1", lw=1.1, alpha=0.75, label="Measured Voxel BOLD Time-Series")
    ax2.plot(t_blk, glm_pred, color=AMBER, lw=2.6, label="GLM Predicted Regressor (Stimulus * HRF)")
    ax2.set_xlim(0, 120)
    ax2.set_ylim(-0.35, 1.35)
    ax2.set_xlabel("Scan Acquisition Time (seconds · TR = 2.0 s)", color=TEXT, fontsize=10, fontweight="bold")
    ax2.set_ylabel("Normalized BOLD", color=TEXT, fontsize=10, fontweight="bold")
    ax2.set_title("General Linear Model (GLM): Y = Xβ + ε Statistical Time-Series Fit", color=TEXT, fontsize=12, fontweight="bold")
    ax2.legend(loc="upper right", facecolor="#0f172a", edgecolor="#334155", labelcolor=TEXT, fontsize=8.6)

    fig.tight_layout(pad=1.5)
    fig_to_jpg(fig, out_dir / "emri_fmri_hrf.jpg")


def build_emri_dti(out_dir: Path) -> None:
    mri = Image.open(out_dir / "mri_axial_brain.jpg").convert("L").resize((800, 800), Image.Resampling.LANCZOS)
    base = np.asarray(mri, dtype=np.float32) / 255.0
    yy, xx = np.mgrid[0:800, 0:800]

    def g(cx, cy, sx, sy, amp=1.0):
        return amp * np.exp(-(((xx - cx) ** 2) / (2 * sx**2) + ((yy - cy) ** 2) / (2 * sy**2)))

    # Standard DEC-DTI color convention: Red=L-R, Green=A-P, Blue=S-I
    red_lr = g(400, 260, 72, 22, 1.0) + g(400, 520, 95, 24, 1.0)  # Genu & Splenium of Corpus Callosum
    green_ap = (
        g(285, 400, 28, 125, 0.95) + g(515, 400, 28, 125, 0.95)   # Superior Longitudinal Fasciculus / Corona Radiata
        + g(360, 390, 16, 85, 0.7) + g(440, 390, 16, 85, 0.7)     # Cingulum
    )
    blue_si = g(328, 405, 22, 48, 1.0) + g(472, 405, 22, 48, 1.0)  # Posterior Limb Internal Capsule (Corticospinal Tract)

    mask = (base > 0.14).astype(np.float32)
    rgb = np.zeros((800, 800, 3), dtype=np.float32)
    rgb[..., 0] = np.clip(base * 0.35 + red_lr * 0.95 * mask, 0, 1)
    rgb[..., 1] = np.clip(base * 0.35 + green_ap * 0.95 * mask, 0, 1)
    rgb[..., 2] = np.clip(base * 0.38 + blue_si * 1.00 * mask, 0, 1)

    fig, ax = plt.subplots(figsize=(8, 8), facecolor=DARK_BG)
    ax.set_facecolor(DARK_BG)
    ax.imshow(rgb)
    ax.axis("off")

    ax.text(400, 215, "Corpus Callosum Genu (Red: L–R)", color="#fca5a5", fontsize=9.5, fontweight="bold", ha="center",
            bbox=dict(boxstyle="round,pad=0.25", fc="#000000cc", ec="#ef4444"))
    ax.text(400, 578, "Corpus Callosum Splenium (Red: L–R)", color="#fca5a5", fontsize=9.5, fontweight="bold", ha="center",
            bbox=dict(boxstyle="round,pad=0.25", fc="#000000cc", ec="#ef4444"))
    ax.text(170, 400, "SLF\n(Green:\nA–P)", color="#86efac", fontsize=9, fontweight="bold", ha="center",
            bbox=dict(boxstyle="round,pad=0.25", fc="#000000cc", ec="#22c55e"))
    ax.text(630, 400, "Internal Capsule\nCorticospinal\n(Blue: S–I)", color="#93c5fd", fontsize=9, fontweight="bold", ha="center",
            bbox=dict(boxstyle="round,pad=0.25", fc="#000000cc", ec="#3b82f6"))

    ax.text(400, 748, "FA = √[ 3/2 · Σ(λᵢ - λ̄)² / Σλᵢ² ]   ·   Red = Left–Right   |   Green = Ant–Post   |   Blue = Sup–Inf",
            color=TEXT, fontsize=9.5, fontweight="bold", ha="center",
            bbox=dict(boxstyle="round,pad=0.45", fc="#0f172ae6", ec="#38bdf8"))

    ax.set_title("Diffusion Tensor Imaging (DTI) — Color-Encoded Fractional Anisotropy (FA)\nWhite-Matter Fiber Orientation & Principal Eigenvector Map", color=TEXT, fontsize=13.2, fontweight="bold", pad=12)
    fig.tight_layout(pad=1.2)
    fig_to_jpg(fig, out_dir / "emri_dti_anisotropy.jpg")


def build_emri_dwi(out_dir: Path) -> None:
    b = np.linspace(0, 2000, 500)
    s_csf = np.exp(-b * 0.0030)
    s_norm = np.exp(-b * 0.00080)
    s_stroke = np.exp(-b * 0.00038)

    fig, ax = plt.subplots(figsize=(8, 8), facecolor=DARK_BG)
    style_ax(ax)

    ax.plot(b, s_stroke, color=CORAL, lw=3.0, label="Acute Ischemic Stroke (Restricted · ADC = 0.38 ×10⁻³ mm²/s)")
    ax.plot(b, s_norm, color=CYAN, lw=2.8, label="Normal Gray / White Matter (ADC = 0.80 ×10⁻³ mm²/s)")
    ax.plot(b, s_csf, color=EMERALD, lw=2.6, ls="--", label="Free CSF Water (Unrestricted · ADC = 3.00 ×10⁻³ mm²/s)")

    ax.axvline(1000, color=AMBER, ls=":", lw=1.6)
    ax.scatter([1000, 1000, 1000], [np.exp(-0.38), np.exp(-0.80), np.exp(-3.0)], color=[CORAL, CYAN, EMERALD], s=75, zorder=5)
    ax.annotate("Standard Clinical b = 1000 s/mm²\n(Cytotoxic Edema shines bright on DWI!)",
                xy=(1000, np.exp(-0.38)), xytext=(1110, 0.80),
                color=AMBER, fontsize=9.5, fontweight="bold",
                arrowprops=dict(arrowstyle="->", color=AMBER))
    ax.text(1050, 0.16, "Stejskal–Tanner Equation:\nS(b) = S₀ · exp( -b · ADC )\nb = γ² G² δ² (Δ - δ/3)",
            color=TEXT, fontsize=10, fontweight="bold",
            bbox=dict(boxstyle="round,pad=0.55", fc="#0f172a", ec=CYAN))

    ax.set_xlim(0, 2000)
    ax.set_ylim(0, 1.08)
    ax.set_xlabel("Diffusion Weighting b-Value (s / mm²)", color=TEXT, fontsize=11, fontweight="bold")
    ax.set_ylabel("Normalized DWI Signal Intensity S(b) / S₀", color=TEXT, fontsize=11, fontweight="bold")
    ax.set_title("Diffusion-Weighted MRI (DWI) & Apparent Diffusion Coefficient (ADC)\nSignal Attenuation vs. b-Value in Brain Tissue & Acute Stroke", color=TEXT, fontsize=13, fontweight="bold", pad=15)
    ax.legend(loc="upper right", facecolor="#0f172a", edgecolor="#334155", labelcolor=TEXT, fontsize=9)
    fig.tight_layout(pad=1.6)
    fig_to_jpg(fig, out_dir / "emri_dwi_physics.jpg")


def build_emri_3t_clinical(out_dir: Path) -> None:
    t = np.linspace(0, 3500, 600)
    # 3.0T Brain T1 relaxation times: WM ~830 ms, GM ~1330 ms, CSF ~4000 ms
    wm = 1 - np.exp(-t / 830.0)
    gm = 1 - np.exp(-t / 1330.0)
    csf = 1 - np.exp(-t / 4000.0)

    fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(8, 8), facecolor=DARK_BG, gridspec_kw={"height_ratios": [1.25, 0.9]})
    style_ax(ax1)
    style_ax(ax2)

    ax1.plot(t, wm, color="#f8fafc", lw=2.8, label="White Matter (T₁ ≈ 830 ms @ 3T — Brightest on T1)")
    ax1.plot(t, gm, color=CYAN, lw=2.8, label="Gray Matter Cortex (T₁ ≈ 1330 ms @ 3T)")
    ax1.plot(t, csf, color=VIOLET, lw=2.6, ls="--", label="Cerebrospinal Fluid (T₁ ≈ 4000 ms @ 3T — Darkest on T1)")
    ax1.axvline(600, color=AMBER, ls=":", lw=1.5)
    ax1.text(650, 0.14, "Typical T1W TR ≈ 500–700 ms\nMaximizes WM–GM Contrast", color=AMBER, fontsize=9.2, fontweight="bold")
    ax1.set_xlim(0, 3500)
    ax1.set_ylim(0, 1.08)
    ax1.set_xlabel("Repetition Time TR (ms)", color=TEXT, fontsize=10, fontweight="bold")
    ax1.set_ylabel("Longitudinal Magnetization Mz / M₀", color=TEXT, fontsize=10, fontweight="bold")
    ax1.set_title("3.0 Tesla High-Field Clinical Brain MRI — Longitudinal T₁ Recovery", color=TEXT, fontsize=13, fontweight="bold")
    ax1.legend(loc="lower right", facecolor="#0f172a", edgecolor="#334155", labelcolor=TEXT, fontsize=8.8)

    fields = ["1.5 T\n(63.9 MHz)", "3.0 T\n(127.7 MHz)", "7.0 T Ultra-High\n(298.1 MHz)"]
    snr = [1.0, 2.0, 4.6]
    sar = [1.0, 4.0, 8.5]
    x = np.arange(len(fields))
    w = 0.34
    ax2.bar(x - w / 2, snr, w, color=CYAN, label="Relative Signal-to-Noise Ratio (SNR ∝ B₀)")
    ax2.bar(x + w / 2, sar, w, color=CORAL, label="Relative RF Power / SAR Scaling (∝ B₀²)")
    for xi, sv, rv in zip(x, snr, sar):
        ax2.text(xi - w / 2, sv + 0.18, f"{sv:.1f}×", color=CYAN, ha="center", fontweight="bold", fontsize=9.5)
        ax2.text(xi + w / 2, rv + 0.18, f"{rv:.1f}×", color=CORAL, ha="center", fontweight="bold", fontsize=9.5)
    ax2.set_xticks(x)
    ax2.set_xticklabels(fields, color=TEXT, fontsize=10, fontweight="bold")
    ax2.set_ylim(0, 9.8)
    ax2.set_ylabel("Relative Factor (1.5T = 1×)", color=TEXT, fontsize=10, fontweight="bold")
    ax2.set_title("Clinical Field Strength Trade-Off: Larmor Frequency, SNR & SAR", color=TEXT, fontsize=12, fontweight="bold")
    ax2.legend(loc="upper left", facecolor="#0f172a", edgecolor="#334155", labelcolor=TEXT, fontsize=8.8)

    fig.tight_layout(pad=1.5)
    fig_to_jpg(fig, out_dir / "emri_3t_clinical.jpg")


def build_pet_metabolic_plate(out_dir: Path) -> None:
    mri = Image.open(out_dir / "mri_head_neck.jpg").convert("L").resize((800, 800), Image.Resampling.LANCZOS)
    base = np.asarray(mri, dtype=np.float32) / 255.0
    yy, xx = np.mgrid[0:800, 0:800]

    def g(cx, cy, sx, sy, amp):
        return amp * np.exp(-(((xx - cx) ** 2) / (2 * sx**2) + ((yy - cy) ** 2) / (2 * sy**2)))

    # Cortical FDG uptake + focal skull-base/meningeal choline-avid lesion hotspot
    pet = (
        g(400, 310, 185, 130, 0.55) * (base > 0.25)
        + g(275, 435, 32, 28, 1.15)  # Focal hypermetabolic skull-base / temporal hotspot
        + g(400, 560, 48, 70, 0.45) * (base > 0.2)
    )
    pet = np.where(pet > 0.16, pet, np.nan)

    fig, ax = plt.subplots(figsize=(8, 8), facecolor=DARK_BG)
    ax.set_facecolor(DARK_BG)
    ax.imshow(base, cmap="gray", vmin=0.02, vmax=0.92)
    im = ax.imshow(pet, cmap="turbo", vmin=0.15, vmax=1.25, alpha=0.62)
    ax.axis("off")

    cbar = fig.colorbar(im, ax=ax, fraction=0.036, pad=0.02)
    cbar.set_label("Standardized Uptake Value (SUV)", color=TEXT, fontsize=10, fontweight="bold")
    cbar.ax.yaxis.set_tick_params(color=MUTED)
    plt.setp(cbar.ax.get_yticklabels(), color=TEXT, fontsize=9)

    ax.set_title("Hybrid ¹⁸F-FDG / ¹⁸F-Choline Brain & Skull-Base PET-MRI Fusion\nMetabolic Activity & Focal Radiotracer Avidity", color=TEXT, fontsize=13, fontweight="bold", pad=12)
    fig.tight_layout(pad=1.2)
    fig_to_jpg(fig, out_dir / "case_pet_fusion.jpg")


def fade_bottom_edge(img: Image.Image, fade_frac: float = 0.14) -> Image.Image:
    arr = np.asarray(img.convert("RGB"), dtype=np.float32)
    h = arr.shape[0]
    fade_h = int(h * fade_frac)
    ramp = np.linspace(1.0, 0.0, fade_h, dtype=np.float32)[:, None, None]
    arr[h - fade_h :, :, :] *= ramp
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))


def build_all(sheet5: Path, sheet6: Path, out_dir: Path, sheet7: Path | None = None, sheet8: Path | None = None) -> None:
    # Sheet 5: Veterinary Brain & Head Radiology
    s5 = Image.open(sheet5)
    save_jpg(polish_hd(slice_quadrant(s5, 0, 0)), out_dir / "dog_brain_mri.jpg")
    save_jpg(polish_hd(slice_quadrant(s5, 0, 1)), out_dir / "dog_brain_v2_mri.jpg")
    save_jpg(polish_hd(slice_quadrant(s5, 1, 0), contrast=1.06), out_dir / "dog_head_ct.jpg")
    save_jpg(polish_hd(slice_quadrant(s5, 1, 1), contrast=1.06), out_dir / "horse_head_ct.jpg")

    # Sheet 6: Meninges & Comparative Neuroanatomy
    s6 = Image.open(sheet6)
    meninges = polish_hd(slice_quadrant(s6, 0, 0))
    medial = polish_hd(slice_quadrant(s6, 0, 1))
    rhin = polish_hd(slice_quadrant(s6, 1, 0))
    acervulus = fade_bottom_edge(polish_hd(slice_quadrant(s6, 1, 1)), fade_frac=0.14)

    save_jpg(meninges, out_dir / "meninges_layers.jpg")
    save_jpg(medial, out_dir / "medial_surface_brain.jpg")
    save_jpg(rhin, out_dir / "rhinencephalon_brain.jpg")
    save_jpg(acervulus, out_dir / "acervulus_pineal.jpg")

    # Layer-focused crops from the high-res 3D meninges cutaway so Dura / Arachnoid / Subarachnoid / Pia each have distinct framing
    mw, mh = meninges.size
    save_jpg(polish_hd(meninges.crop((0, 0, int(mw * 0.88), int(mh * 0.82))), contrast=1.06), out_dir / "dura_mater.jpg")
    save_jpg(polish_hd(meninges.crop((int(mw * 0.08), int(mh * 0.08), int(mw * 0.94), int(mh * 0.94))), contrast=1.06), out_dir / "arachnoid_brain.jpg")
    save_jpg(polish_hd(meninges.crop((int(mw * 0.14), int(mh * 0.16), mw, mh)), contrast=1.06), out_dir / "pia_mater.jpg")

    if sheet7 and sheet7.exists():
        s7 = Image.open(sheet7)
        save_jpg(polish_hd(slice_quadrant(s7, 0, 0), contrast=1.06), out_dir / "case_meningioma.jpg")
        save_jpg(polish_hd(slice_quadrant(s7, 0, 1), contrast=1.06), out_dir / "case_ftd_pet_mri.jpg")
        save_jpg(polish_hd(slice_quadrant(s7, 1, 0), contrast=1.06), out_dir / "case_fazekas_flair.jpg")
        save_jpg(polish_hd(slice_quadrant(s7, 1, 1), contrast=1.06), out_dir / "case_brain_hemorrhage.jpg")

    if sheet8 and sheet8.exists():
        s8 = Image.open(sheet8)
        save_jpg(polish_hd(slice_quadrant(s8, 0, 0), contrast=1.06), out_dir / "case_orbital_ct.jpg")
        save_jpg(polish_hd(slice_quadrant(s8, 0, 1), contrast=1.06), out_dir / "case_artery_dissection.jpg")
        save_jpg(polish_hd(slice_quadrant(s8, 1, 0), contrast=1.06), out_dir / "case_brainstem_metastasis.jpg")
        save_jpg(polish_hd(slice_quadrant(s8, 1, 1), contrast=1.06), out_dir / "case_iih_icp_mri.jpg")

    # Exact e-MRI Physics & PET-MRI Plates
    build_emri_mrs(out_dir)
    build_emri_perfusion(out_dir)
    build_emri_fmri_bold(out_dir)
    build_emri_fmri_hrf(out_dir)
    build_emri_dti(out_dir)
    build_emri_dwi(out_dir)
    build_emri_3t_clinical(out_dir)
    build_pet_metabolic_plate(out_dir)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--sheet5", type=Path, required=True)
    ap.add_argument("--sheet6", type=Path, required=True)
    ap.add_argument("--sheet7", type=Path, default=None)
    ap.add_argument("--sheet8", type=Path, default=None)
    ap.add_argument("--out-dir", type=Path, required=True)
    args = ap.parse_args()
    build_all(args.sheet5, args.sheet6, args.out_dir, args.sheet7, args.sheet8)


if __name__ == "__main__":
    main()
