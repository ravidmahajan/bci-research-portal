/**
 * Computational Neuroscience, Embodied Robotics & Live Signal/Spiking Workbench
 * Plus Global Command Palette (Ctrl+K / Cmd+K) across all 6 Portal Sections.
 */
"use strict";

(function () {
  // =========================================================================
  // 1. Live Interactive Signal Processing & Comp-Neuro Simulators (Canvas)
  // =========================================================================
  const SIGNAL_STATES = {
    alpha: {
      label: "Eyes-Closed Alpha (10 Hz)",
      desc: "Occipital O1/O2 synchronous 10 Hz Alpha rhythm (+ baseline 1/f cortical noise).",
      f1: 10, a1: 28, f2: 20, a2: 6, erp: false, ictal: false,
      erdC3: 1.0, erpAmp: 0
    },
    mi: {
      label: "Right-Hand Motor Imagery (C3 ERD)",
      desc: "Contralateral C3 Mu (10 Hz) & Beta (20 Hz) amplitudes drop ~55% (ERD) vs. ipsilateral C4 idling.",
      f1: 10.5, a1: 26, f2: 21, a2: 11, erp: false, ictal: false,
      erdC3: 0.42, erpAmp: 0
    },
    workload: {
      label: "Cognitive Workload (Fz Theta ↑ / Pz Alpha ↓)",
      desc: "Working-memory effort elevates 6 Hz Frontal-Midline Theta while suppressing 10 Hz Alpha.",
      f1: 6, a1: 25, f2: 18, a2: 13, erp: false, ictal: false,
      erdC3: 0.9, erpAmp: 0
    },
    p300: {
      label: "P300 Oddball Evoked ERP",
      desc: "Time-locked +300 ms positive centro-parietal deflection layered on low-amplitude background EEG.",
      f1: 9.5, a1: 9, f2: 16, a2: 5, erp: true, ictal: false,
      erdC3: 1.0, erpAmp: 34
    },
    delta: {
      label: "NREM Deep Sleep (Delta 1.8 Hz)",
      desc: "High-amplitude slow thalamocortical 1.8 Hz Delta oscillation characteristic of slow-wave sleep.",
      f1: 1.8, a1: 42, f2: 4.5, a2: 10, erp: false, ictal: false,
      erdC3: 1.0, erpAmp: 0
    },
    ictal: {
      label: "Focal Ictal Spike-and-Wave (3.5 Hz)",
      desc: "Pathological paroxysmal 3.5 Hz spike-and-slow-wave discharge modeled over temporal leads.",
      f1: 3.5, a1: 34, f2: 14, a2: 14, erp: false, ictal: true,
      erdC3: 1.0, erpAmp: 0
    }
  };

  const SimState = {
    sigMode: "mi",
    artBlink: true,
    artEmg: false,
    artHum: true,
    dspClean: false,
    // LIF Neuron params
    lifCurrent: 2.2, // nA
    lifTau: 16,      // ms
    lifRef: 3,       // ms
    lifNoise: 0.35,  // noise amplitude
    // Latency budgeter (ms)
    latDaq: 16,
    latFilter: 6,
    latDecode: 14,
    latSmooth: 8,
    latActuator: 18,
    rafId: null,
    t: 0
  };

  const COMP_DECODERS = [
    {
      family: "Spatial Filtering + Linear",
      method: "Common Spatial Patterns (CSP) + Shrinkage LDA",
      math: "Maximize variance ratio wᵀΣ₁w / wᵀΣ₂w across Motor Imagery classes via generalized eigendecomposition.",
      dataNeed: "Low (40–100 trials / subject)",
      strengths: "Sub-millisecond CPU inference, interpretable topographic weights, strong MI baseline in MOABB.",
      limits: "Sensitive to non-stationary electrode impedance drift across sessions."
    },
    {
      family: "Geometric / Manifold",
      method: "Riemannian Covariance (MDM / Tangent Space)",
      math: "Project channel covariance SPD matrices Σ ∈ P(n) onto Affine-Invariant Riemannian Tangent Space.",
      dataNeed: "Low–Medium",
      strengths: "Invariant to affine mixing, zero hyperparameter tuning, consistently top-ranked on MI & P300 benchmarks.",
      limits: "Covariance matrix grows O(C²) with ultra-high-density channel counts."
    },
    {
      family: "Compact Neural Net",
      method: "EEGNet / DeepConvNet / Conformer",
      math: "Temporal convolution (bandpass learnable kernels) + Depthwise spatial convolution + Separable temporal pooling.",
      dataNeed: "Medium (cross-subject fine-tuning)",
      strengths: "<5,000 parameters resist overfitting; quantized INT8 deploys <5 ms on edge MCUs/ONNX.",
      limits: "Requires rigorous LOSO cross-subject + ocular-shortcut auditing."
    },
    {
      family: "State-Space / Intracortical",
      method: "ReFIT Kalman Filter / RNN–HMM–LLM",
      math: "xₜ = A xₜ₋₁ + wₜ; yₜ = C xₜ + qₜ pairing neural firing rates with kinematic state or phoneme CTC.",
      dataNeed: "Daily ~5–15 min calibration",
      strengths: "Powers 10 ms continuous voice synthesis & smooth 3D robotic arm trajectories.",
      limits: "Requires intracortical microarrays or high-density ECoG grids."
    },
    {
      family: "NeuroAI Foundation Models",
      method: "LaBraM / EEGPT / CBraMod / ST-EEGFormer (2024–2026)",
      math: "Masked neural-patch vector quantization + criss-cross spatial/temporal attention over >10,000+ EEG hours.",
      dataNeed: "Pretrained across cohorts; fast LoRA/linear-probe adaptation",
      strengths: "Zero-shot transfer across heterogeneous 10–20 caps & downstream seizure/sleep/MI benchmarks.",
      limits: "Must verify zero test-patient leakage and benchmark cleanly against simple CSP/Riemannian baselines."
    }
  ];

  const ROBOTICS_SYSTEMS = [
    {
      domain: "Bionic Dexterous Hands",
      platform: "Johns Hopkins Haptic Hand / OYMotion OHand / Coapt L6700",
      loop: "sEMG Pattern Recognition + Slip Reflex + Tactile Feedback",
      metric: "Reduced visual load & fewer dropped fragile objects under occlusion",
      ref: "Thomas et al. (2021–2023); CMS HCPCS L6700 (Apr 2025)"
    },
    {
      domain: "Surgical Neuromuscular Robotics",
      platform: "MIT Media Lab Dual-AMI Bionic Leg & Knee",
      loop: "Agonist–Antagonist Muscle Spindle Proprioception ↔ Robotic Joint",
      metric: "+41% faster biomimetic walking velocity & obstacle terrain adaptation",
      ref: "Song & Herr et al., Nature Medicine (2024)"
    },
    {
      domain: "Rehabilitation Gait & Stroke Orthoses",
      platform: "UD Variable Stiffness Treadmill 2 (VST 2) / Kandu IpsiHand",
      loop: "Human–AI Cooperative Assistance / Contralesional EEG → Hand Exoskeleton",
      metric: "FDA De Novo at-home upper-limb recovery (BCI-REHAB 2026 RCT)",
      ref: "NSF HAIC UD; Stroke: Vasc. Interv. Neurol. (2026)"
    },
    {
      domain: "Wireless Brain–Spine Locomotion",
      platform: "EPFL/ONWARD WIMAGINE + Epidural Lumbar Paddle (ARC-BCI)",
      loop: "Cortical M1 Intention → ~300 ms Decoder → Epidural Spinal Pulses",
      metric: "Natural standing, walking & stair climbing after chronic SCI paralysis",
      ref: "Lorach, Courtine & Bloch et al., Nature (2023)"
    },
    {
      domain: "Social Human–Robot Interaction (HRI)",
      platform: "Multimodal Prefrontal fNIRS + Endocrine/Trust Benchmark",
      loop: "Robot Expressiveness ↔ dlPFC–mPFC Norm Appraisal & Compliance",
      metric: "Expressive robot errors cut human decision influence >50% & spike oxytocin",
      ref: "Topoglu, Krueger, de Visser & Ayaz, Science Robotics (2026)"
    }
  ];

  function cEsc(v) {
    return String(v ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function isLightTheme() {
    return document.documentElement.getAttribute("data-theme") === "light";
  }

  // Deterministic pseudo-noise helper for smooth animated waves
  function hashNoise(x) {
    const s = Math.sin(x * 12.9898 + 78.233) * 43758.5453;
    return (s - Math.floor(s)) * 2 - 1;
  }

  function sampleEeg(tSec, cfg, cleanMode, channelScale = 1.0) {
    const twoPi = Math.PI * 2;
    let val =
      cfg.a1 * channelScale * Math.sin(twoPi * cfg.f1 * tSec) +
      cfg.a2 * channelScale * Math.sin(twoPi * cfg.f2 * tSec + 0.7) +
      3.5 * hashNoise(Math.floor(tSec * 250) + channelScale * 31);

    if (cfg.erp) {
      // Periodic +300 ms Gaussian P300 peak every 1.4 s
      const phase = tSec % 1.4;
      const dist = (phase - 0.55) / 0.065;
      val += cfg.erpAmp * Math.exp(-0.5 * dist * dist);
    }

    if (cfg.ictal) {
      // Sharp harmonic spike component over 3.5 Hz slow wave
      const mod = (tSec * 3.5) % 1;
      if (mod < 0.14) {
        val += 36 * Math.sin((mod / 0.14) * Math.PI);
      }
    }

    // Artifacts
    if (SimState.artBlink) {
      const bp = (tSec + 0.4) % 2.1;
      const blink = 62 * Math.exp(-0.5 * Math.pow((bp - 0.5) / 0.075, 2));
      val += cleanMode ? blink * 0.08 : blink; // ICA/bandpass greatly suppresses blink artifact
    }
    if (SimState.artEmg) {
      const emg =
        13 * Math.sin(twoPi * 44 * tSec) +
        10 * Math.sin(twoPi * 57 * tSec + 1.2) +
        7 * hashNoise(Math.floor(tSec * 400) + 9);
      val += cleanMode ? emg * 0.14 : emg; // 40 Hz lowpass attenuates EMG above 40 Hz
    }
    if (SimState.artHum) {
      const hum = 16 * Math.sin(twoPi * 60 * tSec);
      val += cleanMode ? hum * 0.03 : hum; // 60 Hz notch strips mains hum
    }

    return val;
  }

  function computeDftSpectrum(samples, fs = 250, maxFreq = 68) {
    const N = samples.length;
    const bins = [];
    for (let f = 1; f <= maxFreq; f += 1) {
      let re = 0;
      let im = 0;
      for (let n = 0; n < N; n += 1) {
        const win = 0.5 * (1 - Math.cos((2 * Math.PI * n) / (N - 1))); // Hann window
        const ang = (2 * Math.PI * f * n) / fs;
        re += samples[n] * win * Math.cos(ang);
        im -= samples[n] * win * Math.sin(ang);
      }
      const mag = (2 * Math.sqrt(re * re + im * im)) / N;
      bins.push({ f, mag });
    }
    return bins;
  }

  function drawSignalAndSpectrum(canvas) {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.floor(rect.width * dpr);
    const h = Math.floor(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    const ctx = canvas.getContext("2d");
    const light = isLightTheme();
    const bg = light ? "#fcfaf5" : "#07090e";
    const gridCol = light ? "rgba(18,22,30,0.08)" : "rgba(255,255,255,0.07)";
    const textCol = light ? "#464d5c" : "#94a3b8";
    const gold = light ? "#9a6818" : "#e2b66d";
    const cyan = light ? "#0369a1" : "#38bdf8";
    const teal = light ? "#0f766e" : "#2dd4bf";

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const pad = 16 * dpr;
    const splitX = Math.floor(w * 0.61);

    // Subtle grid
    ctx.strokeStyle = gridCol;
    ctx.lineWidth = 1;
    for (let gx = pad; gx < splitX - pad; gx += 48 * dpr) {
      ctx.beginPath(); ctx.moveTo(gx, pad); ctx.lineTo(gx, h - pad); ctx.stroke();
    }
    for (let gy = pad; gy <= h - pad; gy += 36 * dpr) {
      ctx.beginPath(); ctx.moveTo(pad, gy); ctx.lineTo(w - pad, gy); ctx.stroke();
    }

    const cfg = SIGNAL_STATES[SimState.sigMode] || SIGNAL_STATES.mi;
    const fs = 250;
    const windowSec = 2.0;
    const N = Math.floor(fs * windowSec);
    const rawBuf = new Array(N);
    const cleanBuf = new Array(N);
    const baseT = SimState.t;

    for (let i = 0; i < N; i += 1) {
      const ti = baseT - windowSec + i / fs;
      rawBuf[i] = sampleEeg(ti, cfg, false, cfg.erdC3);
      cleanBuf[i] = sampleEeg(ti, cfg, true, cfg.erdC3);
    }

    const activeBuf = SimState.dspClean ? cleanBuf : rawBuf;

    // Left Panel: Dual Time Series (C3/Target vs Reference)
    const timeW = splitX - pad * 2;
    const yMidTop = h * 0.34;
    const yMidBot = h * 0.72;
    const ampScale = (h * 0.14) / 70;

    ctx.font = `700 ${Math.round(10 * dpr)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = gold;
    ctx.fillText(
      `PRIMARY CHANNEL (${SimState.dspClean ? "FILTERED: 1–40 Hz + 60 Hz NOTCH" : "RAW SENSOR µV"})`,
      pad,
      pad + 6 * dpr
    );

    ctx.strokeStyle = gold;
    ctx.lineWidth = 1.8 * dpr;
    ctx.beginPath();
    for (let i = 0; i < N; i += 1) {
      const x = pad + (i / (N - 1)) * timeW;
      const y = yMidTop - Math.max(-75, Math.min(75, activeBuf[i])) * ampScale;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Bottom comparison channel (C4 contralateral baseline or raw vs clean)
    ctx.fillStyle = cyan;
    ctx.fillText(
      SimState.sigMode === "mi" ? "CONTRALATERAL C4 IDLING REFERENCE (NO ERD)" : "CLEAN NEURAL BASELINE REFERENCE (µV)",
      pad,
      h * 0.54
    );

    ctx.strokeStyle = cyan;
    ctx.lineWidth = 1.5 * dpr;
    ctx.beginPath();
    for (let i = 0; i < N; i += 1) {
      const ti = baseT - windowSec + i / fs;
      const refVal = sampleEeg(ti, cfg, true, 1.0);
      const x = pad + (i / (N - 1)) * timeW;
      const y = yMidBot - Math.max(-75, Math.min(75, refVal)) * ampScale;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Divider
    ctx.strokeStyle = gridCol;
    ctx.beginPath();
    ctx.moveTo(splitX, pad);
    ctx.lineTo(splitX, h - pad);
    ctx.stroke();

    // Right Panel: Live Welch-Style DFT Spectrum (1–68 Hz)
    const specLeft = splitX + 18 * dpr;
    const specRight = w - pad;
    const specW = Math.max(40, specRight - specLeft);
    const specTop = pad + 24 * dpr;
    const specBot = h - 24 * dpr;
    const specH = Math.max(30, specBot - specTop);

    ctx.fillStyle = teal;
    ctx.fillText("LIVE FFT SPECTRUM (1–68 Hz)", specLeft, pad + 6 * dpr);

    const bins = computeDftSpectrum(activeBuf.slice(-256), fs, 68);
    const maxMag = Math.max(38, ...bins.map((b) => b.mag));

    // Mu/Beta shaded highlight box
    const x8 = specLeft + ((8 - 1) / 67) * specW;
    const x30 = specLeft + ((30 - 1) / 67) * specW;
    ctx.fillStyle = light ? "rgba(154,104,24,0.09)" : "rgba(226,182,109,0.08)";
    ctx.fillRect(x8, specTop, x30 - x8, specH);

    // Plot bars / curve
    ctx.fillStyle = teal;
    const barW = Math.max(1.5 * dpr, (specW / bins.length) * 0.72);
    bins.forEach((b, idx) => {
      const bx = specLeft + (idx / (bins.length - 1)) * specW;
      const bh = Math.min(specH, (b.mag / maxMag) * specH);
      ctx.fillStyle = b.f >= 58 && b.f <= 62 ? "#f87171" : b.f >= 8 && b.f <= 13 ? gold : teal;
      ctx.fillRect(bx - barW / 2, specBot - bh, barW, bh);
    });

    // Frequency axis ticks
    ctx.fillStyle = textCol;
    ctx.font = `600 ${Math.round(9 * dpr)}px "JetBrains Mono", monospace`;
    [2, 10, 20, 30, 45, 60].forEach((fTick) => {
      const tx = specLeft + ((fTick - 1) / 67) * specW;
      ctx.fillText(`${fTick}Hz`, tx - 10 * dpr, h - 6 * dpr);
    });
  }

  function simulateLIF() {
    const dt = 0.5; // ms
    const totalMs = 300;
    const steps = Math.floor(totalMs / dt);
    const vRest = -70;
    const vTh = -55;
    const vSpike = 35;
    const vReset = -80;
    const rMem = 10; // MOhm

    const trace = new Array(steps);
    let v = vRest;
    let refStepsLeft = 0;
    let spikeTimes = [];

    for (let i = 0; i < steps; i += 1) {
      const tMs = i * dt;
      if (refStepsLeft > 0) {
        if (refStepsLeft === Math.ceil(SimState.lifRef / dt)) {
          v = vSpike;
        } else {
          v = vReset;
        }
        refStepsLeft -= 1;
      } else {
        const noise = SimState.lifNoise * 6 * hashNoise(i * 1.7 + Math.floor(SimState.lifCurrent * 100));
        const dv = (-(v - vRest) + rMem * SimState.lifCurrent + noise) * (dt / SimState.lifTau);
        v += dv;
        if (v >= vTh) {
          v = vSpike;
          spikeTimes.push(tMs);
          refStepsLeft = Math.max(1, Math.ceil(SimState.lifRef / dt));
        }
      }
      trace[i] = v;
    }

    const rateHz = (spikeTimes.length / totalMs) * 1000;
    let meanIsi = null;
    if (spikeTimes.length >= 2) {
      let sum = 0;
      for (let i = 1; i < spikeTimes.length; i += 1) sum += spikeTimes[i] - spikeTimes[i - 1];
      meanIsi = sum / (spikeTimes.length - 1);
    }

    return { trace, dt, totalMs, rateHz, spikeCount: spikeTimes.length, meanIsi };
  }

  function drawLifCanvas(canvas) {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.floor(rect.width * dpr);
    const h = Math.floor(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    const sim = simulateLIF();
    const ctx = canvas.getContext("2d");
    const light = isLightTheme();
    const bg = light ? "#fcfaf5" : "#07090e";
    const gridCol = light ? "rgba(18,22,30,0.08)" : "rgba(255,255,255,0.07)";
    const textCol = light ? "#464d5c" : "#94a3b8";
    const gold = light ? "#9a6818" : "#e2b66d";
    const red = "#f87171";

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const padL = 44 * dpr;
    const padR = 16 * dpr;
    const padT = 18 * dpr;
    const padB = 22 * dpr;
    const plotW = Math.max(40, w - padL - padR);
    const plotH = Math.max(40, h - padT - padB);

    const mapY = (mv) => padT + ((42 - mv) / (42 - -88)) * plotH;

    // Horizontal voltage guides (-70 rest, -55 threshold, +35 peak)
    [-80, -70, -55, 0, 35].forEach((mv) => {
      const y = mapY(mv);
      ctx.strokeStyle = mv === -55 ? red : gridCol;
      ctx.setLineDash(mv === -55 ? [5 * dpr, 4 * dpr] : []);
      ctx.lineWidth = 1 * dpr;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = mv === -55 ? red : textCol;
      ctx.font = `600 ${Math.round(9 * dpr)}px "JetBrains Mono", monospace`;
      ctx.fillText(`${mv}mV`, 4 * dpr, y + 3 * dpr);
    });

    // Draw membrane voltage trace
    ctx.strokeStyle = gold;
    ctx.lineWidth = 2 * dpr;
    ctx.beginPath();
    sim.trace.forEach((mv, idx) => {
      const x = padL + (idx / (sim.trace.length - 1)) * plotW;
      const y = mapY(mv);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Time ticks
    ctx.fillStyle = textCol;
    [0, 100, 200, 300].forEach((ms) => {
      const x = padL + (ms / 300) * plotW;
      ctx.fillText(`${ms}ms`, x - 12 * dpr, h - 6 * dpr);
    });

    const rateEl = document.getElementById("lif-rate-val");
    const spikesEl = document.getElementById("lif-spikes-val");
    const isiEl = document.getElementById("lif-isi-val");
    if (rateEl) rateEl.textContent = `${sim.rateHz.toFixed(1)} Hz`;
    if (spikesEl) spikesEl.textContent = `${sim.spikeCount} spikes`;
    if (isiEl) isiEl.textContent = sim.meanIsi ? `${sim.meanIsi.toFixed(1)} ms` : "Subthreshold";
  }

  function startAnimationLoop() {
    if (SimState.rafId) return;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const canvas = document.getElementById("comp-eeg-canvas");
      if (canvas && canvas.offsetParent !== null) {
        SimState.t += dt;
        drawSignalAndSpectrum(canvas);
      }
      SimState.rafId = requestAnimationFrame(tick);
    };
    SimState.rafId = requestAnimationFrame(tick);
  }

  function renderCompNeuroSection(container) {
    if (!container) return;
    const totalLatency =
      SimState.latDaq + SimState.latFilter + SimState.latDecode + SimState.latSmooth + SimState.latActuator;
    const latBadge =
      totalLatency <= 50
        ? "IDEAL REFLEX LOOP (≤50 ms)"
        : totalLatency <= 150
        ? "REAL-TIME AGENCY WINDOW (50–150 ms)"
        : "NOTICEABLE CONTROL LAG (>150 ms)";
    const latCls = totalLatency <= 50 ? "dis-mat-approved" : totalLatency <= 150 ? "dis-mat-pivotal" : "dis-mat-research";
    const curSig = SIGNAL_STATES[SimState.sigMode] || SIGNAL_STATES.mi;

    container.innerHTML = `
      <div class="kb-ch-head">
        <span class="kb-kicker">CHAPTER 11 · COMPUTATIONAL NEUROSCIENCE, EMBODIED ROBOTICS &amp; LIVE WORKBENCH</span>
        <h3>Neural Signal Physics, Spiking Neurons, Decoding Hierarchy &amp; Closed-Loop Robotics</h3>
        <p>Interactive physics &amp; engineering laboratories bridging raw microvolt oscillations and biophysical action potentials to Riemannian/Foundation-model decoders and sub-50 ms embodied robotic actuation.</p>
      </div>

      <!-- LAB 1: LIVE NEURAL SIGNAL & FFT WORKBENCH -->
      <article class="kb-card">
        <div class="kb-card-top">
          <div>
            <span class="kb-badge-mini">INTERACTIVE LAB 01 · REAL-TIME SIGNAL &amp; SPECTRAL PHYSICS</span>
            <h4>Live Multi-State EEG &amp; Welch FFT Spectrum Simulator</h4>
            <p class="kb-sub">${cEsc(curSig.desc)}</p>
          </div>
        </div>

        <div class="kb-filter-pills" style="margin-bottom:0.75rem;">
          ${Object.entries(SIGNAL_STATES).map(([k, v]) => `
            <button type="button" class="kb-pill ${SimState.sigMode === k ? "active" : ""}" data-sig-mode="${k}">${cEsc(v.label)}</button>
          `).join("")}
        </div>

        <div class="comp-toggle-bar">
          <label class="comp-chk"><input type="checkbox" id="chk-art-blink" ${SimState.artBlink ? "checked" : ""} /> Inject Eye-Blink EOG</label>
          <label class="comp-chk"><input type="checkbox" id="chk-art-emg" ${SimState.artEmg ? "checked" : ""} /> Inject Jaw EMG (40–60 Hz)</label>
          <label class="comp-chk"><input type="checkbox" id="chk-art-hum" ${SimState.artHum ? "checked" : ""} /> Inject 60 Hz Mains Hum</label>
          <button type="button" id="btn-dsp-clean" class="btn ${SimState.dspClean ? "btn-primary" : ""}">
            ${SimState.dspClean ? "✓ DSP Filter ON (1–40 Hz + 60 Hz Notch)" : "Apply Notch + Bandpass + ICA Clean"}
          </button>
        </div>

        <div class="comp-canvas-wrap">
          <canvas id="comp-eeg-canvas" class="comp-canvas" aria-label="Live neural oscillation and FFT spectrum simulation"></canvas>
        </div>
      </article>

      <!-- LAB 2 + LAB 3: BIOPHYSICAL LIF NEURON + BCI ROBOTICS LATENCY BUDGETER -->
      <div class="kb-two-col">
        <article class="kb-card">
          <span class="kb-badge-mini">INTERACTIVE LAB 02 · COMPUTATIONAL NEUROSCIENCE</span>
          <h4>Leaky Integrate-and-Fire (LIF) Spiking Neuron</h4>
          <p class="kb-sub">Equation: <code>τₘ dV/dt = -(V - V_rest) + Rₘ·I_syn</code> (V_th = −55 mV → +35 mV spike).</p>

          <div class="comp-sliders">
            <label><span>Synaptic Current I<sub>syn</sub></span><b id="lbl-lif-i">${SimState.lifCurrent.toFixed(1)} nA</b>
              <input id="rng-lif-i" type="range" min="0.5" max="4.5" step="0.1" value="${SimState.lifCurrent}" />
            </label>
            <label><span>Membrane τ<sub>m</sub></span><b id="lbl-lif-tau">${SimState.lifTau} ms</b>
              <input id="rng-lif-tau" type="range" min="5" max="35" step="1" value="${SimState.lifTau}" />
            </label>
            <label><span>Refractory t<sub>ref</sub></span><b id="lbl-lif-ref">${SimState.lifRef} ms</b>
              <input id="rng-lif-ref" type="range" min="1" max="10" step="0.5" value="${SimState.lifRef}" />
            </label>
          </div>

          <div class="comp-canvas-wrap" style="margin-top:0.65rem;">
            <canvas id="comp-lif-canvas" class="comp-canvas comp-canvas-sm" aria-label="Leaky Integrate-and-Fire membrane potential trace"></canvas>
          </div>

          <div class="kb-kpi-row" style="margin-top:0.7rem;">
            <div class="kb-kpi"><span class="kb-kpi-v" id="lif-rate-val">—</span><span class="kb-kpi-l">Firing Rate</span></div>
            <div class="kb-kpi"><span class="kb-kpi-v" id="lif-spikes-val">—</span><span class="kb-kpi-l">300 ms Window</span></div>
            <div class="kb-kpi"><span class="kb-kpi-v" id="lif-isi-val">—</span><span class="kb-kpi-l">Mean Inter-Spike Interval</span></div>
          </div>
        </article>

        <article class="kb-card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;flex-wrap:wrap;">
            <div>
              <span class="kb-badge-mini">INTERACTIVE LAB 03 · EMBODIED ROBOTICS BUDGET</span>
              <h4>Closed-Loop BCI–Robotics Latency Simulator</h4>
            </div>
            <span class="dis-mat-tag ${latCls}" id="lat-status-badge">${latBadge}</span>
          </div>
          <p class="kb-sub">Tune hardware buffering, AI inference, and actuator response vs. human sensorimotor loop thresholds.</p>

          <div class="comp-sliders">
            <label><span>1. DAQ Buffer Window</span><b id="lbl-lat-daq">${SimState.latDaq} ms</b>
              <input id="rng-lat-daq" type="range" min="2" max="100" step="2" value="${SimState.latDaq}" />
            </label>
            <label><span>2. Artifact + Spatial Filter</span><b id="lbl-lat-flt">${SimState.latFilter} ms</b>
              <input id="rng-lat-flt" type="range" min="1" max="40" step="1" value="${SimState.latFilter}" />
            </label>
            <label><span>3. Decoder Inference (ONNX/Kalman)</span><b id="lbl-lat-dec">${SimState.latDecode} ms</b>
              <input id="rng-lat-dec" type="range" min="1" max="80" step="1" value="${SimState.latDecode}" />
            </label>
            <label><span>4. Trajectory Smoother / Planner</span><b id="lbl-lat-smt">${SimState.latSmooth} ms</b>
              <input id="rng-lat-smt" type="range" min="0" max="40" step="1" value="${SimState.latSmooth}" />
            </label>
            <label><span>5. Robotic Hand / FES / Voice Synth</span><b id="lbl-lat-act">${SimState.latActuator} ms</b>
              <input id="rng-lat-act" type="range" min="5" max="120" step="1" value="${SimState.latActuator}" />
            </label>
          </div>

          <div class="comp-lat-bar-wrap">
            <div class="comp-lat-total">End-to-End Loop: <strong id="lat-total-val">${totalLatency} ms</strong></div>
            <div class="comp-lat-meter">
              <div id="lat-meter-fill" class="comp-lat-fill" style="width:${Math.min(100, (totalLatency / 250) * 100)}%;"></div>
            </div>
            <div class="comp-lat-scale"><span>0 ms</span><span>50 ms Reflex Target</span><span>150 ms Agency Ceiling</span><span>250+ ms</span></div>
          </div>
        </article>
      </div>

      <!-- COMPUTATIONAL NEUROSCIENCE DECODING HIERARCHY -->
      <article class="kb-card">
        <span class="kb-badge-mini">COMPUTATIONAL NEUROSCIENCE · ALGORITHMIC HIERARCHY</span>
        <h4>Five Families of Neural Decoders: Mathematics, Data Regimes &amp; Failure Modes</h4>
        <div class="kb-table-wrap">
          <table class="kb-table">
            <thead>
              <tr><th>Paradigm</th><th>Canonical Algorithms</th><th>Core Mathematical Formulation</th><th>Data Regime</th><th>Strengths &amp; Real-World Limits</th></tr>
            </thead>
            <tbody>
              ${COMP_DECODERS.map((d) => `
                <tr>
                  <td><span class="kb-gloss-cat">${cEsc(d.family)}</span></td>
                  <td><strong>${cEsc(d.method)}</strong></td>
                  <td><code>${cEsc(d.math)}</code></td>
                  <td>${cEsc(d.dataNeed)}</td>
                  <td><strong>+</strong> ${cEsc(d.strengths)}<br><strong>!</strong> ${cEsc(d.limits)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </article>

      <!-- EMBODIED NEURO-ROBOTICS & HRI BENCHMARKS -->
      <article class="kb-card">
        <span class="kb-badge-mini">EMBODIED ROBOTICS &amp; HUMAN–MACHINE CO-ADAPTATION</span>
        <h4>Closed-Loop Prosthetics, Rehab Exoskeletons, Spinal Bridges &amp; HRI Trust</h4>
        <div class="kb-table-wrap">
          <table class="kb-table">
            <thead>
              <tr><th>Domain</th><th>System / Platform</th><th>Closed-Loop Control Architecture</th><th>Verified Outcome</th><th>Primary Source</th></tr>
            </thead>
            <tbody>
              ${ROBOTICS_SYSTEMS.map((r) => `
                <tr>
                  <td><strong>${cEsc(r.domain)}</strong></td>
                  <td>${cEsc(r.platform)}</td>
                  <td>${cEsc(r.loop)}</td>
                  <td>${cEsc(r.metric)}</td>
                  <td>${cEsc(r.ref)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </article>
    `;

    bindCompNeuroEvents(container);
    drawSignalAndSpectrum(document.getElementById("comp-eeg-canvas"));
    drawLifCanvas(document.getElementById("comp-lif-canvas"));
    startAnimationLoop();
  }

  function bindCompNeuroEvents(container) {
    container.querySelectorAll("[data-sig-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        SimState.sigMode = btn.dataset.sigMode;
        renderCompNeuroSection(container);
      });
    });

    container.querySelector("#chk-art-blink")?.addEventListener("change", (e) => {
      SimState.artBlink = e.target.checked;
    });
    container.querySelector("#chk-art-emg")?.addEventListener("change", (e) => {
      SimState.artEmg = e.target.checked;
    });
    container.querySelector("#chk-art-hum")?.addEventListener("change", (e) => {
      SimState.artHum = e.target.checked;
    });
    container.querySelector("#btn-dsp-clean")?.addEventListener("click", () => {
      SimState.dspClean = !SimState.dspClean;
      renderCompNeuroSection(container);
    });

    const lifHook = (id, key, lblId, suffix) => {
      const el = container.querySelector(`#${id}`);
      const lbl = container.querySelector(`#${lblId}`);
      el?.addEventListener("input", () => {
        SimState[key] = Number(el.value);
        if (lbl) lbl.textContent = `${key === "lifCurrent" ? SimState[key].toFixed(1) : SimState[key]} ${suffix}`;
        drawLifCanvas(document.getElementById("comp-lif-canvas"));
      });
    };
    lifHook("rng-lif-i", "lifCurrent", "lbl-lif-i", "nA");
    lifHook("rng-lif-tau", "lifTau", "lbl-lif-tau", "ms");
    lifHook("rng-lif-ref", "lifRef", "lbl-lif-ref", "ms");

    const updateLatencyUI = () => {
      const total =
        SimState.latDaq + SimState.latFilter + SimState.latDecode + SimState.latSmooth + SimState.latActuator;
      const totEl = document.getElementById("lat-total-val");
      const fillEl = document.getElementById("lat-meter-fill");
      const badgeEl = document.getElementById("lat-status-badge");
      if (totEl) totEl.textContent = `${total} ms`;
      if (fillEl) fillEl.style.width = `${Math.min(100, (total / 250) * 100)}%`;
      if (badgeEl) {
        badgeEl.className = `dis-mat-tag ${
          total <= 50 ? "dis-mat-approved" : total <= 150 ? "dis-mat-pivotal" : "dis-mat-research"
        }`;
        badgeEl.textContent =
          total <= 50
            ? "IDEAL REFLEX LOOP (≤50 ms)"
            : total <= 150
            ? "REAL-TIME AGENCY WINDOW (50–150 ms)"
            : "NOTICEABLE CONTROL LAG (>150 ms)";
      }
    };

    const latHook = (id, key, lblId) => {
      const el = container.querySelector(`#${id}`);
      const lbl = container.querySelector(`#${lblId}`);
      el?.addEventListener("input", () => {
        SimState[key] = Number(el.value);
        if (lbl) lbl.textContent = `${SimState[key]} ms`;
        updateLatencyUI();
      });
    };
    latHook("rng-lat-daq", "latDaq", "lbl-lat-daq");
    latHook("rng-lat-flt", "latFilter", "lbl-lat-flt");
    latHook("rng-lat-dec", "latDecode", "lbl-lat-dec");
    latHook("rng-lat-smt", "latSmooth", "lbl-lat-smt");
    latHook("rng-lat-act", "latActuator", "lbl-lat-act");
  }

  window.BioScanCompNeuro = {
    renderInto: renderCompNeuroSection
  };

  // =========================================================================
  // 2. Global Command Palette (Ctrl+K / Cmd+K) across ALL Portal Sections
  // =========================================================================
  const CmdState = {
    selectedIdx: 0,
    results: []
  };

  function buildCommandIndex() {
    const items = [
      {
        kind: "Section",
        title: "Overview — Interactive Bio-Scan Console",
        sub: "3D Cortex, Sagittal T1, Axial T2, Cerebral MRA & Portal Pillars",
        action: () => window.switchTab?.("overview")
      },
      {
        kind: "Section",
        title: "Brain Explorer — Interactive 3D Cortical Atlas & EEG Montages",
        sub: "11 brain regions + 5 PhD EEG paradigm montage presets",
        action: () => window.switchTab?.("brain")
      },
      {
        kind: "Section",
        title: "Brain e-Anatomy — Clinical Radiology PACS & e-MRI",
        sub: "87 human & vet anatomy modules, clinical cases & e-MRI physics",
        action: () => window.switchTab?.("eanatomy")
      },
      {
        kind: "Section",
        title: "Disorders & Research — Diseases, Causes, Precautions & Papers",
        sub: "12 neurological conditions, mechanisms, precautions & DOI papers",
        action: () => window.switchTab?.("disorders")
      },
      {
        kind: "Section",
        title: "Exhibits — Curatorial Monograph & Guided PhD Trails",
        sub: "6 multi-scale neuroscience chapters with seminar inquiry notes",
        action: () => window.switchTab?.("gallery")
      },
      {
        kind: "Workbench",
        title: "Comp. Neuro & Robotics Live Workbench (Ch. 11)",
        sub: "Live EEG/FFT Simulator, LIF Spiking Neuron & Robotics Latency Budgeter",
        action: () => {
          window.switchTab?.("kb");
          window.openKbChapter?.("ch11");
        }
      },
      {
        kind: "Calculator",
        title: "Interactive EEG Sampling & FFT Resolution Calculator (Ch. 02)",
        sub: "Verify Nyquist frequency, epoch bin spacing & copy MNE-Python starters",
        action: () => {
          window.switchTab?.("kb");
          window.openKbChapter?.("ch2");
        }
      }
    ];

    if (window.BioScanDisorders?.catalog) {
      window.BioScanDisorders.catalog.forEach((d) => {
        items.push({
          kind: "Disorder",
          title: d.name,
          sub: `${d.maturity} · ${d.modality} · ${d.papers.length} paper(s)`,
          action: () => window.BioScanDisorders.focusDisorder(d.id)
        });
      });
    }

    if (typeof BRAIN_REGIONS !== "undefined") {
      BRAIN_REGIONS.forEach((r, idx) => {
        items.push({
          kind: "3D Cortex",
          title: r.name.replace(/\b\w/g, (c) => c.toUpperCase()),
          sub: `${r.category} · ${r.electrodes.join(", ")}`,
          action: () => {
            window.switchTab?.("brain");
            if (typeof selectRegionByIndex === "function") selectRegionByIndex(idx);
          }
        });
      });
    }

    if (typeof getAllPacsItems === "function") {
      getAllPacsItems().slice(0, 65).forEach((m) => {
        items.push({
          kind: m.kind === "case" ? "Clinical Case" : "PACS Atlas",
          title: m.title,
          sub: `${m.modality || "Anatomy"} · ${m.subtitle || ""}`,
          action: () => {
            window.switchTab?.("eanatomy");
            if (typeof openPacsViewer === "function") openPacsViewer(m.id);
          }
        });
      });
    }

    return items;
  }

  function renderCmdResults(query) {
    const listEl = document.getElementById("cmd-palette-list");
    if (!listEl) return;
    const idxItems = buildCommandIndex();
    const q = String(query || "").trim().toLowerCase();
    const filtered = (q
      ? idxItems.filter((it) => `${it.kind} ${it.title} ${it.sub}`.toLowerCase().includes(q))
      : idxItems
    ).slice(0, 14);

    CmdState.results = filtered;
    if (CmdState.selectedIdx >= filtered.length) CmdState.selectedIdx = 0;

    if (!filtered.length) {
      listEl.innerHTML = `<div class="cmd-empty">No matching modules, disorders, brain regions, or simulators found.</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map(
        (it, i) => `
      <button type="button" class="cmd-row ${i === CmdState.selectedIdx ? "is-selected" : ""}" data-cmd-idx="${i}">
        <span class="cmd-kind">${cEsc(it.kind)}</span>
        <span class="cmd-text">
          <strong>${cEsc(it.title)}</strong>
          <small>${cEsc(it.sub)}</small>
        </span>
        <span class="cmd-go">↵</span>
      </button>
    `
      )
      .join("");

    listEl.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = CmdState.results[Number(btn.dataset.cmdIdx)];
        document.getElementById("cmd-palette-dialog")?.close();
        if (picked) picked.action();
      });
    });
  }

  function openCommandPalette() {
    const dlg = document.getElementById("cmd-palette-dialog");
    const inp = document.getElementById("cmd-palette-input");
    if (!dlg || !inp) return;
    inp.value = "";
    CmdState.selectedIdx = 0;
    renderCmdResults("");
    if (!dlg.open) dlg.showModal();
    inp.focus();
  }

  function initCommandPalette() {
    const dlg = document.getElementById("cmd-palette-dialog");
    const inp = document.getElementById("cmd-palette-input");
    const trigger = document.getElementById("cmd-open-btn");
    if (!dlg || !inp) return;

    trigger?.addEventListener("click", openCommandPalette);
    document.getElementById("cmd-close-btn")?.addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });

    inp.addEventListener("input", () => {
      CmdState.selectedIdx = 0;
      renderCmdResults(inp.value);
    });

    inp.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (CmdState.results.length) {
          CmdState.selectedIdx = (CmdState.selectedIdx + 1) % CmdState.results.length;
          renderCmdResults(inp.value);
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (CmdState.results.length) {
          CmdState.selectedIdx = (CmdState.selectedIdx - 1 + CmdState.results.length) % CmdState.results.length;
          renderCmdResults(inp.value);
        }
      } else if (e.key === "Enter") {
        const picked = CmdState.results[CmdState.selectedIdx];
        if (picked) {
          e.preventDefault();
          dlg.close();
          picked.action();
        }
      }
    });

    window.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dlg.open) dlg.close();
        else openCommandPalette();
      }
    });
  }

  window.openCommandPalette = openCommandPalette;
  document.addEventListener("DOMContentLoaded", initCommandPalette);
})();
