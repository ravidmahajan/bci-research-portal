"use strict";

/**
 * PhD Curatorial Monograph & Multi-Scale Neuroscience Exhibit Archive (53 Full-HD Plates)
 * Features:
 *  - Interactive Multi-Scale Spatial–Temporal Axis (10⁻⁶ m Cellular -> 10⁹ s Lifespan & Neuroethics)
 *  - 3 Scholarly View Modes:
 *      1) Curatorial Monograph (Roman-numeral chapter mastheads, asymmetric Featured Spotlight plate + archival grid)
 *      2) Guided PhD Thematic Tours (4 cross-category narrative trails with gold connective commentary)
 *      3) Plate Catalog (53-plate searchable table with quick HD downloads and Reading List bookmarks)
 *  - Personal Research Reading List (localStorage bookmarks + ★ Saved filter)
 *  - Scholarly Plate Inspector (<dialog> lightbox with PhD Seminar Inquiry prompt, 1-click BibTeX/APA citation copy,
 *    BCI project jump button, keyboard navigation, and Full-HD download)
 */

const CURATORIAL_SCALES = [
  {
    id: "neurons-signaling",
    roman: "I",
    scale: "Microscopic · Neurons & Glia",
    shortLabel: "Cellular & Synaptic",
    thesis:
      "All cognition and BCI observability originate in transmembrane ion fluxes across excitable axons, chemical synapses, and myelinated saltatory nodes.",
    question:
      "How do axonal conduction velocity, myelination integrity, and glial homeostasis bound the temporal bandwidth of closed-loop neural interfaces?",
    mechanism: "Voltage-gated Na⁺/K⁺ action potentials · Saltatory conduction · Synaptic vesicle release",
    projectTab: "kb",
    projectLabel: "Knowledge Base: Brain Basics",
    inquiryPrompt:
      "Consider how microscopic single-neuron action potentials aggregate into macroscopic local field potentials (LFPs) and scalp EEG oscillations — what spatial filtering is lost across the skull?",
  },
  {
    id: "connectome-imaging",
    roman: "II",
    scale: "Network · Wiring & DTI",
    shortLabel: "Connectome & Tracts",
    thesis:
      "Long-range myelinated fasciculi weave segregated cortical hubs into an integrated small-world network visible via Brainbow fluorescence and 3D DTI tractography.",
    question:
      "How does individual structural connectome topology predict inter-subject variance (LOSO) in noninvasive EEG/fMRI decoding?",
    mechanism: "Anisotropic axonal water diffusion (DTI FA) · Structural-functional coupling",
    projectTab: "eanatomy",
    projectLabel: "Brain e-Anatomy (DTI & MRI)",
    inquiryPrompt:
      "Compare confocal cellular tracing (Brainbow) against millimeter-scale Diffusion Tensor Imaging — how do crossing fibers challenge macroscale tract reconstruction?",
  },
  {
    id: "anatomy-specimens",
    roman: "III",
    scale: "Structural · Brain & Spine",
    shortLabel: "Gross Anatomy & Specimens",
    thesis:
      "Macroscale cortical folding, cerebrospinal fluid buoyancy, and skull–brain geometry establish the physical volume conductor through which neural fields propagate.",
    question:
      "Why does subject-specific sulcal geometry and skull conductivity require inverse cortical source reconstruction (sLORETA) rather than raw scalp topography?",
    mechanism: "Gyral dipole orientation · 3-shell BEM volume conduction · CSF shunting",
    projectTab: "eanatomy",
    projectLabel: "Brain e-Anatomy (3T MRI & Meninges)",
    inquiryPrompt:
      "Observe the preserved brain-and-spinal-cord continuity and cortical sulci: which cortical folds produce tangential vs. radial dipoles measurable by scalp EEG versus MEG?",
  },
  {
    id: "motor-touch",
    roman: "IV",
    scale: "Action · Movement & Touch",
    shortLabel: "Sensorimotor Loops",
    thesis:
      "Voluntary action is not an open-loop command but a predictive sensorimotor dialogue uniting SMA planning, contralateral M1 execution, dopaminergic gating, and cerebellar forward models.",
    question:
      "How can low-dimensional motor synergies (PCA/RPCA) and closed-loop tactile feedback close the embodiment gap in 20-DOF prosthetic hands?",
    mechanism: "Contralateral 8–30 Hz mu/beta ERD · Efference copy cancellation · Motor synergies",
    projectTab: "kb",
    projectLabel: "Knowledge Base: BCI & Prosthetics",
    inquiryPrompt:
      "Why does the cerebellum cancel self-generated tactile sensations (self-tickling), and what does this imply for designing natural somatosensory feedback in bidirectional BCIs?",
  },
  {
    id: "perception-memory",
    roman: "V",
    scale: "Cognitive · Memory & Language",
    shortLabel: "Perception, Memory & Language",
    thesis:
      "Perception is active Bayesian inference: dorsal/ventral visual streams, thalamic gating, ACC conflict detectors, and hippocampal consolidation continuously construct unified conscious experience.",
    question:
      "How can neural decoders exploit cognitive error signals (ACC ErrP), attentional bottlenecks, and multisensory priors without being fooled by behavioral shortcuts?",
    mechanism: "Top-down predictive coding · ACC conflict monitoring · Hippocampal consolidation",
    projectTab: "brain",
    projectLabel: "3D Brain Explorer",
    inquiryPrompt:
      "Reflect on the Stroop conflict and McGurk audiovisual illusions: what do perceptual errors reveal about the brain's optimization objective under noisy sensory inputs?",
  },
  {
    id: "emotion-lifespan",
    roman: "VI",
    scale: "Human · Emotion & Ethics",
    shortLabel: "Affect, Lifespan & Ethics",
    thesis:
      "Subcortical emotional salience, autonomic fight-or-flight physiology, and 90-year neuroplastic remodeling remind us that brain technology is inseparable from human identity and neural privacy.",
    question:
      "How do we build trustworthy affective BCIs that resist ocular/EMG shortcuts while safeguarding mental privacy via edge quantization and Differential Privacy?",
    mechanism: "Amygdala–autonomic coupling (EEG+EDA+PPG) · Lifelong neuroplasticity · Neuroethics",
    projectTab: "kb",
    projectLabel: "Knowledge Base: Regulation & Neurorights",
    inquiryPrompt:
      "As brain decoding moves from clinical rehabilitation toward consumer wearables, what technical safeguards (such as on-device INT8 inference and DP telemetry) must be non-negotiable?",
  },
];

const GUIDED_PHD_TOURS = [
  {
    id: "tour-biophysics-bci",
    num: "TRAIL 01",
    title: "From Squid Giant Axon to Closed-Loop BCI",
    duration: "6 Plates · Biophysics → Motor Decoding",
    thesis:
      "Trace the physical chain of neural engineering from a single giant invertebrate axon to saltatory myelin speed, contralateral motor cortex planning, and high-DOF robotic hand control.",
    projectTab: "kb",
    projectLabel: "Open Knowledge Base",
    stops: [
      { slug: "see-a-real-neuron-squid-giant-axon", note: "Start at the cellular foundation: giant unmyelinated squid axons allowed Hodgkin & Huxley to record transmembrane action potentials directly." },
      { slug: "electricity-and-chemistry", note: "Electrical spikes convert to chemical neurotransmitters across the synaptic cleft — creating the postsynaptic potentials that generate scalp EEG." },
      { slug: "painful-lesson-signaling-speed", note: "Myelin sheaths multiply axonal conduction velocity by >50×, establishing the physiological timing floor that closed-loop BCIs (<50 ms SLA) must respect." },
      { slug: "get-a-move-on-dopamine-motor", note: "Voluntary motor intent crosses the midline at the medullary pyramids and is gated by basal ganglia dopamine before reaching spinal motor neurons." },
      { slug: "the-past-is-always-present-sma", note: "Before muscles ever move, the Supplementary Motor Area (SMA) builds a readiness potential — the exact pre-movement signal decoded in motor imagery BCIs." },
      { slug: "simple-actions-are-complex", note: "Real-world grasping coordinates 20+ hand degrees of freedom effortlessly through low-dimensional cortical and spinal motor synergies." },
    ],
  },
  {
    id: "tour-predictive-brain",
    num: "TRAIL 02",
    title: "The Predictive Brain: Illusions, Conflict & Error Signals",
    duration: "6 Plates · Active Inference → ErrP",
    thesis:
      "Explore how the brain predicts sensory consequences before they arrive — revealed dramatically when predictions clash with reality in self-tickling, Stroop conflict, and McGurk speech fusion.",
    projectTab: "brain",
    projectLabel: "Open 3D Brain Explorer",
    stops: [
      { slug: "you-cant-surprise-yourself-cerebellum", note: "The cerebellum generates an internal forward model ('efference copy') that predicts and cancels the tactile consequence of your own self-touch." },
      { slug: "your-brain-leaps-over-gaps", note: "Rather than passively recording pixels, cortical hierarchies continuously fill missing sensory evidence using top-down Bayesian priors." },
      { slug: "how-do-you-hear-words-mcgurk", note: "When lip motion contradicts acoustic phonemes, superior temporal sulcus fuses both modalities into a third perceived syllable (the McGurk effect)." },
      { slug: "cope-with-conflict-stroop-acc", note: "Conflicting automatic vs. goal-directed responses ignite the Anterior Cingulate Cortex (ACC) — the same hub generating Error-Related Potentials (ErrP) in adaptive BCIs." },
      { slug: "you-look-so-familiar-ffa-pareidolia", note: "Highly tuned face priors in the Fusiform Face Area fire even on inanimate patterns (pareidolia), illustrating high-sensitivity evolutionary feature detectors." },
      { slug: "multitasking-is-a-myth", note: "Prefrontal executive capacity is fundamentally serial — rapid task-switching incurs measurable metabolic and temporal switching penalties." },
    ],
  },
  {
    id: "tour-lifespan-connectome",
    num: "TRAIL 03",
    title: "Wiring, Plasticity & The 90-Year Lifespan Connectome",
    duration: "7 Plates · Birth → Age 90 → Recovery",
    thesis:
      "Follow the human connectome across nine decades: from early synaptic explosion and competitive pruning to 3D white-matter tractography, healthy aging, and post-injury cortical reorganization.",
    projectTab: "eanatomy",
    projectLabel: "Open Brain e-Anatomy",
    stops: [
      { slug: "your-brain-is-well-connected", note: "Infancy explodes with ~10¹⁵ synapses by age 3 before experience-dependent pruning refines efficient adult neural highways by adolescence." },
      { slug: "neural-microscopy-brainbow-wall", note: "Combinatorial Brainbow fluorescence tags individual neighboring axons in distinct hues, resolving dense local microcircuit wiring." },
      { slug: "how-is-your-brain-wired-dtisculpture", note: "At whole-brain scale, Diffusion Tensor Imaging maps major myelinated highways linking frontal, parietal, temporal, and occipital hubs." },
      { slug: "changing-brain-ages-0-to-20", note: "Posterior sensory areas mature first while prefrontal executive myelination continues sculpting impulse control into the mid-20s." },
      { slug: "changing-brain-ages-20-to-60", note: "Midlife balances subtle volumetric shifts with peak crystallized knowledge, semantic integration, and network specialization." },
      { slug: "changing-brain-ages-60-to-90", note: "Healthy older brains recruit bilateral compensatory networks to preserve cognitive performance despite white-matter slowing." },
      { slug: "your-brain-under-construction", note: "Neuroplasticity never stops — targeted BCI neurofeedback harnesses Hebbian co-activation to reroute motor recovery after stroke." },
    ],
  },
  {
    id: "tour-affect-neuroethics",
    num: "TRAIL 04",
    title: "Affective Circuits, Shortcuts & Responsible Neuroethics",
    duration: "5 Plates · Emotion → Autonomic → Privacy",
    thesis:
      "Examine fast subcortical emotion highways and autonomic arousal markers alongside the ethical imperative for shortcut-audited, privacy-preserving neurotechnology.",
    projectTab: "kb",
    projectLabel: "Open Ethics & Neurorights",
    stops: [
      { slug: "afraid-think-twice-amygdala", note: "A rapid subcortical thalamic–amygdala 'low road' triggers defensive alertness milliseconds before detailed cortical evaluation completes." },
      { slug: "run-for-your-life-fight-or-flight", note: "Sympathetic nervous activation produces measurable electrodermal (EDA) and heart-rate (PPG) surges — key peripheral streams in multimodal affective BCIs." },
      { slug: "emotions-are-universal", note: "Facial expressions broadcast core emotional states — yet frontal EEG electrodes must be audited so decoders don't cheat on facial EMG or eye blinks." },
      { slug: "preserved-human-brain-spinal-cord", note: "Confronting the real human brain and spinal cord anchors neural engineering in anatomical humility and respect for human embodiment." },
      { slug: "new-knowledge-raises-new-questions", note: "Every breakthrough in neural decoding raises urgent questions of cognitive liberty, informed consent, and mathematical privacy guarantees." },
    ],
  },
];

const READING_LIST_KEY = "bci-exhibit-reading-list-v1";

const GalleryState = {
  manifest: null,
  activeCategory: "all",
  viewMode: "monograph", // "monograph" | "tours" | "ledger"
  activeTourId: GUIDED_PHD_TOURS[0].id,
  savedOnly: false,
  savedSlugs: new Set(),
  searchQuery: "",
  filteredItems: [],
  lightboxIndex: -1,
};

function _gEsc(val) {
  return String(val ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function loadReadingList() {
  try {
    const raw = JSON.parse(localStorage.getItem(READING_LIST_KEY) || "[]");
    if (Array.isArray(raw)) GalleryState.savedSlugs = new Set(raw);
  } catch {
    GalleryState.savedSlugs = new Set();
  }
}

function saveReadingList() {
  try {
    localStorage.setItem(READING_LIST_KEY, JSON.stringify([...GalleryState.savedSlugs]));
  } catch {
    // ignore quota errors
  }
}

function toggleBookmark(slug) {
  if (GalleryState.savedSlugs.has(slug)) {
    GalleryState.savedSlugs.delete(slug);
  } else {
    GalleryState.savedSlugs.add(slug);
  }
  saveReadingList();
  updateSavedCounter();
  renderScaleLadder();
  renderGalleryBody();
  if (GalleryState.lightboxIndex >= 0 && document.getElementById("gallery-lightbox")?.open) {
    const cur = GalleryState.filteredItems[GalleryState.lightboxIndex];
    if (cur && cur.slug === slug) syncLightboxBookmark(slug);
  }
}

function updateSavedCounter() {
  const btn = document.getElementById("gal-saved-toggle");
  if (!btn) return;
  const n = GalleryState.savedSlugs.size;
  btn.textContent = GalleryState.savedOnly ? `★ Reading List (${n}) · ON` : `☆ Reading List (${n})`;
  btn.classList.toggle("active", GalleryState.savedOnly);
}

function getScaleMeta(catId) {
  return CURATORIAL_SCALES.find((s) => s.id === catId) || CURATORIAL_SCALES[0];
}

function getCategoryMeta(catId) {
  return (GalleryState.manifest?.categories || []).find((c) => c.id === catId) || {
    id: catId,
    title: catId,
    subtitle: "",
    accent: "#e2b66d",
  };
}

function getPlateCode(item) {
  if (!GalleryState.manifest) return "EXH-01";
  const idx = GalleryState.manifest.items.findIndex((x) => x.slug === item.slug);
  return `EXH-${String(idx + 1).padStart(2, "0")}`;
}

function renderScaleLadder() {
  const ladderEl = document.getElementById("gal-scale-ladder");
  const thesisEl = document.getElementById("gal-scale-thesis");
  if (!ladderEl || !GalleryState.manifest) return;

  const counts = {};
  GalleryState.manifest.items.forEach((it) => {
    counts[it.category] = (counts[it.category] || 0) + 1;
  });

  const allActive = GalleryState.activeCategory === "all";
  let nodesHtml = `
    <button type="button" class="cur-scale-node ${allActive ? "active" : ""}" data-scale-cat="all">
      <span class="cur-scale-roman">ALL CHAPTERS</span>
      <span class="cur-scale-metric">Full Monograph</span>
      <span class="cur-scale-name">Synapses to Society</span>
    </button>
  `;

  nodesHtml += CURATORIAL_SCALES.map((s) => {
    const active = GalleryState.activeCategory === s.id;
    return `
      <button type="button" class="cur-scale-node ${active ? "active" : ""}" data-scale-cat="${_gEsc(s.id)}">
        <span class="cur-scale-roman">CH. ${s.roman}</span>
        <span class="cur-scale-metric">${_gEsc(s.shortLabel)}</span>
        <span class="cur-scale-name">${_gEsc(s.scale)}</span>
      </button>
    `;
  }).join("");

  ladderEl.innerHTML = nodesHtml;
  ladderEl.querySelectorAll("[data-scale-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      GalleryState.activeCategory = btn.dataset.scaleCat;
      if (GalleryState.viewMode === "tours") {
        GalleryState.viewMode = "monograph";
        syncViewModeButtons();
      }
      renderScaleLadder();
      renderGalleryBody();
    });
  });

  if (thesisEl) {
    if (allActive) {
      thesisEl.innerHTML = `
        <div class="cur-thesis-col">
          <span class="cur-thesis-kicker">CURATORIAL THESIS · NEUROSCIENCE ARCHIVE</span>
          <p>
            Organized from <b>cellular synaptic biophysics</b> through <b>macroscale connectomes</b> and <b>sensorimotor control</b> up to <b>lifespan plasticity &amp; neuroethics</b>. Select any chapter above or follow a <b>Guided PhD Trail</b>.
          </p>
        </div>
        <div class="cur-thesis-meta">
          <div><span>CHAPTERS</span><b>I – VI MONOGRAPH</b></div>
          <div><span>READING LIST</span><b>${GalleryState.savedSlugs.size} SAVED</b></div>
        </div>
      `;
    } else {
      const s = getScaleMeta(GalleryState.activeCategory);
      thesisEl.innerHTML = `
        <div class="cur-thesis-col">
          <span class="cur-thesis-kicker">CHAPTER ${s.roman} · ${_gEsc(s.shortLabel.toUpperCase())}</span>
          <p class="cur-thesis-q">“${_gEsc(s.question)}”</p>
          <p style="margin-top:0.35rem;">${_gEsc(s.thesis)}</p>
        </div>
        <div class="cur-thesis-meta">
          <div><span>BIOPHYSICAL MECHANISM</span><b>${_gEsc(s.mechanism)}</b></div>
          <button type="button" class="btn btn-primary" onclick="switchTab('${_gEsc(s.projectTab)}')">Jump to ${_gEsc(s.projectLabel)} →</button>
        </div>
      `;
    }
  }
}

function getFilteredItems() {
  if (!GalleryState.manifest) return [];
  const q = GalleryState.searchQuery.trim().toLowerCase();
  return GalleryState.manifest.items.filter((it) => {
    if (GalleryState.savedOnly && !GalleryState.savedSlugs.has(it.slug)) return false;
    if (GalleryState.activeCategory !== "all" && it.category !== GalleryState.activeCategory) return false;
    if (!q) return true;
    return (
      it.title.toLowerCase().includes(q) ||
      it.summary.toLowerCase().includes(q) ||
      it.detailed_description.toLowerCase().includes(q) ||
      it.bci_link.toLowerCase().includes(q) ||
      getPlateCode(it).toLowerCase().includes(q)
    );
  });
}

function renderSpotlightPlate(item, flatIndex, scaleMeta) {
  const code = getPlateCode(item);
  const saved = GalleryState.savedSlugs.has(item.slug);
  return `
    <article class="cur-spotlight" data-gal-idx="${flatIndex}" tabindex="0" role="button" aria-label="Inspect featured plate ${_gEsc(item.title)} in Full-HD">
      <div class="cur-spot-media">
        <img src="${_gEsc(item.hd_url)}" alt="${_gEsc(item.title)}" loading="lazy" />
        <span class="cur-plate-code">${code} · FEATURED PLATE</span>
        <span class="gal-hd-badge" style="top:auto;bottom:0.7rem;left:0.7rem;">HD ${_gEsc(item.hd_resolution)}</span>
        <a class="gal-download-btn" href="${_gEsc(item.hd_url)}" download="${_gEsc(item.download_filename)}" title="Download Full-HD (${_gEsc(item.hd_resolution)})" aria-label="Download Full-HD ${_gEsc(item.title)}" data-gal-download="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span>HD</span>
        </a>
      </div>
      <div class="cur-spot-plaque">
        <div class="cur-plaque-top">
          <span class="cur-plaque-scale">CH. ${scaleMeta.roman} · ${_gEsc(scaleMeta.scale)}</span>
          <button type="button" class="cur-save-btn ${saved ? "is-saved" : ""}" data-bookmark-slug="${_gEsc(item.slug)}" title="${saved ? "Remove from Reading List" : "Save to Reading List"}" aria-label="Bookmark ${_gEsc(item.title)}">
            ${saved ? "★ SAVED" : "☆ SAVE"}
          </button>
        </div>
        <h4 class="cur-spot-title">${_gEsc(item.title)}</h4>
        <p class="cur-spot-desc">${_gEsc(item.detailed_description)}</p>
        <div class="cur-spot-inquiry">
          <span>PHD SEMINAR INQUIRY</span>
          <p>${_gEsc(scaleMeta.inquiryPrompt)}</p>
        </div>
        <div class="gal-bci-tag" style="margin-top:auto;">
          <span class="gal-bci-dot" style="background:var(--gold);"></span>
          <span>${_gEsc(item.bci_link)}</span>
        </div>
      </div>
    </article>
  `;
}

function renderGalleryCard(item, flatIndex, scaleMeta) {
  const code = getPlateCode(item);
  const saved = GalleryState.savedSlugs.has(item.slug);
  return `
    <article class="gal-card cur-plate-card" data-gal-idx="${flatIndex}" tabindex="0" role="button" aria-label="Inspect ${_gEsc(item.title)} in Full-HD">
      <div class="gal-media">
        <img src="${_gEsc(item.thumb_url)}" alt="${_gEsc(item.title)}" loading="lazy" />
        <span class="gal-hd-badge">${code} · ${_gEsc(item.hd_resolution)}</span>
        <a
          class="gal-download-btn"
          href="${_gEsc(item.hd_url)}"
          download="${_gEsc(item.download_filename)}"
          title="Download Full-HD (${_gEsc(item.hd_resolution)}, ${_gEsc(item.hd_size_kb)} KB)"
          aria-label="Download Full-HD ${_gEsc(item.title)}"
          data-gal-download="true"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          <span>HD</span>
        </a>
        <div class="gal-zoom-hint" aria-hidden="true">Inspect Full-HD Plate &amp; Seminar Notes</div>
      </div>
      <div class="gal-body">
        <div class="cur-card-meta-row">
          <span class="cur-card-scale">${_gEsc(scaleMeta.scale)}</span>
          <button type="button" class="cur-save-mini ${saved ? "is-saved" : ""}" data-bookmark-slug="${_gEsc(item.slug)}" title="${saved ? "Saved in Reading List" : "Save to Reading List"}" aria-label="Bookmark ${_gEsc(item.title)}">
            ${saved ? "★" : "☆"}
          </button>
        </div>
        <h4 class="gal-title">${_gEsc(item.title)}</h4>
        <p class="gal-desc">${_gEsc(item.detailed_description)}</p>
        <div class="gal-bci-tag">
          <span class="gal-bci-dot" style="background:var(--gold);"></span>
          <span>${_gEsc(item.bci_link)}</span>
        </div>
      </div>
    </article>
  `;
}

function renderMonographView(filtered) {
  const orderedScales = CURATORIAL_SCALES.filter((s) => filtered.some((it) => it.category === s.id));
  let html = "";

  orderedScales.forEach((scale) => {
    const cat = getCategoryMeta(scale.id);
    const catItems = filtered.filter((it) => it.category === scale.id);
    const spotlightItem = catItems[0];
    const restItems = catItems.slice(1);

    html += `
      <section class="gal-category-block cur-chapter" aria-labelledby="cat-head-${_gEsc(scale.id)}">
        <div class="cur-chapter-head">
          <div class="cur-chapter-num">${scale.roman}</div>
          <div class="cur-chapter-info">
            <div class="cur-chapter-kicker">CHAPTER ${scale.roman} · ${_gEsc(scale.scale.toUpperCase())}</div>
            <h3 id="cat-head-${_gEsc(scale.id)}">${_gEsc(cat.title)}</h3>
            <p class="cur-chapter-question">Guiding Question: <em>${_gEsc(scale.question)}</em></p>
          </div>
          <button type="button" class="btn" onclick="switchTab('${_gEsc(scale.projectTab)}')">${_gEsc(scale.projectLabel)} →</button>
        </div>

        ${renderSpotlightPlate(spotlightItem, filtered.indexOf(spotlightItem), scale)}

        ${
          restItems.length
            ? `<div class="gal-grid">${restItems
                .map((it) => renderGalleryCard(it, filtered.indexOf(it), scale))
                .join("")}</div>`
            : ""
        }
      </section>
    `;
  });

  return html;
}

function renderGuidedToursView() {
  const tour = GUIDED_PHD_TOURS.find((t) => t.id === GalleryState.activeTourId) || GUIDED_PHD_TOURS[0];
  const allItems = GalleryState.manifest.items;
  const stopsResolved = tour.stops
    .map((st) => ({ ...st, item: allItems.find((x) => x.slug === st.slug) }))
    .filter((st) => st.item);

  // Set filteredItems to tour items so lightbox Prev/Next walks the tour in order!
  GalleryState.filteredItems = stopsResolved.map((s) => s.item);

  const selectorHtml = GUIDED_PHD_TOURS.map(
    (t) => `
    <button type="button" class="cur-tour-tab ${t.id === tour.id ? "active" : ""}" data-tour-id="${_gEsc(t.id)}">
      <span class="cur-tour-num">${_gEsc(t.num)}</span>
      <strong>${_gEsc(t.title)}</strong>
      <em>${_gEsc(t.duration)}</em>
    </button>
  `
  ).join("");

  const stopsHtml = stopsResolved
    .map((st, idx) => {
      const item = st.item;
      const scale = getScaleMeta(item.category);
      const code = getPlateCode(item);
      const saved = GalleryState.savedSlugs.has(item.slug);
      return `
        <article class="cur-stop" data-gal-idx="${idx}" tabindex="0" role="button" aria-label="Stop ${idx + 1}: ${_gEsc(item.title)}">
          <div class="cur-stop-rail" aria-hidden="true">
            <span class="cur-stop-dot">${String(idx + 1).padStart(2, "0")}</span>
            ${idx < stopsResolved.length - 1 ? `<span class="cur-stop-line"></span>` : ""}
          </div>
          <div class="cur-stop-card">
            <div class="cur-stop-thumb">
              <img src="${_gEsc(item.thumb_url)}" alt="${_gEsc(item.title)}" loading="lazy" />
              <a class="gal-download-btn" href="${_gEsc(item.hd_url)}" download="${_gEsc(item.download_filename)}" title="Download Full-HD" aria-label="Download Full-HD ${_gEsc(item.title)}" data-gal-download="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                <span>HD</span>
              </a>
            </div>
            <div class="cur-stop-body">
              <div class="cur-plaque-top">
                <span class="cur-plaque-scale">STOP ${idx + 1} OF ${stopsResolved.length} · ${code} · ${_gEsc(scale.scale)}</span>
                <button type="button" class="cur-save-btn ${saved ? "is-saved" : ""}" data-bookmark-slug="${_gEsc(item.slug)}">${saved ? "★ SAVED" : "☆ SAVE"}</button>
              </div>
              <h4>${_gEsc(item.title)}</h4>
              <div class="cur-stop-narrative">${_gEsc(st.note)}</div>
              <p class="cur-stop-detail">${_gEsc(item.detailed_description)}</p>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  return `
    <div class="cur-tours-shell">
      <div class="cur-tour-tabs" role="tablist" aria-label="Curated PhD Neuroscience Trails">${selectorHtml}</div>
      <div class="cur-tour-banner">
        <div>
          <span class="cur-thesis-kicker">${_gEsc(tour.num)} · ${_gEsc(tour.duration.toUpperCase())}</span>
          <h3>${_gEsc(tour.title)}</h3>
          <p>${_gEsc(tour.thesis)}</p>
        </div>
        <button type="button" class="btn btn-primary" onclick="switchTab('${_gEsc(tour.projectTab)}')">${_gEsc(tour.projectLabel)} →</button>
      </div>
      <div class="cur-storyboard">${stopsHtml}</div>
    </div>
  `;
}

function renderArchivalLedgerView(filtered) {
  const rowsHtml = filtered
    .map((item, idx) => {
      const code = getPlateCode(item);
      const scale = getScaleMeta(item.category);
      const saved = GalleryState.savedSlugs.has(item.slug);
      return `
        <tr class="cur-ledger-row" data-gal-idx="${idx}">
          <td style="font-family:var(--font-mono);color:var(--gold);font-weight:700;white-space:nowrap;">${code}</td>
          <td><img class="cur-ledger-thumb" src="${_gEsc(item.thumb_url)}" alt="${_gEsc(item.title)}" loading="lazy" /></td>
          <td>
            <strong style="display:block;margin-bottom:0.2rem;">${_gEsc(item.title)}</strong>
            <span style="font-size:0.78rem;color:var(--text-muted);">${_gEsc(item.summary)}</span>
          </td>
          <td style="font-family:var(--font-mono);font-size:0.74rem;white-space:nowrap;">CH. ${scale.roman} · ${_gEsc(scale.scale)}</td>
          <td style="font-size:0.78rem;color:var(--text-muted);">${_gEsc(item.bci_link)}</td>
          <td style="white-space:nowrap;">
            <button type="button" class="cur-save-mini ${saved ? "is-saved" : ""}" data-bookmark-slug="${_gEsc(item.slug)}" title="Save to Reading List">${saved ? "★" : "☆"}</button>
            <a class="btn" style="padding:0.28rem 0.55rem;font-size:0.68rem;margin-left:0.35rem;" href="${_gEsc(item.hd_url)}" download="${_gEsc(item.download_filename)}" data-gal-download="true">⬇ HD</a>
          </td>
        </tr>
      `;
    })
    .join("");

  return `
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:0.85rem;">
        <div>
          <h3>Plate Catalog</h3>
          <p class="card-sub" style="margin:0;">Click any row to open the Full-HD Plate Inspector, bookmark plates to your Reading List, or download 1920px HD plates.</p>
        </div>
        <span class="badge badge-info">Full-HD 1920px Plates</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>ID</th><th>Plate</th><th>Exhibit Title &amp; Summary</th><th>Scale</th><th>BCI Engineering Link</th><th>Actions</th></tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    </div>
  `;
}

function renderGalleryBody() {
  const root = document.getElementById("gallery-sections-root");
  if (!root || !GalleryState.manifest) return;

  const countEl = document.getElementById("gallery-match-count");

  if (GalleryState.viewMode === "tours") {
    root.innerHTML = renderGuidedToursView();
    if (countEl) {
      const t = GUIDED_PHD_TOURS.find((x) => x.id === GalleryState.activeTourId) || GUIDED_PHD_TOURS[0];
      countEl.textContent = `Guided PhD Trail · ${t.title} (${GalleryState.filteredItems.length} curated plates)`;
    }
    root.querySelectorAll("[data-tour-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        GalleryState.activeTourId = btn.dataset.tourId;
        renderGalleryBody();
      });
    });
  } else {
    const filtered = getFilteredItems();
    GalleryState.filteredItems = filtered;
    if (countEl) {
      const isFiltering = Boolean(GalleryState.searchQuery.trim()) || GalleryState.savedOnly || GalleryState.activeCategory !== "all";
      countEl.textContent = isFiltering ? `${filtered.length} plate${filtered.length === 1 ? "" : "s"}` : "";
    }
    if (filtered.length === 0) {
      root.innerHTML = `
        <div class="card" style="text-align:center;padding:2rem 1rem;">
          <p style="margin:0 0 0.85rem;color:var(--text-muted);">
            ${
              GalleryState.savedOnly
                ? "Your Reading List is currently empty. Click ☆ SAVE on any exhibit plate to curate your own PhD study deck."
                : `No exhibits matched "<strong>${_gEsc(GalleryState.searchQuery)}</strong>". Try searching for <em>amygdala</em>, <em>axon</em>, <em>DTI</em>, <em>myelin</em>, or <em>Stroop</em>.`
            }
          </p>
          <button type="button" class="btn btn-primary" id="gal-reset-empty">Show All Exhibits</button>
        </div>
      `;
      document.getElementById("gal-reset-empty")?.addEventListener("click", () => {
        GalleryState.activeCategory = "all";
        GalleryState.savedOnly = false;
        GalleryState.searchQuery = "";
        const inp = document.getElementById("gallery-search");
        if (inp) inp.value = "";
        updateSavedCounter();
        renderScaleLadder();
        renderGalleryBody();
      });
      return;
    }

    root.innerHTML =
      GalleryState.viewMode === "ledger"
        ? renderArchivalLedgerView(filtered)
        : renderMonographView(filtered);
  }

  // Bind download isolation, bookmarks, and Lightbox triggers
  root.querySelectorAll("[data-gal-download]").forEach((link) => {
    link.addEventListener("click", (e) => e.stopPropagation());
  });

  root.querySelectorAll("[data-bookmark-slug]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleBookmark(btn.dataset.bookmarkSlug);
    });
  });

  root.querySelectorAll("[data-gal-idx]").forEach((el) => {
    const open = () => openGalleryLightbox(Number(el.dataset.galIdx));
    el.addEventListener("click", open);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

function syncLightboxBookmark(slug) {
  const btn = document.getElementById("glb-bookmark");
  if (!btn) return;
  const saved = GalleryState.savedSlugs.has(slug);
  btn.textContent = saved ? "★ Saved" : "☆ Save";
  btn.classList.toggle("active", saved);
}

function openGalleryLightbox(idx) {
  const items = GalleryState.filteredItems;
  if (!items.length) return;
  const n = items.length;
  GalleryState.lightboxIndex = ((idx % n) + n) % n;
  const item = items[GalleryState.lightboxIndex];
  const cat = getCategoryMeta(item.category);
  const scale = getScaleMeta(item.category);
  const code = getPlateCode(item);

  const dlg = document.getElementById("gallery-lightbox");
  document.getElementById("glb-cat").textContent = `${code} · CH. ${scale.roman} (${scale.scale}) · ${cat.title} · ${GalleryState.lightboxIndex + 1} / ${n}`;
  document.getElementById("glb-title").textContent = item.title;
  document.getElementById("glb-img").src = item.hd_url;
  document.getElementById("glb-img").alt = item.title;
  document.getElementById("glb-desc").textContent = item.detailed_description;
  document.getElementById("glb-bci").textContent = item.bci_link;
  document.getElementById("glb-meta").textContent = `${code} · Full-HD ${item.hd_resolution} · ${item.hd_size_kb} KB`;

  const inquiryEl = document.getElementById("glb-inquiry");
  if (inquiryEl) inquiryEl.textContent = scale.inquiryPrompt;

  const jumpBtn = document.getElementById("glb-jump-proj");
  if (jumpBtn) {
    jumpBtn.textContent = `Open ${scale.projectLabel} →`;
    jumpBtn.onclick = () => {
      dlg.close();
      switchTab(scale.projectTab);
    };
  }

  const citeBtn = document.getElementById("glb-copy-cite");
  if (citeBtn) {
    citeBtn.textContent = "⎘ Copy BibTeX";
    citeBtn.onclick = async () => {
      const bib = `@misc{brain_bioscan_${item.slug.replace(/[^a-z0-9]/gi, "_")},\n  title = {${item.title}},\n  howpublished = {Brain / Bio-Scan Portal — Curatorial Neuroscience Monograph},\n  note = {Plate ${code}, Chapter ${scale.roman} (${scale.shortLabel})},\n  year = {2026}\n}`;
      try {
        await navigator.clipboard.writeText(bib);
        citeBtn.textContent = "✓ BibTeX Copied";
        setTimeout(() => {
          citeBtn.textContent = "⎘ Copy BibTeX";
        }, 1800);
      } catch {
        citeBtn.textContent = "✓ Ready";
      }
    };
  }

  const bmBtn = document.getElementById("glb-bookmark");
  if (bmBtn) {
    syncLightboxBookmark(item.slug);
    bmBtn.onclick = () => toggleBookmark(item.slug);
  }

  const dl = document.getElementById("glb-download");
  dl.href = item.hd_url;
  dl.download = item.download_filename;

  if (!dlg.open) dlg.showModal();
}

function syncViewModeButtons() {
  document.querySelectorAll("#gal-view-modes .pill-opt").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.galView === GalleryState.viewMode);
  });
}

async function initGallery() {
  const root = document.getElementById("gallery-sections-root");
  if (!root) return;

  loadReadingList();
  updateSavedCounter();

  try {
    const res = await fetch("/assets/gallery/gallery_manifest.json", { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    GalleryState.manifest = await res.json();

    renderScaleLadder();
    renderGalleryBody();
  } catch (err) {
    root.innerHTML = `<div class="card"><p style="margin:0;color:var(--text-muted);">Loading Full-HD Curatorial Monograph archive… click Refresh.</p></div>`;
    console.warn("Gallery manifest not ready yet:", err);
  }

  // View mode switcher
  document.querySelectorAll("#gal-view-modes .pill-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      GalleryState.viewMode = btn.dataset.galView;
      syncViewModeButtons();
      renderGalleryBody();
    });
  });

  // Reading list toggle & exports (.bib / .md)
  document.getElementById("gal-saved-toggle")?.addEventListener("click", () => {
    GalleryState.savedOnly = !GalleryState.savedOnly;
    if (GalleryState.viewMode === "tours") {
      GalleryState.viewMode = "monograph";
      syncViewModeButtons();
    }
    updateSavedCounter();
    renderGalleryBody();
  });

  function _downloadGalleryExport(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 300);
  }

  document.getElementById("gal-export-bib")?.addEventListener("click", () => {
    if (!GalleryState.manifest) return;
    const items = GalleryState.savedSlugs.size
      ? GalleryState.manifest.items.filter((it) => GalleryState.savedSlugs.has(it.slug))
      : GalleryState.filteredItems;
    const bib = items
      .map((item) => {
        const code = getPlateCode(item);
        const scale = getScaleMeta(item.category);
        return `@misc{brain_bioscan_${item.slug.replace(/[^a-z0-9]/gi, "_")},\n  title = {${item.title}},\n  howpublished = {Brain / Bio-Scan Portal — Curatorial Neuroscience Monograph},\n  note = {Plate ${code}, Chapter ${scale.roman} (${scale.shortLabel})},\n  year = {2026}\n}`;
      })
      .join("\n\n");
    _downloadGalleryExport("neuroscience_exhibits.bib", bib + "\n", "text/plain;charset=utf-8");
  });

  document.getElementById("gal-export-md")?.addEventListener("click", () => {
    if (!GalleryState.manifest) return;
    const items = GalleryState.savedSlugs.size
      ? GalleryState.manifest.items.filter((it) => GalleryState.savedSlugs.has(it.slug))
      : GalleryState.filteredItems;
    const lines = [
      "# Curatorial Neuroscience Reading List",
      "",
      ...items.map((item) => {
        const code = getPlateCode(item);
        const scale = getScaleMeta(item.category);
        return `## ${code} — ${item.title} *(Chapter ${scale.roman}: ${scale.shortLabel})*\n${item.detailed_description}\n\n- **BCI Connection:** ${item.bci_link}\n`;
      }),
    ];
    _downloadGalleryExport("neuroscience_reading_list.md", lines.join("\n"), "text/markdown;charset=utf-8");
  });

  // Search input
  const searchEl = document.getElementById("gallery-search");
  if (searchEl) {
    searchEl.addEventListener("input", () => {
      GalleryState.searchQuery = searchEl.value;
      if (GalleryState.viewMode === "tours" && GalleryState.searchQuery.trim()) {
        GalleryState.viewMode = "monograph";
        syncViewModeButtons();
      }
      renderGalleryBody();
    });
  }

  // Gallery Lightbox controls & keyboard nav
  const dlg = document.getElementById("gallery-lightbox");
  if (dlg) {
    document.getElementById("glb-close")?.addEventListener("click", () => dlg.close());
    document.getElementById("glb-prev")?.addEventListener("click", () => openGalleryLightbox(GalleryState.lightboxIndex - 1));
    document.getElementById("glb-next")?.addEventListener("click", () => openGalleryLightbox(GalleryState.lightboxIndex + 1));
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
    document.addEventListener("keydown", (e) => {
      if (!dlg.open) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        openGalleryLightbox(GalleryState.lightboxIndex - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        openGalleryLightbox(GalleryState.lightboxIndex + 1);
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", initGallery);
