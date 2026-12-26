"use strict";

function esc(val) {
  return String(val ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function switchTab(tabId) {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const selected = btn.dataset.tab === tabId;
    btn.setAttribute("aria-selected", selected ? "true" : "false");
  });
  document.querySelectorAll(".panel").forEach((p) => {
    p.classList.toggle("active", p.id === `panel-${tabId}`);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderOverview() {
  const stagesEl = document.getElementById("overview-stages");
  if (!stagesEl) return;

  const cards = [
    {
      tab: "brain",
      num: "01 · INTERACTIVE 3D CORTEX",
      title: "Brain Explorer",
      desc: "Photorealistic 3D sculpted cortical & subcortical regions with interactive hover/click inspection, 10–20 EEG landmarks, frequency bands, and functional notes.",
      metric: "Interactive 3D Cortical Atlas",
      sub: "Hover & Click Regions · EEG Electrodes & Frequency Bands",
    },
    {
      tab: "eanatomy",
      num: "02 · CLINICAL RADIOLOGY PACS",
      title: "Brain e-Anatomy",
      desc: "Human & comparative veterinary brain modules, anatomical structures, neuroradiology clinical e-Cases, Foundations curriculum, and exact e-MRI physics courses.",
      metric: "Clinical PACS, Cases & e-MRI",
      sub: "Windowing, Zoom, Anatomical Pins & Image Downloads",
    },
    {
      tab: "disorders",
      num: "03 · CLINICAL EVIDENCE & DOIS",
      title: "Disorders & Research",
      desc: "12 neurological, psychiatric & motor conditions with biological causes, safety precautions, scientific breakthroughs achieved, and verified peer-reviewed DOI papers.",
      metric: "Diseases, Precautions & Papers",
      sub: "ALS · SCI · Epilepsy · Parkinson's · Stroke · Pain · BibTeX",
    },
    {
      tab: "gallery",
      num: "04 · CURATORIAL MONOGRAPH",
      title: "Neuroscience Exhibits",
      desc: "Curated neuroscience exhibit monograph organized from cellular biophysics to conscious society, with PhD seminar reflections, BibTeX export, and Reading List.",
      metric: "Curatorial Exhibit Monograph",
      sub: "6 Thematic Chapters · Guided PhD Trails · Exhibit Index",
    },
    {
      tab: "kb",
      num: "05 · COMPLETE BCI & HCI GUIDE",
      title: "Knowledge Base",
      desc: "Plain-English and clinical reference spanning brainwaves, closed-loop BCI pipelines, 5-layer sensing depth, SUDEP/RNS, HRI trust, neurorights, and 27 neurotech startups.",
      metric: "11-Chapter BCI & Neuroscience Guide",
      sub: "7 Scientific Diagrams · Disorders · Landmark Papers · Startups",
    },
    {
      tab: "kb",
      kbChapter: "ch11",
      num: "06 · SIMULATORS & EMBODIED AI",
      title: "Comp. Neuro & Robotics Lab",
      desc: "Real-time EEG/FFT spectral simulator with injectable blink/EMG/60 Hz noise, Hodgkin/LIF spiking neuron simulator, closed-loop robotics latency budgeter & decoders.",
      metric: "Live Physics & Control Workbench",
      sub: "Canvas EEG/FFT · LIF Spiking Neuron · Robotics Latency Budget",
    },
  ];

  stagesEl.innerHTML = cards
    .map(
      (c) => `
      <article class="card stage-card" data-jump="${c.tab}" ${c.kbChapter ? `data-kb-target="${c.kbChapter}"` : ""} tabindex="0" role="button" aria-label="Open ${esc(c.title)}">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.4rem;">
            <span class="stage-num">${esc(c.num)}</span>
          </div>
          <h3>${esc(c.title)}</h3>
          <p class="card-sub" style="margin-bottom:0.75rem;">${esc(c.desc)}</p>
        </div>
        <div>
          <div style="font-weight:700;font-size:0.9rem;color:var(--accent-1);">${esc(c.metric)}</div>
          <div class="kpi-meta">${esc(c.sub)}</div>
        </div>
      </article>
    `
    )
    .join("");

  stagesEl.querySelectorAll(".stage-card").forEach((el) => {
    const go = () => {
      switchTab(el.dataset.jump);
      if (el.dataset.kbTarget && typeof window.openKbChapter === "function") {
        window.openKbChapter(el.dataset.kbTarget);
      }
    };
    el.addEventListener("click", go);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        go();
      }
    });
  });
}

function initBioScanConsole() {
  const scans = {
    cortex: {
      src: "/assets/eanatomy/brain_encephalon.jpg",
      amber: true,
      label: "3D CORTICAL SURFACE",
    },
    sagittal: {
      src: "/assets/eanatomy/mri_sagittal_brain.jpg",
      amber: false,
      label: "SAGITTAL T1 · 3.0T MRI",
    },
    axial: {
      src: "/assets/eanatomy/mri_axial_brain.jpg",
      amber: false,
      label: "AXIAL T2 · FSE MRI",
    },
    mra: {
      src: "/assets/eanatomy/mra_brain.jpg",
      amber: false,
      label: "CEREBRAL MRA · 3D TOF",
    },
  };

  const imgEl = document.getElementById("bioscan-img");
  const labelEl = document.getElementById("bio-hud-label");

  document.querySelectorAll("[data-bio-scan]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.bioScan;
      const s = scans[key];
      if (!s || !imgEl) return;
      document.querySelectorAll("[data-bio-scan]").forEach((b) => b.classList.toggle("active", b === btn));
      imgEl.src = s.src;
      imgEl.classList.toggle("is-amber", s.amber);
      if (labelEl) labelEl.textContent = s.label;
    });
  });
}

function initUI() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  const savedTheme = localStorage.getItem("bci-portal-theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  const themeBtn = document.getElementById("theme-toggle");
  const syncThemeLabel = () => {
    const cur = document.documentElement.getAttribute("data-theme");
    themeBtn.textContent = cur === "dark" ? "☀ Light Mode" : "☾ Dark Mode";
  };
  syncThemeLabel();
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("bci-portal-theme", next);
    syncThemeLabel();
  });

  const dialog = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbTitle = document.getElementById("lightbox-title");
  if (dialog && lbImg && lbTitle) {
    document.querySelectorAll("[data-lightbox-src]").forEach((frame) => {
      frame.addEventListener("click", () => {
        lbImg.src = frame.dataset.lightboxSrc;
        lbTitle.textContent = frame.dataset.lightboxTitle || "Figure Preview";
        dialog.showModal();
      });
    });
    document.getElementById("lightbox-close")?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  initBioScanConsole();
  renderOverview();
}

document.addEventListener("DOMContentLoaded", initUI);
