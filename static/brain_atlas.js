"use strict";

/**
 * Interactive Photorealistic 3D Brain Anatomy Atlas & Neuro-Typing Trainer
 *
 * Uses studio-lit photorealistic 3D medical-CGI cortical brain renders with
 * luminance- & specular-preserving volumetric highlights:
 *   - Center Hero: Rose-pink 3D sculpted cortex + glowing neon-violet active region
 *   - Right Reference: Icy steel-blue 3D cortex + luminous coral-red active region
 *   - Left Peek: Previous region preview
 *   - Precision invisible SVG hit-map aligned pixel-for-pixel along real fissures & sulci
 */

const BRAIN_REGIONS = [
  {
    id: "temporal-lobe",
    name: "temporal lobe",
    category: "Cortical Lobe",
    etymology: "Latin: tempora — the lobe beneath the temple",
    functionText: "Processes auditory input, speech comprehension, episodic memory, and emotional valence/arousal.",
    electrodes: ["T7", "T8", "FT7", "FT8"],
    bands: "Beta (14–30 Hz) & Gamma (30–45 Hz)",
    bciProject: { tab: "kb", label: "Knowledge Base: Brain Basics & Epilepsy/Temporal Circuits" },
    polygon: "240,520 260,455 312,408 420,392 542,358 652,358 722,415 755,505 730,588 640,602 500,618 380,642 295,622 242,568",
  },
  {
    id: "primary-motor-cortex",
    name: "primary motor cortex",
    category: "Precentral Gyrus (M1)",
    etymology: "Precentral gyrus anterior to the central sulcus",
    functionText: "Executes voluntary contralateral hand, arm, foot, and tongue movement commands via corticospinal tracts.",
    electrodes: ["C3", "Cz", "C4", "C1", "C2"],
    bands: "Mu (8–12 Hz) & Beta (13–30 Hz) ERD/ERS",
    bciProject: { tab: "kb", label: "Knowledge Base: Motor Imagery & Mu/Beta ERD" },
    polygon: "492,42 582,58 548,128 506,196 486,265 470,330 454,385 388,396 396,345 410,272 428,195 464,114",
  },
  {
    id: "somatosensory-cortex",
    name: "somatosensory cortex",
    category: "Postcentral Gyrus (S1)",
    etymology: "Postcentral gyrus immediately posterior to the central sulcus",
    functionText: "Integrates tactile touch, finger proprioception, and grasp force feedback essential for closed-loop control.",
    electrodes: ["CP3", "CP1", "CPz", "CP2", "CP4"],
    bands: "Mu (8–12 Hz) & Sensorimotor Beta",
    bciProject: { tab: "kb", label: "Knowledge Base: Bionic Haptics & Sensorimotor Feedback" },
    polygon: "582,58 662,78 625,152 595,222 566,295 542,358 454,385 470,330 486,265 506,196 548,128",
  },
  {
    id: "prefrontal-cortex",
    name: "prefrontal cortex",
    category: "Anterior Frontal Pole",
    etymology: "Latin: prae ('before') + frons ('forehead')",
    functionText: "Governs executive attention, working memory, and emotion regulation; sits above the orbits (prone to EOG blink shortcuts).",
    electrodes: ["Fp1", "Fp2", "AF3", "AF4"],
    bands: "Theta (4–7 Hz) & Frontal Alpha",
    bciProject: { tab: "kb", label: "Knowledge Base: Prefrontal fNIRS & HRI Trust" },
    polygon: "54,290 88,195 172,130 178,240 186,360 225,488 196,528 112,505 56,425 36,355",
  },
  {
    id: "frontal-lobe",
    name: "frontal lobe",
    category: "Dorsolateral Frontal Cortex",
    etymology: "Latin: frons — front of the skull",
    functionText: "Drives decision-making, language production, and Frontal Alpha Asymmetry (F4 vs. F3) markers of affect and stress.",
    electrodes: ["F3", "F4", "F7", "F8", "Fz"],
    bands: "Frontal Alpha Asymmetry (8–12 Hz)",
    bciProject: { tab: "eanatomy", label: "Brain e-Anatomy: Frontal Lobe & 3T MRI Views" },
    polygon: "172,130 314,66 344,118 318,225 308,325 314,406 258,460 206,488 184,360 176,240",
  },
  {
    id: "premotor-cortex",
    name: "premotor cortex",
    category: "Brodmann Area 6 (PMd / PMv)",
    etymology: "Anterior to primary motor cortex",
    functionText: "Plans reach-and-grasp trajectories and selects hand postural synergies before movement onset.",
    electrodes: ["FC3", "FC1", "FCz", "FC2", "FC4"],
    bands: "Movement-Related Cortical Potential (MRCP) & Beta",
    bciProject: { tab: "kb", label: "Knowledge Base: Closed-Loop BCI Pipeline & Prosthetics" },
    polygon: "344,118 464,110 428,195 410,272 396,345 388,396 314,406 308,325 318,225",
  },
  {
    id: "supplementary-motor-area",
    name: "supplementary motor area",
    category: "Medial Superior Frontal (SMA)",
    etymology: "Superior medial bank of Brodmann area 6",
    functionText: "Coordinates complex bimanual sequences, internal motor imagery initiation, and foot/midline motor activation.",
    electrodes: ["FCz", "Cz", "FC1", "FC2"],
    bands: "Mu/Beta & Bereitschaftspotential (Readiness)",
    bciProject: { tab: "gallery", label: "Exhibits: SMA Readiness & Motor Planning Plates" },
    polygon: "314,66 422,40 528,42 512,100 436,110 344,118",
  },
  {
    id: "parietal-lobe",
    name: "parietal lobe",
    category: "Posterior Parietal Cortex",
    etymology: "Latin: paries ('wall') — upper rear cranial wall",
    functionText: "Maps 3D object shape and spatial coordinates to hand aperture preshaping during reach-to-grasp tasks.",
    electrodes: ["P3", "Pz", "P4", "P1", "P2"],
    bands: "Alpha (8–12 Hz) & Visuomotor Beta",
    bciProject: { tab: "eanatomy", label: "Brain e-Anatomy: Parietal Lobe & DTI Tracts" },
    polygon: "662,78 766,125 842,215 856,315 788,386 712,408 652,358 542,358 566,295 595,222 625,152",
  },
  {
    id: "occipital-lobe",
    name: "occipital lobe",
    category: "Visual Cortex (V1–V5)",
    etymology: "Latin: occiput — back of the head",
    functionText: "Decodes visual cues, target object geometry, and steady-state visually evoked potentials (SSVEP).",
    electrodes: ["O1", "O2", "POz"],
    bands: "Posterior Alpha (8–12 Hz) & Visual Gamma",
    bciProject: { tab: "kb", label: "Knowledge Base: Occipital Alpha & SSVEP BCIs" },
    polygon: "842,215 926,310 964,425 960,520 898,595 810,608 734,582 755,505 722,415 788,386 856,315",
  },
  {
    id: "cerebellum",
    name: "cerebellum",
    category: "Hindbrain Motor Coordinator",
    etymology: "Latin: cerebellum — 'little brain'",
    functionText: "Fine-tunes movement timing, smoothness, posture balance, and real-time motor error correction.",
    electrodes: ["Subcortical / Posterior Fossa"],
    bands: "High-Freq Cerebellar Timing & Motor Coordination",
    bciProject: { tab: "gallery", label: "Exhibits: Cerebellar Forward Models & Coordination" },
    polygon: "550,604 675,598 836,606 866,636 840,702 770,740 668,750 602,718 564,666",
  },
  {
    id: "brainstem",
    name: "brainstem",
    category: "Midbrain, Pons & Medulla",
    etymology: "Central stalk linking cortex and spinal cord",
    functionText: "Relays corticospinal motor commands and regulates autonomic heart rate (PPG) and sympathetic arousal (EDA).",
    electrodes: ["Autonomic Output: PPG / HRV & EDA"],
    bands: "Autonomic Sympathetic / Parasympathetic Tone",
    bciProject: { tab: "eanatomy", label: "Brain e-Anatomy: Brainstem & Pre-Bötzinger Anatomy" },
    polygon: "482,622 550,604 578,680 624,735 658,756 676,822 645,834 610,814 556,725 496,660",
  },
];

const BrainAtlasState = {
  index: 0,
};

function _preloadBrainAssets() {
  BRAIN_REGIONS.forEach((r) => {
    const h = new Image();
    h.src = `/assets/brain/hero_${r.id}.png`;
    const m = new Image();
    m.src = `/assets/brain/mini_${r.id}.png`;
  });
}

function _buildHeroPhotorealStage(activeReg) {
  const hitPolys = BRAIN_REGIONS.map((r) => {
    const isAct = r.id === activeReg.id;
    return `
      <polygon
        class="brain-hit-poly ${isAct ? "is-active" : ""}"
        points="${r.polygon}"
        data-region-id="${r.id}"
        role="button"
        tabindex="0"
        aria-label="${r.name}"
      >
        <title>${r.name.toUpperCase()} — ${r.category} (${r.electrodes.join(", ")})</title>
      </polygon>
    `;
  }).join("");

  return `
    <div class="brain-photo-stage">
      <img
        class="brain-photo-img brain-photo-img--hero"
        src="/assets/brain/hero_${activeReg.id}.png"
        alt="Photorealistic 3D human brain highlighting ${activeReg.name}"
        draggable="false"
      />
      <svg class="brain-hit-overlay" viewBox="0 0 1000 860" preserveAspectRatio="xMidYMid meet" aria-label="Interactive clickable brain regions">
        ${hitPolys}
      </svg>
      <div id="brain-hover-badge" class="brain-hover-badge" aria-hidden="true"></div>
    </div>
  `;
}

function getCurrentRegion() {
  return BRAIN_REGIONS[BrainAtlasState.index];
}

function selectRegionByIndex(idx) {
  const n = BRAIN_REGIONS.length;
  BrainAtlasState.index = ((idx % n) + n) % n;
  renderBrainAtlas();
}

function selectRegionById(id) {
  const idx = BRAIN_REGIONS.findIndex((r) => r.id === id);
  if (idx >= 0) selectRegionByIndex(idx);
}

function renderBrainAtlas() {
  const root = document.getElementById("brain-atlas-root");
  if (!root) return;

  const reg = getCurrentRegion();
  const prevReg = BRAIN_REGIONS[(BrainAtlasState.index - 1 + BRAIN_REGIONS.length) % BRAIN_REGIONS.length];

  const counterEl = document.getElementById("atlas-counter");
  if (counterEl) {
    counterEl.textContent = `${BrainAtlasState.index + 1} / ${BRAIN_REGIONS.length}`;
  }

  const leftPeek = document.getElementById("atlas-left-peek");
  const centerHero = document.getElementById("atlas-center-hero");
  const rightMini = document.getElementById("atlas-right-mini");

  leftPeek.innerHTML = `
    <div class="atlas-peek-label">◀ ${prevReg.name}</div>
    <img class="brain-photo-img brain-photo-img--peek" src="/assets/brain/hero_${prevReg.id}.png" alt="Previous region: ${prevReg.name}" draggable="false" />
  `;

  centerHero.innerHTML = _buildHeroPhotorealStage(reg);

  rightMini.innerHTML = `
    <div class="mini-card-header">
      <span class="mini-card-tag">Lateral Reference</span>
      <span class="badge badge-info">${reg.electrodes.slice(0, 3).join(" · ")}</span>
    </div>
    <img class="brain-photo-img brain-photo-img--mini" src="/assets/brain/mini_${reg.id}.png" alt="Lateral reference highlighting ${reg.name}" draggable="false" />
    <div class="mini-card-caption">
      <strong>${reg.name}</strong>
      <span>${reg.category}</span>
      <span class="mini-band">Band: ${reg.bands}</span>
    </div>
    <button type="button" class="btn mini-jump-btn" id="atlas-jump-project" data-jump-tab="${reg.bciProject.tab}">
      ↗ ${reg.bciProject.label}
    </button>
  `;

  const hoverBadge = document.getElementById("brain-hover-badge");
  centerHero.querySelectorAll(".brain-hit-poly").forEach((poly) => {
    const rid = poly.dataset.regionId;
    const regionObj = BRAIN_REGIONS.find((r) => r.id === rid);
    const pick = () => selectRegionById(rid);
    poly.addEventListener("click", pick);
    poly.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        pick();
      }
    });
    poly.addEventListener("mouseenter", () => {
      if (hoverBadge && regionObj) {
        hoverBadge.textContent = `${regionObj.name} · ${regionObj.electrodes.slice(0, 3).join(", ")}`;
        hoverBadge.classList.add("visible");
      }
    });
    poly.addEventListener("mouseleave", () => {
      if (hoverBadge) hoverBadge.classList.remove("visible");
    });
  });

  leftPeek.onclick = () => selectRegionByIndex(BrainAtlasState.index - 1);
  const jumpBtn = document.getElementById("atlas-jump-project");
  if (jumpBtn) {
    jumpBtn.addEventListener("click", () => {
      if (typeof switchTab === "function") switchTab(jumpBtn.dataset.jumpTab);
    });
  }

  document.getElementById("atlas-kicker").textContent = `${reg.category.toUpperCase()} · REGION ${BrainAtlasState.index + 1} OF ${BRAIN_REGIONS.length} · EEG: ${reg.electrodes.join(", ")}`;
  document.getElementById("atlas-word-display").innerHTML = `<span class="atlas-region-title">${reg.name}</span>`;
  document.getElementById("atlas-etymology").innerHTML = `<em>${reg.etymology}</em> — ${reg.functionText}`;

  const pillsEl = document.getElementById("atlas-region-pills");
  pillsEl.innerHTML = BRAIN_REGIONS.map((r, i) => {
    const active = i === BrainAtlasState.index ? "active" : "";
    return `<button type="button" class="pill-opt ${active}" data-reg-idx="${i}">${r.name}</button>`;
  }).join("");
  pillsEl.querySelectorAll("[data-reg-idx]").forEach((btn) => {
    btn.addEventListener("click", () => selectRegionByIndex(Number(btn.dataset.regIdx)));
  });
}

function initBrainAtlas() {
  const root = document.getElementById("brain-atlas-root");
  if (!root) return;

  _preloadBrainAssets();

  document.getElementById("atlas-prev")?.addEventListener("click", () => selectRegionByIndex(BrainAtlasState.index - 1));
  document.getElementById("atlas-next")?.addEventListener("click", () => selectRegionByIndex(BrainAtlasState.index + 1));

  const heroWrap = document.getElementById("atlas-center-hero");
  heroWrap.addEventListener("mousemove", (e) => {
    const rect = heroWrap.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    heroWrap.style.transform = `perspective(950px) rotateY(${(nx * 13).toFixed(2)}deg) rotateX(${(-ny * 9).toFixed(2)}deg)`;
  });
  heroWrap.addEventListener("mouseleave", () => {
    heroWrap.style.transform = "perspective(950px) rotateY(0deg) rotateX(0deg)";
  });

  document.addEventListener("keydown", (e) => {
    const panel = document.getElementById("panel-brain");
    if (!panel || !panel.classList.contains("active")) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (document.activeElement?.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;

    if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectRegionByIndex(BrainAtlasState.index - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      selectRegionByIndex(BrainAtlasState.index + 1);
    }
  });

  renderBrainAtlas();
}

document.addEventListener("DOMContentLoaded", initBrainAtlas);
