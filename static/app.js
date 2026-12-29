"use strict";

function esc(val) {
  return String(val ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const TAB_META = {
  overview: {
    title: "Brain / Bio-Scan — BCI, Clinical Neuroanatomy, Disorders & Computational Neuroscience",
    desc: "3D cortical & EEG mapping, 3T MRI clinical cases, 12 neurological disorders with DOI papers, live EEG/FFT & spiking neuron simulators, and 11-chapter BCI guide.",
  },
  brain: {
    title: "3D Brain Explorer & 10-20 EEG Montages — Brain / Bio-Scan Portal",
    desc: "Interactive 3D cortical and subcortical brain atlas with 10-20 EEG electrodes, frequency bands, and paradigm montage presets.",
  },
  eanatomy: {
    title: "Brain e-Anatomy PACS & 3T MRI Atlas — Brain / Bio-Scan Portal",
    desc: "Human and comparative veterinary brain neuroimaging modules, anatomical landmarks, neuroradiology clinical cases, and e-MRI physics.",
  },
  disorders: {
    title: "Neurological Disorders, Mechanisms & DOI Papers — Brain / Bio-Scan Portal",
    desc: "12 neurological disorders with neural circuits, biological causes, safety precautions, scientific outcomes achieved, and verified DOI research papers.",
  },
  gallery: {
    title: "Curatorial Neuroscience Exhibits & PhD Trails — Brain / Bio-Scan Portal",
    desc: "Multi-scale neuroscience exhibit monograph from cellular biophysics to conscious society with BibTeX citation export.",
  },
  kb: {
    title: "BCI, Robotics, Comp. Neuro & Clinical Knowledge Base — Brain / Bio-Scan Portal",
    desc: "11-chapter reference spanning brainwaves, 5-layer neural sensing, SUDEP/RNS, HRI trust, live EEG/LIF simulators, regulation, and 27 neurotech companies.",
  },
};

let currentActiveTab = "overview";
let currentActiveKbChapter = "";

function _buildDeepLink(tabId, subPart) {
  const cleanTab = tabId === "gallery" ? "exhibits" : tabId;
  const hash = subPart ? `#${cleanTab}/${subPart}` : cleanTab === "overview" ? "" : `#${cleanTab}`;
  return `${window.location.origin}${window.location.pathname}${hash}`;
}

function _syncSeoAndUrl(tabId, subPart = "", pushUrl = true) {
  const meta = TAB_META[tabId] || TAB_META.overview;
  document.title = meta.title;
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute("content", meta.desc);
  const canon = document.getElementById("canonical-link");
  if (canon) canon.setAttribute("href", `${window.location.origin}/`);
  const ogUrl = document.getElementById("og-url-meta");
  if (ogUrl) ogUrl.setAttribute("content", _buildDeepLink(tabId, subPart));

  if (pushUrl) {
    const cleanTab = tabId === "gallery" ? "exhibits" : tabId;
    const targetHash = subPart ? `#${cleanTab}/${subPart}` : cleanTab === "overview" ? "" : `#${cleanTab}`;
    if (window.location.hash !== targetHash) {
      try {
        window.history.replaceState(null, "", window.location.pathname + window.location.search + targetHash);
      } catch {
        // ignore
      }
    }
  }
}

function switchTab(tabId, options = {}) {
  const normalized = tabId === "exhibits" ? "gallery" : tabId;
  if (!TAB_META[normalized]) return;
  currentActiveTab = normalized;
  if (normalized !== "kb") currentActiveKbChapter = "";

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const selected = btn.dataset.tab === normalized;
    btn.setAttribute("aria-selected", selected ? "true" : "false");
  });
  document.querySelectorAll(".panel").forEach((p) => {
    p.classList.toggle("active", p.id === `panel-${normalized}`);
  });

  _syncSeoAndUrl(normalized, options.subPart || (normalized === "kb" ? currentActiveKbChapter : ""), options.updateHash !== false);
  if (!options.preserveScroll) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

window.updatePortalSubHash = function (subPart) {
  if (currentActiveTab === "kb") currentActiveKbChapter = subPart || "";
  _syncSeoAndUrl(currentActiveTab, subPart, true);
};

function applyRouteFromHash() {
  const raw = window.location.hash.replace(/^#/, "").trim().toLowerCase();
  if (!raw) return;
  const [rawTab, subPart] = raw.split("/", 2);
  const tab = rawTab === "exhibits" ? "gallery" : rawTab;
  if (!TAB_META[tab]) return;

  switchTab(tab, { subPart: subPart || "", updateHash: false, preserveScroll: true });
  if (tab === "kb" && subPart && typeof window.openKbChapter === "function") {
    window.openKbChapter(subPart, { syncHash: false });
  }
}

function openShareDialog(forceTab) {
  const dlg = document.getElementById("share-dialog");
  if (!dlg) return;
  const activeTab = forceTab || currentActiveTab || "overview";
  const sub = activeTab === "kb" ? currentActiveKbChapter : "";
  const url = _buildDeepLink(activeTab, sub);
  const meta = TAB_META[activeTab] || TAB_META.overview;
  const shareText = `${meta.title} — ${meta.desc}`;

  const urlInput = document.getElementById("share-url-input");
  if (urlInput) urlInput.value = url;

  const encUrl = encodeURIComponent(url);
  const encTxt = encodeURIComponent(shareText);
  const li = document.getElementById("share-li");
  const tw = document.getElementById("share-x");
  const rd = document.getElementById("share-rd");
  const wa = document.getElementById("share-wa");
  const em = document.getElementById("share-em");

  if (li) li.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encUrl}`;
  if (tw) tw.href = `https://twitter.com/intent/tweet?url=${encUrl}&text=${encTxt}`;
  if (rd) rd.href = `https://www.reddit.com/submit?url=${encUrl}&title=${encodeURIComponent(meta.title)}`;
  if (wa) wa.href = `https://wa.me/?text=${encodeURIComponent(meta.title + " " + url)}`;
  if (em) em.href = `mailto:?subject=${encodeURIComponent(meta.title)}&body=${encTxt}%0A%0A${encUrl}`;

  const bib = `@misc{mahajan2026bioscan,\n  author = {Mahajan, Ravi},\n  title = {${meta.title}},\n  year = {2026},\n  url = {${url}}\n}`;
  const apa = `Mahajan, R. (2026). ${meta.title}. Retrieved from ${url}`;

  const pre = document.getElementById("share-bib-preview");
  if (pre) pre.textContent = bib;

  const copyBtn = document.getElementById("share-copy-url");
  if (copyBtn) {
    copyBtn.textContent = "⎘ Copy Link";
    copyBtn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(url);
        copyBtn.textContent = "✓ Copied Link";
        setTimeout(() => { copyBtn.textContent = "⎘ Copy Link"; }, 1600);
      } catch {
        urlInput?.select();
      }
    };
  }

  const bibBtn = document.getElementById("share-copy-bib");
  if (bibBtn) {
    bibBtn.textContent = "⎘ Copy BibTeX";
    bibBtn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(bib);
        bibBtn.textContent = "✓ BibTeX Copied";
        setTimeout(() => { bibBtn.textContent = "⎘ Copy BibTeX"; }, 1600);
      } catch { /* ignore */ }
    };
  }

  const apaBtn = document.getElementById("share-copy-apa");
  if (apaBtn) {
    apaBtn.textContent = "⎘ Copy APA";
    apaBtn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(apa);
        apaBtn.textContent = "✓ APA Copied";
        setTimeout(() => { apaBtn.textContent = "⎘ Copy APA"; }, 1600);
      } catch { /* ignore */ }
    };
  }

  if (!dlg.open) dlg.showModal();
}

window.openShareDialog = openShareDialog;

function renderOverview() {
  const stagesEl = document.getElementById("overview-stages");
  if (!stagesEl) return;

  const cards = [
    {
      tab: "brain",
      num: "01 · INTERACTIVE 3D CORTEX",
      title: "Brain Explorer",
      desc: "3D cortical & subcortical anatomy with 10–20 EEG electrode landmarks, frequency bands, and paradigm montage presets.",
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
      desc: "Curated multi-scale neuroscience monograph spanning cellular biophysics to conscious society, with seminar inquiry prompts and BibTeX citations.",
      metric: "Curatorial Exhibit Monograph",
      sub: "6 Thematic Chapters · Guided PhD Trails · Exhibit Index",
    },
    {
      tab: "kb",
      num: "05 · COMPLETE BCI & HCI GUIDE",
      title: "Knowledge Base",
      desc: "EEG, 5-layer neural sensing physics, epilepsy SUDEP/RNS benchmarks, HRI trust, FDA/EU AI Act regulation, neurorights, and 27 neurotech startups.",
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

  document.getElementById("share-open-btn")?.addEventListener("click", () => openShareDialog());
  const shareDlg = document.getElementById("share-dialog");
  if (shareDlg) {
    document.getElementById("share-close-btn")?.addEventListener("click", () => shareDlg.close());
    shareDlg.addEventListener("click", (e) => {
      if (e.target === shareDlg) shareDlg.close();
    });
  }

  applyRouteFromHash();
  window.addEventListener("hashchange", applyRouteFromHash);
}

document.addEventListener("DOMContentLoaded", initUI);
