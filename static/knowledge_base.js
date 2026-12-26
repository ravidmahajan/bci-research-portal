"use strict";

/* ==========================================================================
   BCI, HCI & NEUROSCIENCE KNOWLEDGE BASE (9 CHAPTERS · 7 REALISTIC DIAGRAMS)
   Synthesized from the Plain-English BCI/Neuroscience Guide & Dec 2026 Report
   ========================================================================== */

(function () {
  const KB_DIAGRAMS = {
    brainwaves: {
      src: "/assets/kb/kb_brainwaves_hardware.jpg",
      file: "kb_brainwaves_hardware.jpg",
      tag: "FIG 01 · BIOLOGICAL HARDWARE & EEG SPECTRUM",
      title: "The 20-Watt Biological Computer: Cortical Lobes, Action Potentials & 6 Brainwave Bands",
      caption: "Photorealistic 3D lateral cortex paired with intracellular action-potential biophysics (−70 mV → +35 mV) and mathematical 2-second EEG band oscillations (Delta through Gamma, highlighting the contralateral Mu-band ERD drop during motor imagery)."
    },
    pipeline: {
      src: "/assets/kb/kb_bci_pipeline_paradigms.jpg",
      file: "kb_bci_pipeline_paradigms.jpg",
      tag: "FIG 02 · CLOSED-LOOP PIPELINE & PARADIGMS",
      title: "Closed-Loop 5-Step BCI Signal Pipeline & Canonical Decoding Paradigms",
      caption: "End-to-end architecture from microvolt acquisition and ICA/ASR/Bag-of-Waves artifact removal through feature extraction, translation, and sensory feedback, alongside simulated physiological signatures for Motor Imagery ERD, P300 (+300 ms), SSVEP (10/15 Hz), Passive Workload, and Closed-Loop RNS."
    },
    sensing: {
      src: "/assets/kb/kb_sensing_invasiveness_loop.jpg",
      file: "kb_sensing_invasiveness_loop.jpg",
      tag: "FIG 03 · 5-LAYER SENSING DEPTH & RESOLUTION",
      title: "The 5-Layer Neural Sensing Stack: Surgical Depth vs. Spatial–Temporal Bandwidth",
      caption: "Composite of 3T sagittal brain MRI and 3D meningeal cross-section mapping Scalp Wearables, Sub-Scalp EEG, Endovascular Stentrode (venous sinus), Cortical Surface Films (ECoG/Layer 7), and Penetrating Microelectrodes against their log-scale spatial vs. temporal resolution."
    },
    epilepsy: {
      src: "/assets/kb/kb_epilepsy_scorecard.jpg",
      file: "kb_epilepsy_scorecard.jpg",
      tag: "FIG 04 · CLINICAL EPILEPSY SCORECARD",
      title: "Epilepsy Neurotech Scorecard: MORTEMUS SUDEP Window, NeuroPace RNS & SeizeIT2 Scale",
      caption: "Three-panel clinical evidence synthesis: (1) MORTEMUS 0–15 min post-seizure SUDEP cascade (14/16 nocturnal; terminal apnea precedes asystole), (2) NeuroPace RNS 9-year LTT (44%→75%) vs. Real-World Outcomes (67%→82% Yr 3+; SUDEP 2.8/1,000 py), and (3) SeizeIT2 open wearable dataset (125 patients, 11,626 hrs, 883 focal seizures)."
    },
    hri: {
      src: "/assets/kb/kb_hri_trust_pathway.jpg",
      file: "kb_hri_trust_pathway.jpg",
      tag: "FIG 05 · 2026 SCIENCE ROBOTICS HRI TRUST",
      title: "\"Expressiveness Is Not Free\": Prefrontal Norm Violation & Oxytocin Vigilance in Social HRI",
      caption: "Composite of 3D prefrontal cortex activation contrasting Topoglu, Krueger, de Visser & Ayaz (Science Robotics, Jul 2026, n=50): expressive Pepper robot errors trigger dlPFC–mPFC coupling surge, salivary oxytocin vigilance alarm, and >50% loss of decision influence vs. motionless robot technical-glitch framing."
    },
    speech: {
      src: "/assets/kb/kb_speech_bci_benchmarks.jpg",
      file: "kb_speech_bci_benchmarks.jpg",
      tag: "FIG 06 · 2023–2026 NEURAL COMMUNICATION BENCHMARKS",
      title: "Neural Communication Benchmarks: Invasive Speech Gains vs. the Non-Invasive Hardware Gap",
      caption: "Intracortical speech milestones (97.5% sustained ALS accuracy, 10 ms direct voice synthesis, 80 ms streaming, 98.75% mental-password gate), Word Error Rate ranges (Willett, Kunz, Wairagkar, Meta Brain2Qwerty v2), and non-invasive typing CER gap (shielded MEG 29% vs. wearable scalp EEG 67%)."
    },
    ecosystem: {
      src: "/assets/kb/kb_2026_ecosystem_funding.jpg",
      file: "kb_2026_ecosystem_funding.jpg",
      tag: "FIG 07 · 2026 NEUROTECH MATURITY & CAPITAL",
      title: "The 2026 Neurotechnology Ecosystem: Regulatory Reality vs. Disclosed Capital Momentum",
      caption: "Four regulatory maturity tiers across featured organizations as of Dec 2026 (distinguishing <30-day temporary 510(k) clearances and paused trials) paired with 11 disclosed 2025–2026 single-round financings from NextSense ($16M) to Science Corp ($400M Series D)."
    }
  };

  const KB_CHAPTERS = [
    { id: "ch1", num: "01", label: "Brain Basics" },
    { id: "ch2", num: "02", label: "BCI Architecture" },
    { id: "ch3", num: "03", label: "Sensing & Fusion" },
    { id: "ch4", num: "04", label: "Applied Deep Dives" },
    { id: "ch5", num: "05", label: "HCI & Regulation" },
    { id: "ch6", num: "06", label: "2023–2026 Frontier" },
    { id: "ch7", num: "07", label: "Landmark Papers" },
    { id: "ch8", num: "08", label: "27 Startups" },
    { id: "ch9", num: "09", label: "Glossary & Roadmap" },
    { id: "ch10", num: "10", label: "Disorders & Evidence" },
    { id: "ch11", num: "11", label: "Comp. Neuro & Robotics" }
  ];

  const BRAINWAVES = [
    {
      id: "delta", name: "Delta", hz: "0.5–4 Hz", color: "#c084fc", locus: "Widespread cortex / thalamus",
      state: "Deep, dreamless restorative sleep (NREM Stage 3)",
      bci: "Used in clinical sleep staging, anesthesia depth monitoring, and coma / brain-injury prognosis. High-amplitude slow drift can also resemble motion or sweat artifacts in mobile EEG."
    },
    {
      id: "theta", name: "Theta", hz: "4–8 Hz", color: "#38bdf8", locus: "Frontal midline (Fz) & hippocampus",
      state: "Drowsiness, daydreaming, memory encoding, high cognitive effort",
      bci: "Core biomarker in passive BCIs & neuroergonomics for tracking mental fatigue, drowsiness during driving, and frontal-midline working-memory load."
    },
    {
      id: "alpha", name: "Alpha", hz: "8–12 Hz", color: "#2dd4bf", locus: "Occipital & parietal cortex (O1/O2)",
      state: "Calm, relaxed wakefulness (strongest immediately when eyes close)",
      bci: "First human brainwave discovered by Hans Berger (1929). Primary benchmark for relaxation biofeedback, attention-state toggling, and signal-quality verification (eyes-open vs. eyes-closed test)."
    },
    {
      id: "mu", name: "Mu (Sensorimotor)", hz: "8–13 Hz", color: "#e2b66d", locus: "Motor cortex strip (C3 / Cz / C4)",
      state: "Motor cortex 'idling' synchronously while limbs remain completely still",
      bci: "Drops sharply in power—Event-Related Desynchronization (ERD)—over the contralateral hemisphere whenever you move OR vividly imagine moving a hand or foot. Cornerstone of stroke-rehab and motor-imagery BCIs."
    },
    {
      id: "beta", name: "Beta", hz: "13–30 Hz", color: "#fb923c", locus: "Frontal & central sensorimotor cortex",
      state: "Active analytical thinking, alert focus, motor preparation & post-movement rebound",
      bci: "Paired with Mu rhythms in Motor Imagery decoders (CSP / EEGNet) and used to track task engagement, stress, and adaptive Parkinson's DBS biomarkers (subthalamic beta bursts)."
    },
    {
      id: "gamma", name: "Gamma", hz: "30+ Hz (High-γ 70–150 Hz)", color: "#f87171", locus: "Localized cortical micro-columns",
      state: "High-level multi-sensory binding, intense focus, fine speech & finger articulation",
      bci: "Heavily blurred and mixed with jaw/scalp muscle EMG through skull bone, making clean scalp capture tough—but high-gamma is the richest feature band inside ECoG and intracortical speech/motor implants."
    }
  ];

  const BRAIN_REGIONS = [
    { region: "Frontal Lobe & Prefrontal Cortex (dlPFC & mPFC)", role: "Executive office behind the forehead: planning, attention, working memory, emotional regulation, speech production, and social norm reasoning.", bci: "Portable fNIRS cognitive workload tracking, ALS extra-motor screening, accelerated SAINT depression TMS, and human–robot trust studies (Science Robotics 2026)." },
    { region: "Motor Cortex (M1) & Speech Motor Cortex", role: "Contralateral strip across the top of the brain controlling voluntary limb movement (left M1 moves right body) plus ventral zones coordinating lips, tongue, jaw, and larynx.", bci: "Decoding attempted limb motion for cursors, robotic arms, brain–spine bridges, and translating attempted/imagined speech into text & 10 ms synthetic voice." },
    { region: "Somatosensory Cortex (S1) & Parietal Lobe", role: "Directly behind M1; processes touch, pressure, temperature, pain, proprioception, and spatial body-object integration.", bci: "Bidirectional intracortical microstimulation (ICMS) delivering artificial touch sensations back from prosthetic fingertips." },
    { region: "Occipital Lobe", role: "Back of the head; primary visual cortex processing edges, motion, color, and flickering stimuli.", bci: "High-accuracy SSVEP flicker-selection BCIs, visual-cortex prostheses, and baseline eyes-closed Alpha verification." },
    { region: "Temporal Lobe & Hippocampus", role: "Near the ears and deep medial temporal lobe; governs hearing, language comprehension, episodic memory encoding, and common focal epilepsy onset.", bci: "Closed-loop TBI memory implants (Nia Therapeutics), non-invasive Temporal Interference deep stimulation, ear-EEG, and focal seizure detection (SeizeIT2 / Epiminder)." },
    { region: "Ventral Striatum, ACC & vmPFC", role: "Deep and midline value-and-effort circuits weighing cognitive or physical effort against subjective reward.", bci: "Studying real-world motivational impairments (avolition) in schizophrenia via paired fMRI and smartphone Ecological Momentary Assessment (EMA)." },
    { region: "Thalamus (e.g., Centromedian Nucleus) & Cerebellum", role: "Thalamus acts as central sensory–motor relay hub; cerebellum fine-tunes balance, posture, and smooth predictive motor timing.", bci: "Thalamic Deep Brain Stimulation (DBS) for Lennox-Gastaut pediatric epilepsy (Amber Therapeutics Picostim) and cerebellar motor-adaptation research." },
    { region: "Brainstem (Pre-Bötzinger Complex) & Spinal Cord", role: "Automatic life-support pacemaker governing breathing & heart rate, plus the primary bidirectional electrical highway to muscles.", bci: "Understanding post-seizure respiratory arrest in SUDEP, and spinal cord electrical stimulation (ONWARD ARC-EX / ARC-IM / Lorach digital bridge)." }
  ];

  const SENSING_MODALITIES = [
    { name: "Scalp EEG", inv: "Non-Invasive", physics: "Microvolt (µV) electrical waves on scalp", res: "High temporal (ms); coarse spatial (skull blurs signals)", trade: "Affordable & wearable (wet gel <5 kΩ, saline nets ~5-min setup, dry multi-pin, or 1,024-ch HD arrays). Artifact-prone; 67% CER on complex typing." },
    { name: "Ear-EEG", inv: "Non-Invasive", physics: "Microvolt electrical waves inside/around ear canal", res: "High temporal (ms); local temporal-lobe focus", trade: "Discreet everyday earbud form factor (NextSense Smartbuds); limited whole-head coverage; promising for sleep & discreet focal seizure tracking." },
    { name: "fNIRS / TD-fNIRS", inv: "Non-Invasive", physics: "Near-infrared light tracking cortical HbO/HbR blood oxygenation", res: "Medium–high cortical spatial; slower hemodynamic lag (seconds)", trade: "Portable, motion-tolerant 'wearable fMRI' great for outdoor/kids/ALS studies. Time-domain fNIRS (Kernel Flow) measures photon arrival across 3,500 channels. Often fused with EEG." },
    { name: "Optical Interferometry", inv: "Non-Invasive", physics: "Wavelength-modulated laser measuring photon time-of-flight (>1 ns)", res: "High cerebral blood-flow tissue specificity", trade: "Pole-mounted clinical bedside monitor (CoMind One) focused on ICU perfusion & cerebral autoregulation rather than motor BCI control." },
    { name: "MEG & Wearable OPM-MEG", inv: "Non-Invasive", physics: "Femto-Tesla magnetic fields from neural currents", res: "Millisecond timing + sharper spatial focus than scalp EEG", trade: "Cryogenic MEG is lab-bound; wearable quantum OPM-MEG helmets (Cerca, FieldLine) allow head motion while still requiring magnetically shielded rooms." },
    { name: "fMRI (BOLD)", inv: "Non-Invasive", physics: "High-field magnetic resonance blood-oxygen signals", res: "Whole-brain millimeter spatial mapping; slow (~1–2 s) lag", trade: "Non-portable hospital scanner; research gold standard for deep-brain circuit mapping and non-invasive semantic decoding (Tang et al. 2023)." },
    { name: "Functional / Focused Ultrasound (fUS / tFUS)", inv: "Non-Invasive", physics: "High-frequency acoustic waves imaging micro-blood flow or modulating deep circuits", res: "Deep brain reach with sub-mm to mm selectivity", trade: "Human fUS imaging currently uses acoustically transparent cranial windows (Caltech); non-invasive tFUS wearables (Nudge, Gestala, Merge Labs) tackle skull attenuation." },
    { name: "Sub-Scalp EEG", inv: "Minimally Invasive", physics: "Electrical potentials recorded under skin, outside skull", res: "Durable months-to-years telemetry; low channel count", trade: "No craniotomy; built for ultra-long-term 3-yr epilepsy tracking (Epiminder Minder FDA De Novo/510(k); UNEEG SubQ)." },
    { name: "Endovascular Stentrode", inv: "Minimally Invasive", physics: "Cortical potentials recorded from inside cerebral blood vessel via jugular catheter", res: "Avoids open skull surgery; moderate signal bandwidth", trade: "Nitinol mesh stent (Synchron); constrained to blood-vessel geometry & chronic lead reliability (Gen-2 trial paused Nov 2026)." },
    { name: "Cortical Surface (ECoG / Epidural)", inv: "Invasive", physics: "High-density microelectrode film resting on/over brain surface", res: "Strong balance of spatial precision & millisecond timing", trade: "Avoids penetrating neural parenchyma (Precision Layer 7 <30d 510(k), China NMPA-approved Neuracle NEO, ONWARD WIMAGINE, INBRAIN graphene)." },
    { name: "Intracortical Penetrating Arrays", inv: "Invasive", physics: "Single-neuron action potential spikes + local field potentials", res: "Finest cellular (~50 µm) spatial & 1 ms temporal resolution", trade: "Powers fastest speech (97.5% acc, 10 ms voice) & cursor BCIs (Blackrock Utah Array, Neuralink N1, Paradromics Connexus, Axoft Fleuron); highest surgical/gliosis challenge." },
    { name: "Surface EMG (Peripheral)", inv: "Peripheral", physics: "Spinal motor-unit electrical bursts amplified at limb muscles", res: "High SNR; millisecond volitional motor intent", trade: "Surgery-free neuromotor bridge driving bionic prosthetics (Coapt/Ottobock/IBT) & Meta's calibration-free wristband (Nature 2025); requires intact peripheral nerves." }
  ];

  const HARDWARE_VENDORS = [
    { vendor: "Delsys (USA · Prof. Carlo J. De Luca)", gear: "Trigno wireless EMG, Trigno Galileo (4-ch), HDsEMG, Trigno Discover, NeuroMap", notes: "Pioneered dEMG / motor-unit decomposition separating composite sEMG into individual spinal motor-neuron firing trains to assess fatigue & neuromuscular disease. Supports multi-system sync for EEG–EMG brain-to-muscle coupling. (Caveat: independent EEG–EMG fusion accuracy benchmarks were not in the reviewed sources.)" },
    { vendor: "g.tec (Austria)", gear: "g.Nautilus PRO Flexible (19-ch), Unicorn, g.HIsys, g.Pangolin, OSCAR LIVE/PRO, recoveriX, mindBEAGLE", notes: "End-to-end BCI vendor: OSCAR performs real-time EEG/ECoG artifact removal; recoveriX pairs motor-imagery BCI with Functional Electrical Stimulation for stroke/MS rehab; g.Pangolin targets ultra-HD scalp finger decoding (workshops cite up to 1,024 channels). Hosts annual 10-day/130-hr BCI Spring School (>80,000 cumulative attendees per vendor GitHub). (Caveat: independent recoveriX effect sizes & g.Pangolin bench specs not in reviewed sources.)" },
    { vendor: "PLUX Biosignals (Portugal)", gear: "biosignalsplux (4- & 8-ch hubs), BITalino, cardioBAN / muscleBAN / respiBAN, OpenSignals", notes: "Modular wireless biosignal hub (4-ch hub listed at €1,950 excl. sensors) streaming up to 3,000 Hz/channel at 16-bit resolution for up to 10 hrs via Bluetooth, auto sensor detection, built-in channel sync, optional 16 GB onboard memory, and free Python/Java/Android/LabVIEW APIs." },
    { vendor: "ANT Neuro (NL/DE) & OptoHive (CH)", gear: "Gel/saline/dry EEG caps, visor2 3D neuronavigation, robotic TMS (Vmove / Axilum TMS-Cobot), OptoHive fNIRS", notes: "Research EEG + TMS–EEG integration: visor2 supports MRI-free or MRI/fMRI-guided 3D coil positioning (partnered with Neuronetics NeuroStar) with robotic arms compensating for head drift. OptoHive develops wearable optical fNIRS for naturalistic settings." },
    { vendor: "OpenBCI (USA) & Consumer/XR Ecosystem", gear: "Galea XR headset (10 dry EEG 250 Hz + EOG + 6 facial EMG + ear PPG + EDA + IMU); Emotiv EPOC X/Insight; Mentalab Explore Pro", notes: "Galea fuses neural, ocular, facial, and autonomic telemetry inside VR/XR headsets. Social hyperscanning records multi-person inter-brain synchrony via LSL or hardware trigger sync. (Caveat: independent latency/spec benchmarks for Mentalab Explore Pro/Hypersync and 'CalmSync' were not in reviewed sources.)" }
  ];

  const HIPAA_GDPR = [
    { dim: "Scope of Coverage", hipaa: "Applies only to 'covered entities' (healthcare providers, insurers, clearinghouses) and their business associates.", gdpr: "Applies broadly to any organization processing personal data of EU residents, including consumer EEG wearables.", tension: "Consumer EEG headbands routinely fall outside U.S. HIPAA while immediately triggering strict GDPR duties in Europe." },
    { dim: "Retention vs. Erasure", hipaa: "Mandates retaining compliance records for 6 years (plus state medical-record laws); no 'right to delete'.", gdpr: "Grants Article 17 Right to Erasure ('right to be forgotten'), with narrow Art. 17(3) clinical/legal exceptions.", tension: "Global neurotech platforms must architecturally segregate legally retained clinical records from erasable consumer streams." },
    { dim: "Breach Notification", hipaa: "Up to 60 days to notify affected individuals / regulators.", gdpr: "Strictly within 72 hours of breach discovery.", tension: "Cloud biosignal pipelines must detect, triage, and escalate telemetry breaches on the 72-hour European clock." },
    { dim: "Maximum Penalties", hipaa: "Tiered civil penalties scaled by culpability/negligence, adjusted annually.", gdpr: "Up to €20 million or 4% of global annual turnover, whichever is higher (Article 83).", tension: "Elevates privacy-by-design and automated compliance verification from legal paperwork to core systems engineering." }
  ];

  const NEURORIGHTS = [
    { jur: "Global (UNESCO)", milestone: "Recommendation on the Ethics of Neurotechnology (Adopted Nov 11, 2025)", scope: "First global normative instrument calling on member states to protect neural data, mental privacy, and cognitive autonomy (non-binding framework)." },
    { jur: "Chile", milestone: "Supreme Court Ruling: Girardi Lavín v. Emotiv Inc. (Aug 9, 2023)", scope: "First judicial ruling compelling a consumer EEG vendor to delete a user's brain-activity data; inferred mental states remain legally contested." },
    { jur: "Colorado (USA)", milestone: "HB 24-1058 (Colorado Privacy Act; eff. Aug 7, 2024)", scope: "First U.S. state neural-data statute; protects central/peripheral neural data as opt-in sensitive 'biological data' when used or intended for identification." },
    { jur: "California (USA)", milestone: "SB 1223 (CCPA amendment; eff. Jan 1, 2025)", scope: "Broadest CNS/PNS statutory definition (excluding data inferred solely from non-neural signals), providing an opt-out right beyond requested services." },
    { jur: "Montana (USA)", milestone: "SB 163 (GIPA amendment; eff. Oct 1, 2025)", scope: "First U.S. statute defining 'mental augmentation'; mandates express collection consent plus separate third-party disclosure consent (linked to genetic-data entities)." },
    { jur: "Connecticut (USA)", milestone: "SB 1295 (CTDPA amendment; eff. July 1, 2026)", scope: "Protects central nervous system activity specifically as sensitive data requiring affirmative consumer consent." },
    { jur: "Delaware, Vermont & U.S. Federal", milestone: "Delaware (eff. Jan 1, 2027); Vermont Act 145; Federal MIND Act (S. 2925)", scope: "Expanding state compliance patchwork; no U.S. federal neural-data statute has passed (MIND Act introduced Sept 2025 remained in Senate committee)." }
  ];

  const LANDMARK_PAPERS = [
    { id: "berger1929", year: "1929", era: "classic", authors: "Hans Berger", contrib: "First published human scalp EEG and occipital alpha rhythm.", why: "Proved human electrical brain rhythms can be measured non-invasively outside the skull.", url: "https://doi.org/10.1007/BF01797193", bibtex: "@article{berger1929elektrenkephalogramm,\n  author = {Berger, Hans},\n  title = {Ueber das Elektrenkephalogramm des Menschen},\n  journal = {Archiv fuer Psychiatrie und Nervenkrankheiten},\n  volume = {87},\n  pages = {527--570},\n  year = {1929},\n  doi = {10.1007/BF01797193}\n}" },
    { id: "vidal1973", year: "1973", era: "classic", authors: "Jacques J. Vidal", contrib: "Coined 'Brain-Computer Interface' and outlined direct neural communication (working demo 1977).", why: "Founded modern BCI systems engineering.", url: "https://doi.org/10.1146/annurev.bb.02.060173.001105", bibtex: "@article{vidal1973toward,\n  author = {Vidal, Jacques J.},\n  title = {Toward Direct Brain-Computer Communication},\n  journal = {Annual Review of Biophysics and Bioengineering},\n  volume = {2},\n  pages = {157--180},\n  year = {1973},\n  doi = {10.1146/annurev.bb.02.060173.001105}\n}" },
    { id: "farwell1988", year: "1988", era: "classic", authors: "Farwell & Donchin", contrib: "P300 oddball virtual-keyboard speller.", why: "Established the classic reactive EEG communication benchmark.", url: "https://doi.org/10.1016/0013-4694(88)90149-6", bibtex: "@article{farwell1988talking,\n  author = {Farwell, Lawrence A. and Donchin, Emanuel},\n  title = {Talking off the top of your head: toward a mental prosthesis utilizing event-related brain potentials},\n  journal = {Electroencephalography and Clinical Neurophysiology},\n  volume = {70},\n  number = {6},\n  pages = {510--523},\n  year = {1988},\n  doi = {10.1016/0013-4694(88)90149-6}\n}" },
    { id: "pfurtscheller1999", year: "1990s", era: "classic", authors: "Pfurtscheller & Lopes da Silva", contrib: "Event-Related Desynchronization (ERD) of sensorimotor Mu/Beta rhythms.", why: "Underpins motor-imagery BCIs and post-stroke neurorehabilitation.", url: "https://doi.org/10.1016/S1388-2457(99)00141-8", bibtex: "@article{pfurtscheller1999erd,\n  author = {Pfurtscheller, Gert and Lopes da Silva, Fernando H.},\n  title = {Event-related EEG/MEG synchronization and desynchronization: basic principles},\n  journal = {Clinical Neurophysiology},\n  volume = {110},\n  number = {11},\n  pages = {1842--1857},\n  year = {1999},\n  doi = {10.1016/S1388-2457(99)00141-8}\n}" },
    { id: "makeig1996", year: "1996", era: "classic", authors: "Makeig, Bell, Jung & Sejnowski", contrib: "Independent Component Analysis (ICA) for EEG.", why: "Enabled mathematical unmixing of eye blinks and cardiac artifacts from genuine brain sources.", url: "https://proceedings.neurips.cc/paper/1995/hash/754dda4b1ba34c6fa89716b85d68532b-Abstract.html", bibtex: "@inproceedings{makeig1996ica,\n  author = {Makeig, Scott and Bell, Anthony J. and Jung, Tzyy-Ping and Sejnowski, Terrence J.},\n  title = {Independent Component Analysis of Electroencephalographic Data},\n  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},\n  volume = {8},\n  year = {1996}\n}" },
    { id: "wolpaw2002", year: "2002 / 2003", era: "classic", authors: "Wolpaw et al. (Clin. Neurophysiol.); Parasuraman", contrib: "Formal clinical BCI framework (Wolpaw); coined Neuroergonomics (Parasuraman).", why: "Defined clinical BCI taxonomy and real-world 'brain at work' HCI science.", url: "https://doi.org/10.1016/S1388-2457(02)00057-3", bibtex: "@article{wolpaw2002bci,\n  author = {Wolpaw, Jonathan R. and Birbaumer, Niels and McFarland, Dennis J. and Pfurtscheller, Gert and Vaughan, Theresa M.},\n  title = {Brain--computer interfaces for communication and control},\n  journal = {Clinical Neurophysiology},\n  volume = {113},\n  number = {6},\n  pages = {767--791},\n  year = {2002},\n  doi = {10.1016/S1388-2457(02)00057-3}\n}" },
    { id: "hochberg2006", year: "2006 / 2012", era: "classic", authors: "Hochberg et al. (Nature)", contrib: "BrainGate intracortical cursor and 3D robotic arm control in tetraplegia.", why: "Proved multi-year human device control via penetrating microelectrode arrays.", url: "https://doi.org/10.1038/nature04970", bibtex: "@article{hochberg2006neuronal,\n  author = {Hochberg, Leigh R. and Serruya, Mijail D. and Friehs, Gerhard M. and others},\n  title = {Neuronal ensemble control of prosthetic devices by a human with tetraplegia},\n  journal = {Nature},\n  volume = {442},\n  pages = {164--171},\n  year = {2006},\n  doi = {10.1038/nature04970}\n}" },
    { id: "herculano2012", year: "2009 / 2012", era: "classic", authors: "Suzana Herculano-Houzel (PNAS)", contrib: "Measured ~86 billion human neurons and ~20 W resting scaling.", why: "Corrected textbook '100 billion' myths with quantitative primate neuroanatomy.", url: "https://doi.org/10.1073/pnas.1201895109", bibtex: "@article{herculanohouzel2012remarkable,\n  author = {Herculano-Houzel, Suzana},\n  title = {The remarkable, yet not extraordinary, human brain as a scaled-up primate brain and its associated cost},\n  journal = {PNAS},\n  volume = {109},\n  number = {Suppl 1},\n  pages = {10661--10668},\n  year = {2012},\n  doi = {10.1073/pnas.1201895109}\n}" },
    { id: "zander2011", year: "2011", era: "classic", authors: "Zander & Kothe", contrib: "Formalized Active, Reactive, and Passive BCI taxonomy.", why: "Shifted HCI toward unobtrusive real-time cognitive-state adaptation.", url: "https://doi.org/10.1088/1741-2560/8/2/025005", bibtex: "@article{zander2011towards,\n  author = {Zander, Thorsten O. and Kothe, Christian},\n  title = {Towards passive brain--computer interfaces: applying brain--computer interface technology to human--machine systems in general},\n  journal = {Journal of Neural Engineering},\n  volume = {8},\n  number = {2},\n  pages = {025005},\n  year = {2011},\n  doi = {10.1088/1741-2560/8/2/025005}\n}" },
    { id: "ryvlin2013", year: "2013", era: "classic", authors: "Ryvlin et al. (The Lancet Neurology)", contrib: "MORTEMUS international SUDEP pathophysiology study (160 EMUs).", why: "Mapped the 3–11 minute post-seizure terminal apnea cascade preceding cardiac arrest.", url: "https://doi.org/10.1016/S1474-4422(13)70214-X", bibtex: "@article{ryvlin2013mortemus,\n  author = {Ryvlin, Philippe and Nashef, Lina and Lhatoo, Samden D. and others},\n  title = {Incidence and mechanisms of cardiorespiratory arrests in epilepsy monitoring units (MORTEMUS): a retrospective study},\n  journal = {The Lancet Neurology},\n  volume = {12},\n  number = {10},\n  pages = {966--977},\n  year = {2013},\n  doi = {10.1016/S1474-4422(13)70214-X}\n}" },
    { id: "moabb2018", year: "2018–2020", era: "tools", authors: "Jayaram & Barachant; Pion-Tonachini et al.; Chang et al.", contrib: "MOABB BCI benchmarks (updated 2025), ICLabel automated component classifier, and ASR real-time artifact reconstruction.", why: "Standardized reproducible EEG cleaning and fair cross-dataset ML evaluation.", url: "https://doi.org/10.1088/1741-2552/aadea0", bibtex: "@article{jayaram2018moabb,\n  author = {Jayaram, Vinay and Barachant, Alexandre},\n  title = {MOABB: trustworthy algorithm benchmarking for BCIs},\n  journal = {Journal of Neural Engineering},\n  volume = {15},\n  number = {6},\n  pages = {066011},\n  year = {2018},\n  doi = {10.1088/1741-2552/aadea0}\n}" },
    { id: "willett2023", year: "2021 / 2023", era: "modern", authors: "Willett et al.; Metzger et al.; Lorach et al. (Nature); Tang et al. (Nat. Neurosci.)", contrib: "Imagined handwriting (90 cpm), attempted speech (62 wpm, 23.8% WER), wireless brain–spine walking bridge, and fMRI semantic decoding.", why: "Catalyzed modern clinical speech restoration, SCI mobility, and mental-privacy research.", url: "https://doi.org/10.1038/s41586-023-06377-x", bibtex: "@article{willett2023speech,\n  author = {Willett, Francis R. and Kunz, Erin M. and Fan, Chaofei and others},\n  title = {A high-performance speech neuroprosthesis},\n  journal = {Nature},\n  volume = {620},\n  pages = {1031--1036},\n  year = {2023},\n  doi = {10.1038/s41586-023-06377-x}\n}" },
    { id: "violante2023", year: "2023", era: "modern", authors: "Violante et al. (Nature Neuroscience)", contrib: "Non-invasive Temporal Interference (TI) stimulation of the deep human hippocampus.", why: "Demonstrated focal deep-brain neuromodulation without surgery.", url: "https://doi.org/10.1038/s41593-023-01456-8", bibtex: "@article{violante2023ti,\n  author = {Violante, Ines R. and Alania, Ketevan and Cassara, Antonino M. and others},\n  title = {Non-invasive temporal interference electrical stimulation of the human hippocampus},\n  journal = {Nature Neuroscience},\n  volume = {26},\n  pages = {1994--2004},\n  year = {2023},\n  doi = {10.1038/s41593-023-01456-8}\n}" },
    { id: "card2024", year: "2024", era: "modern", authors: "Card et al. (NEJM); Herr et al. (Nat. Med.); Jiang et al. (ICLR)", contrib: "97.5% sustained ALS speech accuracy (8.4 mos), AMI biomimetic prosthetic leg, and LaBraM EEG foundation model.", why: "United sustained clinical accuracy, surgical proprioception, and foundation-model scaling.", url: "https://doi.org/10.1056/NEJMoa2314132", bibtex: "@article{card2024speech,\n  author = {Card, Nicholas S. and Wairagkar, Maitreyee and Iacobacci, Carrina and others},\n  title = {An Accurate and Rapidly Calibrating Speech Neuroprosthesis},\n  journal = {New England Journal of Medicine},\n  volume = {391},\n  pages = {609--618},\n  year = {2024},\n  doi = {10.1056/NEJMoa2314132}\n}" },
    { id: "wairagkar2025", year: "2025", era: "modern", authors: "Wairagkar (Nature); Littlejohn (Nat. Neurosci.); Kunz (Cell); Holz/Palanker (NEJM); Meta (Nature); Bhagubai (Sci. Data)", contrib: "10 ms direct voice synthesis, 80 ms streaming, inner-speech 98.75% mental password, PRIMA vision chip, calibration-free sEMG wristband, and SeizeIT2 open dataset.", why: "Pivotal year connecting instantaneous voice, sight restoration, cognitive privacy gates, and wearables.", url: "https://doi.org/10.1038/s41586-025-09127-3", bibtex: "@article{wairagkar2025voice,\n  author = {Wairagkar, Maitreyee and Card, Nicholas S. and Singer-Clark, Tyler and others},\n  title = {An instantaneous voice-synthesis neuroprosthesis},\n  journal = {Nature},\n  volume = {644},\n  pages = {145--152},\n  year = {2025},\n  doi = {10.1038/s41586-025-09127-3}\n}" },
    { id: "topoglu2026", year: "2026", era: "modern", authors: "Topoglu, Krueger, de Visser & Ayaz (Science Robotics); Lévy et al. (Nat. Neurosci.)", contrib: "Expressive robot error trust collapse & oxytocin vigilance; Meta Brain2Qwerty MEG (29% CER) vs. EEG (67% CER).", why: "Clarified social-trust neurobiology in HRI and non-invasive brain-to-text physical limits.", url: "https://doi.org/10.1126/scirobotics.aec1762", bibtex: "@article{topoglu2026hri,\n  author = {Topoglu, Yigit and Krueger, Frank and de Visser, Ewart J. and Ayaz, Hasan},\n  title = {Multilevel dynamics of the brain, hormones, mind, and behavior in social human-robot interaction},\n  journal = {Science Robotics},\n  year = {2026},\n  doi = {10.1126/scirobotics.aec1762}\n}" }
  ];

  const OPEN_DATASETS = [
    { name: "BCI Competition IV (2a & 2b)", cat: "EEG", mod: "22-ch EEG + 3 EOG (250 Hz)", subjects: "9 subjects · 4-class Motor Imagery", license: "Open Research", url: "https://www.bbci.de/competition/iv/" },
    { name: "PhysioNet EEGMMIDB", cat: "EEG", mod: "64-ch EEG (160 Hz, BCI2000)", subjects: "109 subjects · Motor Execution & Imagery", license: "ODC-By 1.0", url: "https://physionet.org/content/eegmmidb/1.0.0/" },
    { name: "SeizeIT2 (OpenNeuro BIDS)", cat: "Clinical Epilepsy", mod: "Behind-ear EEG + ECG + EMG (250 Hz) + IMU", subjects: "125 patients · 11,626 hrs · 883 focal seizures", license: "CC0 (Public Domain)", url: "https://openneuro.org/" },
    { name: "Temple University Hospital (TUH) EEG Corpus", cat: "Clinical Epilepsy", mod: "Clinical scalp EEG (10–20 montage)", subjects: ">60,000 clinical EEG sessions (seizure/artifact/abnormal)", license: "Open Registration", url: "https://isip.piconepress.com/projects/tuh_eeg/" },
    { name: "MOABB (Mother of All BCI Benchmarks)", cat: "EEG", mod: "MI, P300 & SSVEP standardized Python API", subjects: "30+ aggregated public BCI datasets", license: "BSD-3-Clause", url: "https://moabb.neurotechx.com/" },
    { name: "SEED / DEAP / WESAD", cat: "sEMG / Multimodal", mod: "EEG + PPG + EDA + Temp + Resp", subjects: "Affective states, valence/arousal & wearable stress", license: "Academic Request / Open", url: "https://bcmi.sjtu.edu.cn/home/seed/" },
    { name: "NinaPro (DB1–DB10)", cat: "sEMG / Multimodal", mod: "Multi-channel forearm sEMG + kinematics", subjects: "Intact & amputee upper-limb hand grasps", license: "Academic Open", url: "https://ninapro.hevs.ch/" },
    { name: "WAY-EEG-GAL", cat: "sEMG / Multimodal", mod: "32-ch EEG (500 Hz) + 5-ch sEMG + grasp force", subjects: "12 subjects · 3,936 grasp-and-lift trials", license: "CC BY 4.0", url: "https://www.nature.com/articles/sdata201447" },
    { name: "Human Connectome Project (HCP)", cat: "MRI / Connectome", mod: "3T/7T Structural MRI, dMRI (DTI), tfMRI, MEG", subjects: "1,200 healthy young adults", license: "HCP Open Access", url: "https://www.humanconnectome.org/" }
  ];

  const STARTUPS = [
    { n: 1, name: "Gestala", hq: "Shanghai / Chengdu, China", tier: "Tier 3", modCat: "Ultrasound / Optical", tech: "Non-invasive ultrasound BCI & brain foundation models", use: "Non-invasive ultrasound brain interfacing", status: "Launched Jan 2026 (CEO Phoenix Peng); raised ~$21.7M (Mar), $62M Angel+ (Jul), plus >RMB 300M (~$45M) Pre-A (Dec 2026); opened Chengdu superfactory; Gen-1 unveiling late 2026." },
    { n: 2, name: "Coherence Neuro", hq: "San Francisco, CA", tier: "Tier 3", modCat: "Penetrating / Implant", tech: "Implantable AI bioelectronic oncology BCI", use: "Continuous brain-tumor monitoring & adaptive glioblastoma therapy", status: "Founded 2022 (CEO Ben Woodington); raised $45M Series A (Oct 2026) co-led by Founders Fund & OpenAI Startup Fund (~$57.3M total)." },
    { n: 3, name: "Merge Labs", hq: "USA", tier: "Tier 3", modCat: "Ultrasound / Optical", tech: "Non-/less-invasive ultrasound + molecular/gene-therapy BCI", use: "High-bandwidth non-implanted brain interfacing", status: "Forest Neurotech spinoff (Sam Altman, Sumner Norman, Tyson Aflalo, Mikhail Shapiro); launched Jan 2026 with reported $252M seed (~$850M val.); Butterfly Network partnership." },
    { n: 4, name: "Epiminder", hq: "Melbourne, Australia (ASX:EPI)", tier: "Tier 1", modCat: "Cortical Surface / Sub-Scalp", tech: "Minder bilateral sub-scalp continuous EEG (outside skull; 3-yr life)", use: "Ultra-long-term drug-resistant epilepsy monitoring", status: "FDA De Novo (Apr 2025, DEN240062); UMPIRE trial (Epilepsia 2025: 88% clinically relevant yield); FDA 510(k) expanded to ages 12–75 (Oct 30, 2026). Monitoring only." },
    { n: 5, name: "Axoft", hq: "Cambridge, MA", tier: "Tier 2", modCat: "Penetrating / Implant", tech: "Ultra-soft biocompatible hydrogel/polymer (Fleuron) high-density probes", use: "Chronic neural recording for neurological disorders", status: "Secured $55M Series A; completed first 4 cases of first-in-human study; presented data with Mass General Brigham at SfN (Nov 2026)." },
    { n: 6, name: "Kandu (incl. Neurolutions)", hq: "USA", tier: "Tier 1", modCat: "Wearable EEG / EMG / Rehab", tech: "IpsiHand non-invasive EEG BCI + robotic hand exoskeleton + remote support", use: "Chronic post-stroke upper-extremity motor recovery", status: "FDA De Novo-authorized IpsiHand (CSO Eric Leuthardt, MD); published NIH-sponsored BCI-REHAB RCT (Stroke: Vasc. Interv. Neurol., 2026) showing at-home motor gains." },
    { n: 7, name: "Nudge", hq: "USA", tier: "Tier 3", modCat: "Ultrasound / Optical", tech: "Non-invasive MRI-verified low-intensity focused ultrasound (tFUS)", use: "Deep-brain circuit neuromodulation without surgery", status: "Founded 2024 (co-founded by Fred Ehrsam); unveiled Nudge Zero wearable research ultrasound headset (Apr 2025)." },
    { n: 8, name: "Hemispheric", hq: "Israel", tier: "Tier 3", modCat: "Wearable EEG / EMG / Rehab", tech: "Descartes frontier NeuroAI EEG foundation model", use: "Non-invasive brain decoding & psychiatric/neurologic diagnosis (PTSD, depression)", status: "Emerged from 6-yr stealth (Jul 2026) with $52M; company reports training on EEG data from 100,000 people." },
    { n: 9, name: "CoMind", hq: "London, UK", tier: "Tier 2", modCat: "Ultrasound / Optical", tech: "CoMind R1 / One non-invasive time-resolved interferometric optical monitor", use: "Bedside cerebral blood flow, autoregulation & intracranial neuromonitoring", status: "Raised $102M (Oct 2025); published companion Neurophotonics papers; validating clinical CoMind One in 2026 toward targeted 2027 sales." },
    { n: 10, name: "Science (Science Corp)", hq: "USA", tier: "Tier 1", modCat: "Penetrating / Implant", tech: "PRIMA wireless subretinal photovoltaic microchip + camera glasses", use: "Restoring central reading vision in geographic atrophy (AMD) & Stargardt disease", status: "Pivotal NEJM trial (Oct 2025); durable 36-month results (Oct 2026); CE Mark & EU commercial launch; raised $230M (Mar 2026) + $400M Series D (Nov 2026)." },
    { n: 11, name: "WISE SpA", hq: "Milan, Italy / Berlin", tier: "Tier 1", modCat: "Cortical Surface / Sub-Scalp", tech: "Stretchable, flexible implantable neuroelectrodes", use: "Cortical neuromonitoring & spinal cord stimulation", status: "Achieved EU MDR milestone (Jul 2025); raised $30M Series D (Jun 2026)." },
    { n: 12, name: "OYMotion Technologies", hq: "Shanghai, China", tier: "Tier 4", modCat: "Wearable EEG / EMG / Rehab", tech: "Wearable sEMG sensing, OHand bionic prosthesis & ROHand robotic hand", use: "Gesture control, myoelectric prosthetics & embodied robotics", status: "Founded 2015; commercial myoelectric bionic & dexterous robotic hands; clinical partnerships (e.g., Huashan Hospital)." },
    { n: 13, name: "Precision Neuroscience", hq: "New York / CA", tier: "Tier 1", modCat: "Cortical Surface / Sub-Scalp", tech: "Layer 7 ultra-thin, non-penetrating cortical surface microelectrode film", use: "Cortical mapping; future motor & communication BCI", status: "FDA 510(k) cleared (K242618, Mar/Apr 2025) for temporary (<30d) use only; 100+ procedures across 18 institutions; Abu Dhabi site (Oct 2026); $250M Series D ($1B val., Sep 2026)." },
    { n: 14, name: "Amber Therapeutics", hq: "Oxford / London, UK", tier: "Tier 2", modCat: "Penetrating / Implant", tech: "Picostim / Picostim II adaptive closed-loop implantable neuromodulator", use: "Mixed urinary incontinence (pudendal nerve) & pediatric epilepsy DBS", status: "Running multi-country AURA-4X trial (NCT06885931, 8 sites / 3 countries) for Picostim II and pediatric centromedian-thalamic DBS pilot in Lennox-Gastaut syndrome." },
    { n: 15, name: "ONWARD Medical", hq: "Netherlands / Switzerland", tier: "Tier 1", modCat: "Wearable EEG / EMG / Rehab", tech: "ARC-EX (non-invasive SCI), ARC-IM (implanted SCI), ARC-BCI (WIMAGINE bridge)", use: "Hand function, blood-pressure regulation & thought-driven walking after SCI", status: "ARC-EX FDA De Novo (Dec 2024) + home 510(k) (Nov 2025), in >130 US clinics & VA (159 units H1 2026); ARC-IM Nat. Med. (Sep 2025) & Empower BP pivotal (Dec 2026); 7 ARC-BCI implants." },
    { n: 16, name: "Ceribell", hq: "Sunnyvale, CA (Nasdaq: CBLL)", tier: "Tier 1", modCat: "Wearable EEG / EMG / Rehab", tech: "Rapid point-of-care AI EEG headband + Clarity cloud algorithms", use: "ICU/ER nonconvulsive seizures (adults, pediatrics, neonates) & delirium", status: "Public medtech; FDA 510(k) clearances for first continuous AI delirium monitor (Dec 2025), neonatal seizure detection (K252070), & qEEG trending/artifact reduction (Sep 2026)." },
    { n: 17, name: "Firefly Neuroscience", hq: "Kenmore, NY (Nasdaq: AIFF)", tier: "Tier 1", modCat: "Wearable EEG / EMG / Rehab", tech: "BNA / Evoke FDA-cleared quantitative EEG/ERP AI brain-mapping platform", use: "Objective neuropsychiatric & ADHD cognitive brain-function assessment", status: "Building foundation model on >200,000 standardized EEG/ERP scans; Zeto headset partnership; reported 373% YoY surge in U18 ADHD Evoke scans (Nov 2026)." },
    { n: 18, name: "Neuralink", hq: "USA", tier: "Tier 2", modCat: "Penetrating / Implant", tech: "Penetrating wireless N1 flexible threads (robotic insertion); VOICE; Blindsight", use: "Severe paralysis digital control (ALS/SCI), speech & vision", status: "Reported 21 early-trial participants globally (Jan 2026); received FDA approval (Oct/Nov 2026) for LINK Pivotal Study in ALS (first US implantable BCI pivotal trial); Blindsight awaiting registration." },
    { n: 19, name: "Epitel", hq: "Utah, USA", tier: "Tier 1", modCat: "Wearable EEG / EMG / Rehab", tech: "REMI (4 stick-on wireless Epilog sensors = 10-ch EEG) + REMI Vigilenz AI", use: "Ambulatory & facility remote seizure monitoring", status: "FDA-cleared REMI (since 2021); raised $26M to scale wearable EEG; Stratus partnership; selected for FDA READI Home Innovation Challenge." },
    { n: 20, name: "Paradromics", hq: "USA", tier: "Tier 2", modCat: "Penetrating / Implant", tech: "Connexus fully implanted wireless high-data-rate penetrating microelectrode BCI", use: "Real-time speech & digital communication in motor neuron disease / ALS", status: "4-year sheep durability; FDA IDE (Nov 2025); first long-term human implant at U. Michigan (May/Jun 2026); achieved real-time speech generation; FDA-approved nationwide expansion." },
    { n: 21, name: "BrainCo", hq: "Cambridge, MA / China", tier: "Tier 4", modCat: "Wearable EEG / EMG / Rehab", tech: "Non-invasive EEG (FocusCalm, NeuroMaker) & BrainRobotics myoelectric prosthetics", use: "Consumer focus/wellness, STEM kits & bionic hands", status: "Founded 2015 by Bicheng Han; industry trackers report ~$287M raised; commercial consumer EEG headbands and prosthetic hands." },
    { n: 22, name: "NextSense", hq: "Mountain View, CA", tier: "Tier 4", modCat: "Wearable EEG / EMG / Rehab", tech: "Smartbuds truly wireless in-ear EEG earbuds (6 sensors + adaptive audio)", use: "Sleep improvement (consumer) & discreet focal seizure tracking (clinical)", status: "Raised $16M & launched Smartbuds (Feb 2026, HSA/FSA eligible); company-reported clinical ear-EEG captured 86.4% of focal seizures at 0.1 false alarms/day." },
    { n: 23, name: "Blackrock Neurotech", hq: "Salt Lake City, UT", tier: "Tier 1", modCat: "Penetrating / Implant", tech: "Utah Array, MoveAgain BCI, flexible Neuralace", use: "Research gold standard; severe paralysis cursor, keyboard & wheelchair control", status: "Utah Array 510(k)-cleared since 2011 for temporary (<30d) recording and used chronically in academic trials since 2004; MoveAgain holds FDA Breakthrough Designation." },
    { n: 24, name: "INBRAIN Neuroelectronics", hq: "Barcelona, Spain", tier: "Tier 2", modCat: "Cortical Surface / Sub-Scalp", tech: "Ultra-thin, high-resolution graphene cortical neural interface", use: "Precision tumor brain mapping & closed-loop BCI therapeutics (BCI-Tx)", status: "Completed enrollment (Apr 2026) & reported positive safety/interim findings in world's first-in-human graphene BCI trial (U. Manchester / Salford Royal, NCT06368310)." },
    { n: 25, name: "Kernel", hq: "California, USA", tier: "Tier 4", modCat: "Ultrasound / Optical", tech: "Kernel Flow / Flow 2 wearable Time-Domain fNIRS (3,500 whole-head channels) + EEG", use: "Longitudinal brain health, pharma/psychedelic biomarkers & cognitive aging", status: "Selling Flow to researchers; confirmed cross-session metric stability; launched Brain Age Tracker (2025)." },
    { n: 26, name: "Neurable", hq: "Boston, MA", tier: "Tier 4", modCat: "Wearable EEG / EMG / Rehab", tech: "Everyday AI-powered EEG over-ear headphones (Neurable One; formerly MW75 Neuro)", use: "Focus tracking, burnout detection & daily cognitive snapshots", status: "Transitioned from Master & Dynamic MW75 Neuro (2024) and Neuro LT to standalone Neurable One headphones in 2026." },
    { n: 27, name: "Nia Therapeutics", hq: "Boston/Allston, MA", tier: "Tier 3", modCat: "Penetrating / Implant", tech: "Smart Neurostimulation System (SNS) 60-channel AI closed-loop brain implant", use: "Restoring memory after Traumatic Brain Injury (TBI)", status: "Co-founded by UPenn's Michael Kahana, PhD; first device with FDA Breakthrough Designation for TBI memory loss; peer-reviewed 60-ch validation; planning FIH submissions." }
  ];

  const GLOSSARY = [
    { term: "Action Potential", cat: "Neuroscience", def: "Rapid all-or-nothing electrical voltage spike (~−70 mV → +35 mV in 1–2 ms) traveling down a neuron's axon to trigger neurotransmitter release at a synapse." },
    { term: "Active Shielding", cat: "Hardware", def: "Driving a matching buffered voltage along an EEG sensor cable shield so external 50/60 Hz power-line fields and cable-motion noise cancel out before reaching the digitizer." },
    { term: "AMI (Agonist-Antagonist Myoneural Interface)", cat: "Prosthetics", def: "Amputation surgical architecture (MIT, Hugh Herr) linking opposing residual muscles so contracting one stretches its partner, restoring natural biological proprioception to the brain." },
    { term: "Artifact / ICA / ASR", cat: "Signal Processing", def: "Non-neural noise (eye blinks, jaw clenches, ECG, 50/60 Hz hum) cleaned via Independent Component Analysis (ICA, Makeig 1996) and real-time Artifact Subspace Reconstruction (ASR)." },
    { term: "Bag-of-Waves (BoWav)", cat: "Signal Processing", def: "Interpretable EEG representation (Brockmeier et al., ICLR 2023) counting recurring short waveform motifs to classify artifacts or epilepsy biomarkers transparently." },
    { term: "BIDS (Brain Imaging Data Structure)", cat: "Open Science", def: "Standardized folder and metadata specification for organizing EEG, fMRI, MEG, and wearable datasets (used by SeizeIT2 on OpenNeuro) for frictionless reproducible pipelines." },
    { term: "Closed-Loop BCI", cat: "Architecture", def: "A bidirectional brain–machine system that reads neural activity, decodes intent or biomarkers, acts on the world or brain, and returns real-time sensory or electrical feedback." },
    { term: "Electromechanical Delay (EMD)", cat: "Biomechanics", def: "The millisecond lag between electrical muscle activation on surface EMG and physical shortening of deep muscle fibers imaged by wearable ultrasound." },
    { term: "ERD / ERS", cat: "BCI Paradigms", def: "Event-Related Desynchronization (amplitude drop in Mu/Beta rhythms over contralateral motor cortex during real or imagined movement) and post-movement rebound Synchronization." },
    { term: "Haptics (Tactile Feedback)", cat: "Prosthetics", def: "Artificial touch, vibration, or skin-stretch cues routed back to an amputee's residual limb so grasp force and object slip are felt without staring at the prosthetic." },
    { term: "Impedance (kΩ)", cat: "Hardware", def: "Electrical resistance between skin and EEG electrode. Clinical wet-gel cup electrodes target <5 kΩ for clean microvolt capture; dry pins tolerate higher impedance via active amplifiers." },
    { term: "LSL (Lab Streaming Layer)", cat: "Open Science", def: "Open networking middleware (Kothe et al., 2025) that aligns EEG, fNIRS, EMG, eye trackers, and behavioral triggers to sub-millisecond synchronized clocks." },
    { term: "Motor Unit & dEMG", cat: "Peripheral BCI", def: "One spinal motor neuron plus all muscle fibers it innervates. Decomposition EMG (Delsys) mathematically separates composite surface EMG into individual motor-neuron firing trains." },
    { term: "Neuroergonomics", cat: "HCI", def: "Founded by Raja Parasuraman (2003): studying 'the brain at work and in everyday life' using portable EEG/fNIRS to adapt vehicles, software, and robots to human workload and trust." },
    { term: "Neuroplasticity", cat: "Neuroscience", def: "The brain's lifelong ability to rewire synaptic strength through repetition ('neurons that fire together, wire together'), enabling smooth BCI and prosthetic mastery." },
    { term: "Neurovascular Coupling", cat: "Neuroscience", def: "Physiological link where electrically active neurons consume oxygen and trigger localized oxygenated blood flow seconds later—the physical basis of fMRI, fNIRS, and fUS." },
    { term: "Passive BCI", cat: "HCI", def: "Mode (Zander & Kothe 2011) where users perform normal tasks without issuing explicit brain commands while the system quietly monitors workload, fatigue, or trust." },
    { term: "PCCP (Predetermined Change Control Plan)", cat: "Regulation", def: "Dec 2024 FDA framework allowing AI medical devices to define pre-authorized safety guardrails for post-market decoder updates without filing a new premarket review each time." },
    { term: "Signal-to-Noise Ratio (SNR)", cat: "Signal Processing", def: "Ratio of genuine neural signal power to contaminating biological and environmental noise—higher when sensors sit closer to neurons (ECoG/intracortical vs. scalp)." },
    { term: "SUDEP", cat: "Clinical", def: "Sudden Unexpected Death in Epilepsy; MORTEMUS (2013) showed a 3–15 min post-seizure cardiorespiratory cascade where terminal apnea precedes cardiac arrest (14/16 nocturnal)." },
    { term: "Temporal Interference (TI)", cat: "Neuromodulation", def: "Non-invasive deep-brain stimulation (Violante et al., 2023) intersecting two high-frequency scalp currents whose slow beat envelope stimulates deep structures like the hippocampus." },
    { term: "WER & CER", cat: "Benchmarks", def: "Word Error Rate and Character Error Rate (0% = perfect transcription). Standard accuracy metrics comparing invasive speech BCIs against non-invasive MEG/EEG typing." }
  ];

  // State
  const SAVED_PAPERS_KEY = "bci-kb-saved-papers-v1";
  let savedPaperIds = new Set();
  try {
    const raw = JSON.parse(localStorage.getItem(SAVED_PAPERS_KEY) || "[]");
    if (Array.isArray(raw)) savedPaperIds = new Set(raw);
  } catch { /* ignore */ }

  function persistSavedPapers() {
    try {
      localStorage.setItem(SAVED_PAPERS_KEY, JSON.stringify([...savedPaperIds]));
    } catch { /* ignore */ }
  }

  function downloadTextFile(filename, content, mime = "text/plain;charset=utf-8") {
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

  let activeChapter = "ch1";
  let activeWave = "mu";
  let activeModFilter = "All";
  let activePaperEra = "all";
  let paperSavedOnly = false;
  let paperSearch = "";
  let activeDatasetCat = "All";
  let datasetSearch = "";
  let startupTier = "All";
  let startupMod = "All";
  let startupSearch = "";
  let glossarySearch = "";
  let globalSearch = "";
  let calcFs = 250;
  let calcWindow = 2.0;
  let calcBand = "mu";

  function esc(val) {
    return String(val ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function openKbLightbox(src, title) {
    const dialog = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightbox-img");
    const lbTitle = document.getElementById("lightbox-title");
    if (!dialog || !lbImg || !lbTitle) return;
    lbImg.src = src;
    lbTitle.textContent = title || "Knowledge Base Diagram";
    dialog.showModal();
  }

  function diagramCard(key) {
    const d = KB_DIAGRAMS[key];
    return `
      <figure class="kb-diagram-card">
        <div class="kb-diagram-head">
          <div>
            <span class="kb-diagram-tag">${esc(d.tag)}</span>
            <h4>${esc(d.title)}</h4>
          </div>
          <div class="kb-diagram-actions">
            <button type="button" class="btn kb-zoom-btn" data-kb-zoom="${esc(key)}">⤢ Zoom HD</button>
            <a class="btn btn-primary" href="${esc(d.src)}" download="${esc(d.file)}">⬇ Download HD</a>
          </div>
        </div>
        <div class="kb-diagram-stage" data-kb-zoom="${esc(key)}" role="button" tabindex="0" aria-label="Zoom ${esc(d.title)}">
          <img src="${esc(d.src)}" alt="${esc(d.title)}" loading="lazy" />
          <a class="kb-hover-dl" href="${esc(d.src)}" download="${esc(d.file)}" title="Download full-resolution diagram" onclick="event.stopPropagation()">⬇ HD</a>
        </div>
        <figcaption class="kb-diagram-cap">${esc(d.caption)}</figcaption>
      </figure>
    `;
  }

  function renderChapter1() {
    const curWave = BRAINWAVES.find((w) => w.id === activeWave) || BRAINWAVES[3];
    return `
      <div class="kb-ch-head">
        <span class="kb-kicker">CHAPTER 01 · NEUROSCIENCE FUNDAMENTALS</span>
        <h3>The 20-Watt Biological Computer: How Your Brain Produces Readable Signals</h3>
        <p>Every sensation, imagined word, and muscle movement originates in electrochemical signaling inside a biological network running on ~20 watts at rest. Engineers eavesdrop via two physical channels: fast millisecond <strong>electrical voltage spikes</strong> and slower second-scale <strong>neurovascular blood oxygenation</strong>.</p>
      </div>

      <div class="kb-kpi-row">
        <div class="kb-kpi"><span class="kb-kpi-v">~86 Billion</span><span class="kb-kpi-l">Adult human neurons (Herculano-Houzel, PNAS)</span></div>
        <div class="kb-kpi"><span class="kb-kpi-v">&gt;100 Trillion</span><span class="kb-kpi-l">Synaptic junctions passing chemical/electrical cues</span></div>
        <div class="kb-kpi"><span class="kb-kpi-v">~20 Watts</span><span class="kb-kpi-l">Resting metabolic power budget</span></div>
        <div class="kb-kpi"><span class="kb-kpi-v">ms vs. sec</span><span class="kb-kpi-l">Electrical speed (EEG/spikes) vs. blood lag (fNIRS/fMRI)</span></div>
      </div>

      ${diagramCard("brainwaves")}

      <div class="kb-card">
        <div class="kb-card-top">
          <div>
            <h4>Interactive 6-Band Brainwave Explorer</h4>
            <p class="kb-sub">Select a frequency band (Hertz = cycles per second) to inspect its mental state, cortical origin, and BCI decoding role.</p>
          </div>
        </div>
        <div class="kb-wave-pills" role="tablist" aria-label="Brainwave frequency bands">
          ${BRAINWAVES.map((w) => `
            <button type="button" class="kb-wave-pill ${w.id === curWave.id ? "active" : ""}" data-wave="${w.id}" style="--wave-col:${w.color}">
              <strong>${esc(w.name)}</strong>
              <span>${esc(w.hz)}</span>
            </button>
          `).join("")}
        </div>
        <div class="kb-wave-detail" style="--wave-col:${curWave.color}">
          <div class="kb-wave-meta">
            <span class="kb-wave-badge">${esc(curWave.name.toUpperCase())} · ${esc(curWave.hz)}</span>
            <span class="kb-wave-locus">Primary Locus: <strong>${esc(curWave.locus)}</strong></span>
          </div>
          <p class="kb-wave-state"><strong>Everyday Mental State:</strong> ${esc(curWave.state)}</p>
          <p class="kb-wave-bci"><strong>Why It Matters for BCI:</strong> ${esc(curWave.bci)}</p>
        </div>
      </div>

      <div class="kb-card">
        <h4>Functional Brain Map — Where Engineers Place Sensors</h4>
        <p class="kb-sub">Neurotechnologies target specialized anatomical circuits rather than recording the whole brain uniformly. Motor wiring is <strong>contralateral</strong> (left motor cortex drives the right body and vice versa).</p>
        <div class="kb-table-wrap">
          <table class="kb-table">
            <thead>
              <tr><th>Brain Region / Circuit</th><th>Plain-Language Role</th><th>Primary Neurotech &amp; BCI Applications</th></tr>
            </thead>
            <tbody>
              ${BRAIN_REGIONS.map((r) => `
                <tr>
                  <td><strong>${esc(r.region)}</strong></td>
                  <td>${esc(r.role)}</td>
                  <td>${esc(r.bci)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="kb-two-col">
        <article class="kb-card">
          <h4>Neuroplasticity — Why Practice Changes the Brain</h4>
          <p>Your brain physically rewires synaptic connection strengths based on what you repeat—often summarized as <em>"neurons that fire together, wire together."</em> This is why an amputee practicing daily with a bionic limb, or a stroke survivor pairing imagined hand closure with Functional Electrical Stimulation (FES), gradually builds smoother, faster, more automatic cortical control over time.</p>
        </article>
        <article class="kb-card">
          <h4>Peripheral Nerves &amp; the Neuromotor Bridge (sEMG)</h4>
          <p>Neural interfacing extends far below the skull. Motor commands descend the spinal cord to spinal motor neurons, each driving a bundle of muscle fibers called a <strong>motor unit</strong>. Because muscles act as natural biological amplifiers, skin-mounted <strong>surface EMG (sEMG)</strong> delivers high-SNR, surgery-free intent decoding for prosthetics and wrist-worn HCI bands.</p>
        </article>
      </div>
    `;
  }

  function renderEegCalculator() {
    const bands = {
      delta: { label: "Delta (0.5–4 Hz)", fLow: 0.5, fHigh: 4 },
      theta: { label: "Theta (4–8 Hz)", fLow: 4, fHigh: 8 },
      alpha: { label: "Alpha (8–12 Hz)", fLow: 8, fHigh: 12 },
      mu: { label: "Mu / SMR (8–13 Hz)", fLow: 8, fHigh: 13 },
      beta: { label: "Beta (13–30 Hz)", fLow: 13, fHigh: 30 },
      gamma: { label: "High-Gamma (30–80 Hz)", fLow: 30, fHigh: 80 }
    };
    const b = bands[calcBand] || bands.mu;
    const nyquist = calcFs / 2;
    const df = 1 / calcWindow;
    const samples = Math.round(calcFs * calcWindow);
    const cycles = b.fLow * calcWindow;
    const minWinFor3Cycles = (3 / b.fLow).toFixed(2);

    let advisory = `OK: ${cycles.toFixed(1)} full cycles of ${b.fLow} Hz fit in a ${calcWindow}s window (≥3 cycles recommended for stable PSD/ERD) and ${b.fHigh} Hz is safely below the ${nyquist} Hz Nyquist limit.`;
    let warn = false;
    if (b.fHigh >= nyquist * 0.8) {
      advisory = `WARNING: High edge (${b.fHigh} Hz) approaches or exceeds 80% of Nyquist (${nyquist} Hz). Increase sampling rate fs to at least ${Math.ceil(b.fHigh * 3)} Hz for clean anti-aliasing.`;
      warn = true;
    } else if (cycles < 3) {
      advisory = `ADVISORY: Only ${cycles.toFixed(1)} cycles of ${b.fLow} Hz fit in ${calcWindow}s. Increase epoch window to ≥${minWinFor3Cycles}s for reliable spectral power estimation in ${b.label}.`;
      warn = true;
    }

    return `
      <div class="kb-card">
        <span class="kb-badge-mini">PHD BENCH UTILITY · SIGNAL PROCESSING</span>
        <h4>Interactive EEG Sampling &amp; FFT Resolution Calculator</h4>
        <p class="kb-sub">Verify Nyquist bounds, spectral bin spacing (Δf = 1 / T), and minimum epoch length before designing your preprocessing pipeline.</p>
        <div class="kb-calc-controls">
          <label>Sampling Rate (f<sub>s</sub>)
            <select id="kb-calc-fs" class="kb-input">
              ${[128, 250, 500, 1000, 2048].map((v) => `<option value="${v}" ${calcFs === v ? "selected" : ""}>${v} Hz</option>`).join("")}
            </select>
          </label>
          <label>Epoch Window (T)
            <select id="kb-calc-win" class="kb-input">
              ${[0.5, 1.0, 2.0, 4.0, 8.0].map((v) => `<option value="${v}" ${calcWindow === v ? "selected" : ""}>${v.toFixed(1)} s</option>`).join("")}
            </select>
          </label>
          <label>Target Frequency Band
            <select id="kb-calc-band" class="kb-input">
              ${Object.entries(bands).map(([k, obj]) => `<option value="${k}" ${calcBand === k ? "selected" : ""}>${esc(obj.label)}</option>`).join("")}
            </select>
          </label>
        </div>
        <div class="kb-kpi-row" style="margin-top:0.85rem;">
          <div class="kb-kpi"><span class="kb-kpi-v">${nyquist} Hz</span><span class="kb-kpi-l">Nyquist Limit (f<sub>s</sub> / 2)</span></div>
          <div class="kb-kpi"><span class="kb-kpi-v">${df.toFixed(3)} Hz</span><span class="kb-kpi-l">FFT Bin Resolution (Δf = 1/T)</span></div>
          <div class="kb-kpi"><span class="kb-kpi-v">${samples.toLocaleString()}</span><span class="kb-kpi-l">Samples per Epoch (N = f<sub>s</sub>·T)</span></div>
          <div class="kb-kpi"><span class="kb-kpi-v">${cycles.toFixed(1)}×</span><span class="kb-kpi-l">Cycles at ${b.fLow} Hz Edge</span></div>
        </div>
        <div class="kb-callout ${warn ? "kb-callout-warn" : ""}">${esc(advisory)}</div>
      </div>

      <div class="kb-card">
        <span class="kb-badge-mini">PHD BENCH UTILITY · REPRODUCIBLE STARTER PIPELINES</span>
        <h4>Copyable MNE-Python &amp; Lab Streaming Layer (LSL) Code Starters</h4>
        <div class="kb-three-col" style="margin-top:0.75rem;">
          <div class="kb-code-card">
            <div class="kb-code-head"><strong>1. MNE Bandpass + Notch + ICA</strong><button type="button" class="kb-act-btn" data-copy-snippet="mne_ica">⎘ Copy</button></div>
            <pre class="kb-code-pre">import mne
raw = mne.io.read_raw_edf("sub01.edf", preload=True)
raw.notch_filter([50., 60.]).filter(1., 40.)
ica = mne.preprocessing.ICA(n_components=15, random_state=42)
ica.fit(raw) # Pair with mne-icalabel to reject EOG/ECG</pre>
          </div>
          <div class="kb-code-card">
            <div class="kb-code-head"><strong>2. Mu / Beta ERD Welch PSD</strong><button type="button" class="kb-act-btn" data-copy-snippet="mne_psd">⎘ Copy</button></div>
            <pre class="kb-code-pre">psd = epochs.compute_psd(method="welch", fmin=8., fmax=30.)
mu_power = psd.get_data(fmin=8., fmax=13.).mean(axis=-1)
erd_pct = 100. * (mu_power - baseline) / baseline</pre>
          </div>
          <div class="kb-code-card">
            <div class="kb-code-head"><strong>3. Real-Time LSL Stream (pylsl)</strong><button type="button" class="kb-act-btn" data-copy-snippet="pylsl">⎘ Copy</button></div>
            <pre class="kb-code-pre">from pylsl import StreamInlet, resolve_byprop
streams = resolve_byprop("type", "EEG", timeout=5)
inlet = StreamInlet(streams[0])
sample, ts = inlet.pull_sample() # Sub-ms aligned clock</pre>
          </div>
        </div>
      </div>
    `;
  }

  function renderChapter2() {
    return `
      <div class="kb-ch-head">
        <span class="kb-kicker">CHAPTER 02 · BCI &amp; HCI ARCHITECTURE</span>
        <h3>How Brain–Computer Interfaces Listen, Clean Noise, Decode &amp; Close the Loop</h3>
        <p>Jacques Vidal coined "Brain-Computer Interface" in 1973 (working demo 1977), Jonathan Wolpaw formalized clinical BCIs in 2002, and Raja Parasuraman founded <strong>Neuroergonomics</strong> ("the brain at work and in everyday life") in 2003. Modern systems aim to be <strong>closed-loop</strong> so brain and machine co-adapt together.</p>
      </div>

      ${diagramCard("pipeline")}

      <div class="kb-three-col">
        <article class="kb-card kb-accent-gold">
          <span class="kb-badge-mini">MODE 01 · VOLUNTARY</span>
          <h4>Active BCI</h4>
          <p>The user deliberately modulates brain activity to send an explicit command—such as vividly imagining left/right hand movement (triggers contralateral Mu/Beta <strong>ERD</strong>) or attempting speech for a voice neuroprosthesis.</p>
        </article>
        <article class="kb-card kb-accent-cyan">
          <span class="kb-badge-mini">MODE 02 · EVOKED</span>
          <h4>Reactive BCI</h4>
          <p>The interface presents timed external cues and detects automatic neural reactions—such as the <strong>P300 speller</strong> (+300 ms oddball peak, Farwell &amp; Donchin 1988) or <strong>SSVEP</strong> occipital resonance locked to 10/15 Hz flickering targets.</p>
        </article>
        <article class="kb-card kb-accent-teal">
          <span class="kb-badge-mini">MODE 03 · IMPLICIT HCI</span>
          <h4>Passive BCI (Neuroergonomics)</h4>
          <p>Formalized by Zander &amp; Kothe (2011): the user performs ordinary work—driving, flying, collaborating with robots—while wearable sensors track cognitive workload, fatigue, stress, or trust so software adapts automatically.</p>
        </article>
      </div>

      <div class="kb-card">
        <h4>Cleaning Real-World Noise — The 4-Stage Software Pipeline</h4>
        <div class="kb-step-grid">
          <div class="kb-step">
            <span class="kb-step-num">01</span>
            <strong>Reference, Ground &amp; Filtering</strong>
            <p>Quiet mastoid reference subtracts shared background drift; bandpass filters isolate target bands (e.g., 0.5–60 Hz seizure EEG, 0.5–40 Hz ECG, 20–100 Hz EMG) while 50/60 Hz notch filters strip power-line hum. Active shielding guards cables before digitization.</p>
          </div>
          <div class="kb-step">
            <span class="kb-step-num">02</span>
            <strong>ICA Source Unmixing</strong>
            <p>Independent Component Analysis (Makeig et al., 1996) acts like separating individual voices in a crowded room—isolating eye blinks, saccades, and heartbeats from true cortical rhythms.</p>
          </div>
          <div class="kb-step">
            <span class="kb-step-num">03</span>
            <strong>Real-Time Artifact Cleaning</strong>
            <p>Artifact Subspace Reconstruction (ASR, Chang 2019–2020) repairs sudden motion bursts online; classifiers like <strong>ICLabel</strong> (2019), University of Delaware's interpretable <strong>Bag-of-Waves</strong> (2023), and g.tec <strong>OSCAR LIVE</strong> label noise automatically.</p>
          </div>
          <div class="kb-step">
            <span class="kb-step-num">04</span>
            <strong>Sync, Standards &amp; Open Suites</strong>
            <p><strong>Lab Streaming Layer (LSL)</strong> aligns multimodal clocks to &lt;1 ms; <strong>BIDS</strong> standardizes archive layouts; <strong>MNE-Python</strong>, <strong>EEGLAB</strong>, <strong>Braindecode</strong>, <strong>MOABB</strong>, and the &gt;60,000-recording <strong>TUH EEG Corpus</strong> power reproducible evaluation.</p>
          </div>
        </div>
      </div>

      ${renderEegCalculator()}

      <div class="kb-card">
        <h4>Curated Visual Walkthroughs (External Learning Videos)</h4>
        <p class="kb-sub">Recommended plain-English video explainers complementing this chapter's architecture diagrams.</p>
        <div class="kb-three-col" style="margin-top:0.75rem;">
          <a class="kb-video-link" href="https://www.youtube.com/results?search_query=What+is+Brain+Computer+Interface+stroke+patients+Jefferson+Health" target="_blank" rel="noopener noreferrer">
            <span class="kb-vid-dur">2:27 · YouTube</span>
            <strong>What is BCI &amp; Stroke Mobility Recovery?</strong>
            <span>Jefferson Health — clinical overview of closed-loop rehab</span>
          </a>
          <a class="kb-video-link" href="https://www.youtube.com/results?search_query=EEG+Electroencephalogram+Explained+Zachary+Cortex" target="_blank" rel="noopener noreferrer">
            <span class="kb-vid-dur">5:45 · YouTube</span>
            <strong>EEG (Electroencephalogram) Explained</strong>
            <span>Zachary Cortex — scalp waves, bands &amp; microvolt capture</span>
          </a>
          <a class="kb-video-link" href="https://www.youtube.com/results?search_query=How+Brain+Computer+Interfaces+Work+Lesson+7.1+The+BCI+Guy" target="_blank" rel="noopener noreferrer">
            <span class="kb-vid-dur">14:48 · YouTube</span>
            <strong>How Brain–Computer Interfaces Work (Lesson 7.1)</strong>
            <span>The BCI Guy — full pipeline from sensor to real-world effector</span>
          </a>
        </div>
      </div>
    `;
  }

  function renderChapter3() {
    const cats = ["All", "Non-Invasive", "Minimally Invasive", "Invasive", "Peripheral"];
    const filtered = activeModFilter === "All"
      ? SENSING_MODALITIES
      : SENSING_MODALITIES.filter((m) => m.inv === activeModFilter);

    return `
      <div class="kb-ch-head">
        <span class="kb-kicker">CHAPTER 03 · SENSING MODALITIES &amp; MULTIMODAL FUSION</span>
        <h3>Reading &amp; Writing the Brain and Body: Depth, Physics &amp; Trade-Offs</h3>
        <p>Cranial bone blurs and attenuates neural electricity on its way outward. Choosing a sensing modality always balances four axes: <strong>spatial precision, temporal speed, surgical risk/comfort, and real-world portability</strong>.</p>
      </div>

      ${diagramCard("sensing")}

      <div class="kb-card">
        <div class="kb-card-top">
          <div>
            <h4>12-Modality Neural &amp; Peripheral Sensing Matrix</h4>
            <p class="kb-sub">Filter by surgical depth to compare signal physics, resolution trade-offs, and flagship 2026 platforms.</p>
          </div>
          <div class="kb-filter-pills">
            ${cats.map((c) => `
              <button type="button" class="kb-pill ${activeModFilter === c ? "active" : ""}" data-mod-filter="${esc(c)}">
                ${esc(c)} ${c === "All" ? `(${SENSING_MODALITIES.length})` : ""}
              </button>
            `).join("")}
          </div>
        </div>
        <div class="kb-table-wrap">
          <table class="kb-table">
            <thead>
              <tr><th>Modality</th><th>Depth</th><th>Signal Physics</th><th>Spatial vs. Temporal</th><th>Portability &amp; Key Trade-Offs</th></tr>
            </thead>
            <tbody>
              ${filtered.map((m) => `
                <tr>
                  <td><strong>${esc(m.name)}</strong></td>
                  <td><span class="kb-depth-tag depth-${m.inv.toLowerCase().replace(/\s+/g, "-")}">${esc(m.inv)}</span></td>
                  <td>${esc(m.physics)}</td>
                  <td>${esc(m.res)}</td>
                  <td>${esc(m.trade)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="kb-two-col">
        <article class="kb-card">
          <h4>EEG Cap Engineering &amp; Hair Inclusion</h4>
          <ul class="kb-list">
            <li><strong>Wet Gel Caps:</strong> Bridge hair with conductive gel for the cleanest mobile signal (clinical target impedance <code>&lt;5 kΩ</code>); trade-off is slower prep and hair washout.</li>
            <li><strong>Saline Sponge Nets:</strong> Fast ~5-minute setup and gentler on thick or braided hair; sponges gradually dry out after ~3 hours.</li>
            <li><strong>Dry Multi-Pin Caps:</strong> Zero gel mess (even deployed in spaceflight); require high-input-impedance active electronics and are more motion-sensitive.</li>
            <li><strong>Ultra-HD Scalp Arrays:</strong> Research arrays up to ~1,024 tiny electrodes (e.g., g.tec g.Pangolin) aim to resolve individual finger decoding without surgery.</li>
          </ul>
        </article>
        <article class="kb-card">
          <h4>Writing to the Brain (Non-Invasive &amp; Deep Neuromodulation)</h4>
          <ul class="kb-list">
            <li><strong>TMS &amp; Robotic Neuronavigation:</strong> Rapid magnetic pulses through the skull (Stanford fMRI-guided <em>SAINT</em> depression protocol; ANT Neuro <em>visor2</em> + robotic head-drift tracking).</li>
            <li><strong>tES / tDCS:</strong> Gentle transcranial micro-currents modulating cortical excitability in neurorehab &amp; cognitive studies.</li>
            <li><strong>Focused Ultrasound (tFUS):</strong> Acoustic beams reaching deep nuclei without skull surgery (Insightec bilateral Parkinson's approval Jul 2025; Nudge, Gestala, Merge Labs).</li>
            <li><strong>Temporal Interference (TI):</strong> Intersecting high-frequency scalp electric fields whose low-frequency envelope focally stimulates the deep human hippocampus (Violante et al., <em>Nat. Neurosci.</em> 2023).</li>
          </ul>
        </article>
      </div>
    `;
  }

  function renderChapter4() {
    return `
      <div class="kb-ch-head">
        <span class="kb-kicker">CHAPTER 04 · APPLIED NEUROTECHNOLOGY &amp; ENGINEERING DEEP DIVES</span>
        <h3>From Lab Bench to Clinical Reality: Prosthetics, Epilepsy, Wearables &amp; AI Rehab</h3>
        <p>Real-world clinical workshops reveal the engineering, reimbursement, and biological hurdles separating clean lab demos from durable daily devices—while explicitly distinguishing peer-reviewed evidence from vendor claims.</p>
      </div>

      <article class="kb-card">
        <span class="kb-badge-mini">4.1 · BIOLOGICALLY INFORMED PROSTHETICS &amp; REIMBURSEMENT</span>
        <h4>Tendon-Driven Hands, Haptics, MIT AMI Surgery &amp; CMS Code L6700</h4>
        <div class="kb-two-col" style="margin-top:0.65rem;">
          <div>
            <p><strong>Volitional + Reflexive Grasp &amp; Haptics:</strong> Conventional motorized prosthetics force users to stare at artificial fingers constantly, elevating cognitive strain. Peer-reviewed work at Johns Hopkins (Neha Thomas, Farimah Fazlollahi, Jeremy D. Brown &amp; Katherine J. Kuchenbecker, 2021–2023) proved that combining <strong>volitional user commands</strong> with <strong>autonomous slip reflexes</strong> and <strong>tactile haptic feedback</strong> to the residual limb beats purely conscious or purely autonomous control when sight is blocked. Biologically inspired hands add tendon-driven cables and variable joint impedance, shaped via early amputee co-design (<em>Science Robotics</em>).</p>
            <p><strong>MIT AMI Surgical Proprioception:</strong> Hugh Herr's <strong>Agonist-Antagonist Myoneural Interface (AMI)</strong> surgically links opposing residual muscles so contracting one stretches its partner, sending natural position feedback back to the brain—demonstrating biomimetic walking in <em>Nature Medicine</em> (Jul 2024) and a tissue-integrated dual-AMI bionic knee (Jul 2025).</p>
          </div>
          <div>
            <p><strong>Commercial Myoelectric Control &amp; Insurance Reality:</strong> Multi-electrode <strong>pattern recognition</strong> eliminates clumsy co-contraction mode switches across three FDA-registered predicates: <strong>Coapt Complete Control Gen2</strong>, <strong>Ottobock MyoPlus</strong>, and <strong>IBT Sense</strong>. Separately, IBT's <strong>GLIDE</strong> eliminates triggers via continuous proportional decoding (note: no independent head-to-head clinical trial comparing GLIDE against commercial pattern recognition was found in public records).</p>
            <div class="kb-callout">
              <strong>Reimbursement Milestone (Apr 1, 2025):</strong> U.S. CMS established HCPCS code <code>L6700</code> specifically for upper-limb myoelectric pattern-recognition prostheses. However, coverage remains uneven—extended warranties still route through unlisted code <code>L7499</code>, and several private payers (e.g., Premera Blue Cross) still listed pattern recognition as "investigational" in 2025.
            </div>
          </div>
        </div>
      </article>

      <article class="kb-card">
        <span class="kb-badge-mini">4.2 · EPILEPSY, SUDEP, WEARABLES &amp; CLOSED-LOOP RNS</span>
        <h4>Tiered Epilepsy Monitoring: MORTEMUS Cascade, SeizeIT2 &amp; NeuroPace RNS</h4>
        <p>Roughly <strong>3.4 million Americans</strong> live with epilepsy (~1/3 drug-resistant), and patients miss nearly 90% of absence seizures in self-reported diaries. The international <strong>MORTEMUS</strong> study (Ryvlin et al., <em>Lancet Neurology</em> 2013; 160 EMUs, 16 SUDEP deaths, 14 nocturnal, 5.1/1,000 py) mapped a stereotyped 3–15 minute post-seizure collapse where brainstem <strong>pre-Bötzinger hypoxia</strong> causes terminal apnea (≤11 min) before cardiac arrest in all 10 monitored cases with complete cardiorespiratory data. Permanent closed-loop <strong>NeuroPace RNS</strong> (FDA-approved 2013) improved median seizure reduction from 44% (Yr 1) to <strong>75% at Year 9</strong> (LTT n=230; SUDEP 2.8/1,000 py) and <strong>82% at Year 3+</strong> in Real-World Outcomes (n=150), while enabling multiday circadian seizure forecasting (AUC 0.72–0.92).</p>
        ${diagramCard("epilepsy")}
        <div class="kb-callout kb-callout-warn">
          <strong>2026 AES / Epilepsy Foundation / Danny Did Joint Position Statement Caveats:</strong> FDA-cleared wrist detectors (Empatica Embrace2 / EpiMonitor on EmbracePlus) work best for convulsive tonic-clonic seizures but miss most nonconvulsive focal events, suffer caregiver alert fatigue, and experience physiological baseline shifts across NREM/REM sleep. Crucially, <strong>there is insufficient evidence that wearables prevent SUDEP</strong>, diverse skin-tone/ethnic populations remain under-validated, and non-hospital data ownership requires strict safeguards. Open datasets like <strong>SeizeIT2</strong> (<em>Sci. Data</em> Jul 2025; 125 patients, 11,626 hrs, 883 focal seizures, BIDS CC0) aim to close the focal-seizure gap.
        </div>
      </article>

      <article class="kb-card">
        <span class="kb-badge-mini">4.3 · NEXT-GEN WEARABLES, PORTABLE fNIRS &amp; SOCIAL HRI TRUST</span>
        <h4>Sub-$5 Graphene Ultrasound Patches, Portable fNIRS &amp; the 2026 Science Robotics Trust Study</h4>
        <div class="kb-two-col" style="margin-bottom:0.85rem;">
          <div>
            <p><strong>Flexible Graphene Ultrasound Patches (GMU, Jun 2026):</strong> Shirin Movaghgharnezhad &amp; Parag Chitnis bonded laser-printed porous graphene into a soft piezopolymer ("honey soaking into a cupcake") for <strong>&lt;$5 per disposable wearable ultrasound patch</strong>—tracking deep muscle contraction, blood flow, and wound healing during motion. Paired with sEMG in biomechanics workshops, wearable ultrasound studies <strong>electromechanical delay (EMD)</strong> between electrical activation and deep fiber shortening.</p>
          </div>
          <div>
            <p><strong>Portable fNIRS &amp; Simultaneous EEG–fNIRS:</strong> At Drexel's Neuroergonomics Lab, Prof. Hasan Ayaz applies wearable prefrontal fNIRS to distracted driving, complex gait, prosthetic cognitive load, bedside ALS extra-motor screening (<em>Brain Sciences</em> Aug 2026), and youth DCD motor learning. An Oct 2026 PRISMA-ScR scoping review cautions that EEG–fNIRS neurovascular coupling varies across task, band, region, and hemodynamic lag rather than acting as a single constant.</p>
          </div>
        </div>
        ${diagramCard("hri")}
      </article>

      <article class="kb-card">
        <span class="kb-badge-mini">4.4 · RESEARCH &amp; CLINICAL HARDWARE ECOSYSTEM</span>
        <h4>Five Flagship Biosignal Platforms Encountered in Labs &amp; Clinics</h4>
        <div class="kb-table-wrap">
          <table class="kb-table">
            <thead>
              <tr><th>Vendor</th><th>Core Hardware &amp; Software</th><th>Capabilities, Verified Specs &amp; Grounding Caveats</th></tr>
            </thead>
            <tbody>
              ${HARDWARE_VENDORS.map((v) => `
                <tr>
                  <td><strong>${esc(v.vendor)}</strong></td>
                  <td>${esc(v.gear)}</td>
                  <td>${esc(v.notes)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </article>

      <div class="kb-three-col">
        <article class="kb-card">
          <span class="kb-badge-mini">4.5A · COOPERATIVE REHAB AI</span>
          <h4>UD NSF HAIC &amp; Bag-of-Waves</h4>
          <p>The University of Delaware NSF Institute for Human-AI Cooperation (Wu, Brockmeier, Eaton, Boukari, Artemiadis) pairs clinician-centered AI with robotic platforms like the <strong>Variable Stiffness Treadmill 2 (VST 2)</strong>. Brockmeier's <strong>Bag-of-Waves (ICLR 2023)</strong> counts recurring short EEG motifs so clinicians can inspect exact waveform shapes driving artifact or epilepsy decisions.</p>
        </article>
        <article class="kb-card">
          <span class="kb-badge-mini">4.5B · DIGITAL PSYCHIATRY</span>
          <h4>Smartphone EMA in Schizophrenia</h4>
          <p>Adam Culbreth, PhD (UMSOM / WashU) combined 4×/day weeklong smartphone <strong>Ecological Momentary Assessment (EMA)</strong> with fMRI effort-based decision tasks (30 schizophrenia vs. 30 controls). High lab effort avoidance predicted low daily enjoyment, implicating blunted effort–reward valuation in the <strong>ACC, vmPFC, and ventral striatum</strong>.</p>
        </article>
        <article class="kb-card">
          <span class="kb-badge-mini">4.5C · WEARABLE SECURITY</span>
          <h4>NIST IR 8228 &amp; OWL/SPARQL Ontologies</h4>
          <p>UMBC's Prof. Karuna Joshi (Ebiquity Lab) audited wearable IoT privacy policies against <strong>NIST IR 8228</strong> (Device Security, Data Security, Privacy) and SP 800-53 Rev 5—uncovering companion apps leaking GPS &amp; email to advertisers—and built automated <strong>OWL/RDF/SPARQL</strong> compliance ontologies laying groundwork for agentic policy reasoning.</p>
        </article>
      </div>
    `;
  }

  function renderChapter5() {
    return `
      <div class="kb-ch-head">
        <span class="kb-kicker">CHAPTER 05 · LAB TO LIFE: REGULATION, NEURORIGHTS &amp; HUMAN-CENTERED DESIGN</span>
        <h3>Medical Device Pathways, Global AI Rules, HIPAA vs. GDPR &amp; Neurorights (2023–2026)</h3>
        <p>Engineering accuracy alone never delivers a neurotechnology to patients. Regulatory evidence, insurer billing codes, cybersecurity compliance, and low-friction human factors decide real-world clinical survival.</p>
      </div>

      <div class="kb-card">
        <h4>Decoding U.S. FDA, EU AI Act / MDR &amp; China NMPA Pathways</h4>
        <div class="kb-step-grid">
          <div class="kb-step">
            <span class="kb-step-num">IDE</span>
            <strong>Investigational Device Exemption</strong>
            <p>Authorizes supervised human clinical trials of unapproved high-risk implants (Early Feasibility Studies → larger Pivotal Trials like Neuralink LINK).</p>
          </div>
          <div class="kb-step">
            <span class="kb-step-num">BDD</span>
            <strong>Breakthrough Designation</strong>
            <p>Priority FDA feedback for serious unmet needs (e.g., Blackrock MoveAgain, Nia SNS). <em>Not</em> marketing clearance or proof of clinical efficacy.</p>
          </div>
          <div class="kb-step">
            <span class="kb-step-num">510(k)</span>
            <strong>Substantial Equivalence</strong>
            <p>Predicate-based clearance used for acute AI EEG (Ceribell, Epitel) and temporary <code>&lt;30-day</code> cortical arrays (Utah Array, Precision Layer 7).</p>
          </div>
          <div class="kb-step">
            <span class="kb-step-num">De Novo / PMA</span>
            <strong>Novel Class II vs. Permanent Class III</strong>
            <p><strong>De Novo</strong> creates new Class II categories (ONWARD ARC-EX, Kandu IpsiHand, Epiminder Minder). <strong>PMA</strong> is the highest bar expected for permanent communication/motor implants—none holds U.S. PMA as of Dec 2026.</p>
          </div>
        </div>
        <div class="kb-three-col" style="margin-top:0.9rem;">
          <div class="kb-mini-box">
            <strong>U.S. FDA AI Updates (2021–2024)</strong>
            <p>May 2021 Implanted BCI Guidance mandates &gt;30-day ISO 10993-1 biocompatibility &amp; major software docs. Dec 2024 finalized <strong>PCCP</strong> guidance so AI decoders can retrain inside pre-approved guardrails.</p>
          </div>
          <div class="kb-mini-box">
            <strong>EU MDR + EU AI Act (2025–2028)</strong>
            <p><strong>MDCG 2025-6</strong> classifies MDR Class IIa/IIb/III AI devices as High-Risk AI (deadline <strong>Aug 2, 2028</strong> via Reg. 2026/1744). Since <strong>Feb 2, 2025</strong>, workplace &amp; education emotion-inferring AI is banned (fines up to <strong>€35M / 7%</strong> turnover).</p>
          </div>
          <div class="kb-mini-box">
            <strong>China NMPA BCI Standards (2025–2026)</strong>
            <p>National BCI medical standards <code>YY/T 1987-2025</code> (terminology, Jan 2026) and <code>YY/T 2029-2026</code> (AI/EEG devices, Sep 2026), alongside world-first Class III invasive approval for <strong>Neuracle NEO</strong> (Mar 13, 2026).</p>
          </div>
        </div>
      </div>

      <div class="kb-card">
        <h4>U.S. HIPAA vs. EU GDPR — Practical Compliance Tensions for Neurotech</h4>
        <div class="kb-table-wrap">
          <table class="kb-table">
            <thead>
              <tr><th>Compliance Dimension</th><th>U.S. HIPAA</th><th>EU GDPR</th><th>Practical Tension for Global Neurotech</th></tr>
            </thead>
            <tbody>
              ${HIPAA_GDPR.map((r) => `
                <tr>
                  <td><strong>${esc(r.dim)}</strong></td>
                  <td>${esc(r.hipaa)}</td>
                  <td>${esc(r.gdpr)}</td>
                  <td>${esc(r.tension)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="kb-card">
        <h4>The Global Rise of Neurorights &amp; Neural Data Privacy Laws (2023–2026)</h4>
        <p class="kb-sub">Following an April 2024 Neurorights Foundation audit showing broad consumer-company claims over brain data, courts, UNESCO, and U.S. states moved rapidly.</p>
        <div class="kb-table-wrap">
          <table class="kb-table">
            <thead>
              <tr><th>Jurisdiction</th><th>Legal Milestone &amp; Effective Date</th><th>Core Scope &amp; Practical Nuances</th></tr>
            </thead>
            <tbody>
              ${NEURORIGHTS.map((n) => `
                <tr>
                  <td><strong>${esc(n.jur)}</strong></td>
                  <td>${esc(n.milestone)}</td>
                  <td>${esc(n.scope)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="kb-card">
        <h4>Five Human-Centered Neuroengineering Principles</h4>
        <ol class="kb-ol">
          <li><strong>Co-Design From Day One:</strong> Involve amputees, stroke survivors, epilepsy caregivers, and clinicians at hardware inception so devices solve daily burdens rather than lab edge cases.</li>
          <li><strong>Minimize Setup Friction &amp; Cognitive Load:</strong> Messy electrode prep, constant visual monitoring, and false-alarm fatigue drive rapid abandonment regardless of peak bench accuracy.</li>
          <li><strong>Reliability Before Anthropomorphic Charm:</strong> Per 2026 <em>Science Robotics</em> evidence, establish transparent dependability before adding human-like social cues that magnify trust loss on error.</li>
          <li><strong>Privacy &amp; User Agency by Default:</strong> Build explicit on-device activation gates (e.g., mental-password unlock), jurisdiction-aware consent/erasure pipelines, and NIST IR 8228 controls.</li>
          <li><strong>Communicate Evidence Honestly:</strong> Clearly distinguish early feasibility trials, functional neural bypasses, and fully approved clinical therapies so vulnerable patients are protected from unproven cure hype.</li>
        </ol>
      </div>
    `;
  }

  function renderChapter6() {
    return `
      <div class="kb-ch-head">
        <span class="kb-kicker">CHAPTER 06 · 2023–2026 FRONTIER BREAKTHROUGHS</span>
        <h3>Instantaneous Speech, Vision Restoration, Brain–Spine Bridges &amp; EEG Foundation Models</h3>
        <p>Between 2023 and late 2026, neurotechnology crossed decisive performance thresholds in speech synthesis, vision, mobility, deep-brain physics, and foundation AI—while clarifying the physical gap between implanted and non-invasive decoding.</p>
      </div>

      ${diagramCard("speech")}

      <div class="kb-two-col">
        <article class="kb-card">
          <span class="kb-badge-mini">SPEECH &amp; MENTAL PRIVACY</span>
          <h4>From 62 wpm Text to 10 ms Voice &amp; Mental Passwords</h4>
          <ul class="kb-list">
            <li><strong>Willett et al. (Nature 2021 / 2023):</strong> Imagined handwriting at 90 cpm (94.1% acc) and attempted speech in ALS at <strong>62 wpm (23.8% WER, 125k vocab)</strong>; Metzger &amp; Chang (UCSF, 2023) added personalized voice + facial avatar.</li>
            <li><strong>Card et al. (NEJM, Aug 2024):</strong> UC Davis sustained <strong>97.5% ALS speech accuracy</strong> over 8.4 months (~32 wpm) using the participant's pre-ALS voice.</li>
            <li><strong>Wairagkar et al. (Nature 2025) &amp; Littlejohn (Nat. Neurosci. 2025):</strong> Direct neural-to-audio synthesis in <strong>10 ms</strong> (restoring pitch inflection &amp; singing; 43.75% listener WER vs. 96% unassisted) and <strong>80 ms</strong> streaming voice + text frames.</li>
            <li><strong>Kunz et al. (Cell 2025):</strong> Inner speech registers as a quieter mirror in speech motor cortex (14–33% / 26–54% WER), <em>cannot</em> decode free unprompted monologue, and supports a <strong>98.75% mental password</strong> (<code>"chittychittybangbang"</code>) to gate decoding.</li>
            <li><strong>Meta Brain2Qwerty (Nat. Neurosci. 2026):</strong> Non-invasive shielded MEG typing reached <strong>29% CER</strong> (39% WER with LLM v2), whereas wearable scalp EEG rose to <strong>67% CER</strong> (offline, active typing required).</li>
          </ul>
        </article>
        <article class="kb-card">
          <span class="kb-badge-mini">MOBILITY, VISION, PHYSICS &amp; NEUROAI</span>
          <h4>Restoring Walking, Sight, Deep Stimulation &amp; AI Scale</h4>
          <ul class="kb-list">
            <li><strong>Spinal Cord Injury Mobility &amp; BP:</strong> Lorach/Courtine/Bloch (<em>Nature</em> 2023) wireless WIMAGINE Brain–Spine bridge (300 ms loop) restored walking; <strong>ONWARD ARC-EX</strong> earned FDA De Novo (Dec 2024) + home 510(k) (Nov 2025; 90% Up-LIFT responders); ANEUVO ExaStim cleared Mar 2026; <strong>ARC-IM</strong> (<em>Nat. Med.</em> Sep 2025) stabilized severe post-SCI hypotension.</li>
            <li><strong>PRIMA Vision Restoration:</strong> Science Corp wireless subretinal microchip (<em>NEJM</em> Oct 2025 + durable <strong>36-month</strong> results Oct 2026) restored central reading vision in geographic atrophy AMD.</li>
            <li><strong>Generic sEMG HCI:</strong> CTRL-labs / Meta (<em>Nature</em> 2025) Conformer wristband decoded cursor control &amp; handwriting across brand-new users with zero per-user calibration.</li>
            <li><strong>New Physics &amp; Adaptive Therapy:</strong> Temporal Interference deep hippocampus stimulation (Violante 2023), Medtronic BrainSense Adaptive DBS (Feb 2025), Insightec staged bilateral FUS (Jul 2025), Caltech cranial-window fUS (2024–2025), wearable OPM-MEG helmets.</li>
            <li><strong>EEG Foundation Models &amp; Bio-Compute:</strong> Self-supervised cross-montage models—<strong>LaBraM</strong> (ICLR 2024), <strong>EEGPT</strong> (NeurIPS 2024), <strong>CBraMod</strong> (ICLR 2025), <strong>NeuroLM</strong>, <strong>LUNA</strong> (2025), <strong>ST-EEGFormer</strong> (ICLR 2026)—plus Cortical Labs' commercial <strong>CL1</strong> (~200,000 lab-grown human neurons on MEA).</li>
          </ul>
        </article>
      </div>
    `;
  }

  function renderChapter7() {
    const q = paperSearch.trim().toLowerCase();
    const list = LANDMARK_PAPERS.filter((p) => {
      if (paperSavedOnly && !savedPaperIds.has(p.id)) return false;
      if (activePaperEra !== "all" && p.era !== activePaperEra) return false;
      if (!q) return true;
      return `${p.year} ${p.authors} ${p.contrib} ${p.why}`.toLowerCase().includes(q);
    });

    const dsCats = ["All", "EEG", "Clinical Epilepsy", "sEMG / Multimodal", "MRI / Connectome"];
    const dq = datasetSearch.trim().toLowerCase();
    const dsList = OPEN_DATASETS.filter((d) => {
      if (activeDatasetCat !== "All" && d.cat !== activeDatasetCat) return false;
      if (!dq) return true;
      return `${d.name} ${d.cat} ${d.mod} ${d.subjects} ${d.license}`.toLowerCase().includes(dq);
    });

    return `
      <div class="kb-ch-head">
        <span class="kb-kicker">CHAPTER 07 · PRIMARY LITERATURE &amp; OPEN BENCHMARK DATASETS</span>
        <h3>Chronological Landmark Canon (1929–2026) &amp; Open Research Datasets</h3>
        <p>Open primary publications directly via DOI/PubMed, copy clean BibTeX for Overleaf/Zotero, bookmark papers to your research list, or jump straight to canonical open BCI and neuroimaging datasets.</p>
      </div>

      <div class="kb-card">
        <div class="kb-card-top">
          <div>
            <h4>Landmark Research Canon (1929–2026)</h4>
            <p class="kb-sub">Click any <strong>DOI / Source ↗</strong> link to inspect the paper or copy <strong>BibTeX</strong> in one click.</p>
          </div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            <button type="button" class="btn ${paperSavedOnly ? "btn-primary" : ""}" id="kb-paper-saved-toggle">${paperSavedOnly ? `★ Saved (${savedPaperIds.size}) · ON` : `☆ Saved (${savedPaperIds.size})`}</button>
            <button type="button" class="btn" id="kb-export-bib" title="Download saved (or all visible) papers as .bib">⬇ Export .bib</button>
            <button type="button" class="btn" id="kb-export-md" title="Download saved (or all visible) papers as Markdown notes">⬇ Export .md</button>
          </div>
        </div>

        <div class="kb-toolbar">
          <div class="kb-filter-pills">
            <button type="button" class="kb-pill ${activePaperEra === "all" ? "active" : ""}" data-paper-era="all">All (${LANDMARK_PAPERS.length})</button>
            <button type="button" class="kb-pill ${activePaperEra === "classic" ? "active" : ""}" data-paper-era="classic">Foundations (1929–2013)</button>
            <button type="button" class="kb-pill ${activePaperEra === "tools" ? "active" : ""}" data-paper-era="tools">Open Tools (2018–2020)</button>
            <button type="button" class="kb-pill ${activePaperEra === "modern" ? "active" : ""}" data-paper-era="modern">Modern Frontier (2021–2026)</button>
          </div>
          <input id="kb-paper-search" class="kb-input" type="search" placeholder="Search authors, journals, topics…" value="${esc(paperSearch)}" aria-label="Search landmark papers" />
        </div>

        <div class="kb-table-wrap">
          <table class="kb-table">
            <thead>
              <tr><th>Year</th><th>Authors &amp; Venue</th><th>Core Contribution</th><th>Why It Matters</th><th>Citation &amp; Source</th></tr>
            </thead>
            <tbody>
              ${list.length ? list.map((p) => {
                const isSaved = savedPaperIds.has(p.id);
                return `
                  <tr>
                    <td><span class="kb-year-pill">${esc(p.year)}</span></td>
                    <td><strong>${esc(p.authors)}</strong></td>
                    <td>${esc(p.contrib)}</td>
                    <td>${esc(p.why)}</td>
                    <td style="white-space:nowrap;">
                      <div class="kb-paper-acts">
                        <a class="kb-act-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">DOI / Paper ↗</a>
                        <button type="button" class="kb-act-btn" data-copy-bib="${esc(p.id)}">⎘ BibTeX</button>
                        <button type="button" class="kb-act-btn ${isSaved ? "is-saved" : ""}" data-save-paper="${esc(p.id)}">${isSaved ? "★" : "☆"}</button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join("") : `<tr><td colspan="5" class="kb-empty">No landmark papers match your current filter.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>

      <div class="kb-card">
        <div class="kb-card-top">
          <div>
            <h4>Open BCI &amp; Neuroimaging Benchmark Datasets (${dsList.length})</h4>
            <p class="kb-sub">Canonical public datasets for reproducible PhD experiments, cross-subject validation, and foundation-model benchmarking.</p>
          </div>
          <input id="kb-ds-search" class="kb-input" type="search" placeholder="Filter datasets (BIDS, EEG, sEMG, seizure…)" value="${esc(datasetSearch)}" aria-label="Search open datasets" />
        </div>

        <div class="kb-filter-pills" style="margin-bottom:0.8rem;">
          ${dsCats.map((c) => `<button type="button" class="kb-pill ${activeDatasetCat === c ? "active" : ""}" data-ds-cat="${esc(c)}">${esc(c)}</button>`).join("")}
        </div>

        <div class="kb-table-wrap">
          <table class="kb-table">
            <thead>
              <tr><th>Dataset</th><th>Category</th><th>Modalities &amp; Specs</th><th>Cohort / Scope</th><th>License &amp; Access</th></tr>
            </thead>
            <tbody>
              ${dsList.length ? dsList.map((d) => `
                <tr>
                  <td><strong>${esc(d.name)}</strong></td>
                  <td><span class="kb-gloss-cat">${esc(d.cat)}</span></td>
                  <td>${esc(d.mod)}</td>
                  <td>${esc(d.subjects)}</td>
                  <td style="white-space:nowrap;">
                    <a class="kb-act-link" href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">${esc(d.license)} ↗</a>
                  </td>
                </tr>
              `).join("") : `<tr><td colspan="5" class="kb-empty">No open datasets match "${esc(datasetSearch)}".</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderChapter8() {
    const tiers = ["All", "Tier 1", "Tier 2", "Tier 3", "Tier 4"];
    const mods = ["All", "Penetrating / Implant", "Cortical Surface / Sub-Scalp", "Ultrasound / Optical", "Wearable EEG / EMG / Rehab"];
    const q = startupSearch.trim().toLowerCase();

    const list = STARTUPS.filter((s) => {
      if (startupTier !== "All" && s.tier !== startupTier) return false;
      if (startupMod !== "All" && s.modCat !== startupMod) return false;
      if (!q) return true;
      return `${s.name} ${s.hq} ${s.tech} ${s.use} ${s.status} ${s.tier} ${s.modCat}`.toLowerCase().includes(q);
    });

    return `
      <div class="kb-ch-head">
        <span class="kb-kicker">CHAPTER 08 · 2026 NEUROTECHNOLOGY ECOSYSTEM (AS OF DECEMBER 2026)</span>
        <h3>27 Leading Neurotech Startups, Regulatory Maturity Tiers &amp; Strategic Market Patterns</h3>
        <p>By mid-2026, ~150 people worldwide had received an implantable BCI (MIT Tech Review). While capital surged across retinal, cortical, ultrasound, and optical startups, near-term U.S. clinical access is led by non-invasive, sub-scalp, and temporary (&lt;30d) systems.</p>
      </div>

      <div class="kb-two-col">
        <div class="kb-callout">
          <strong>World-First Invasive BCI Approval (Mar 13, 2026):</strong> China's NMPA granted Class III commercial market approval to <strong>Neuracle's NEO</strong> (co-developed with Tsinghua University)—a coin-sized epidural motor implant driving a pneumatic hand glove after a 32-patient cervical SCI trial.
        </div>
        <div class="kb-callout kb-callout-warn">
          <strong>Hardware Reliability Reality (Nov 2026):</strong> <strong>Synchron</strong>—whose endovascular Stentrode met its 1-year COMMAND safety endpoint in 6/6 patients (consistent decoding in 4/6) after $345M+ raised—voluntarily paused Gen-2 trials over a lead-wire performance issue, underscoring chronic in-body durability hurdles.
        </div>
      </div>

      ${diagramCard("ecosystem")}

      <div class="kb-card">
        <div class="kb-card-top">
          <div>
            <h4>Master Directory of 27 Featured Neurotechnology Startups</h4>
            <p class="kb-sub">Showing <strong>${list.length}</strong> of ${STARTUPS.length} companies. Filter by regulatory tier, sensing modality, or search any keyword.</p>
          </div>
          <input id="kb-startup-search" class="kb-input" type="search" placeholder="Search company, HQ, tech, FDA…" value="${esc(startupSearch)}" aria-label="Search 27 startups" />
        </div>

        <div class="kb-toolbar" style="margin-top:0.65rem;">
          <div class="kb-filter-pills">
            ${tiers.map((t) => `<button type="button" class="kb-pill ${startupTier === t ? "active" : ""}" data-st-tier="${esc(t)}">${esc(t)}</button>`).join("")}
          </div>
          <div class="kb-filter-pills">
            ${mods.map((m) => `<button type="button" class="kb-pill ${startupMod === m ? "active" : ""}" data-st-mod="${esc(m)}">${esc(m === "All" ? "All Modalities" : m)}</button>`).join("")}
          </div>
        </div>

        <div class="kb-startup-grid">
          ${list.length ? list.map((s) => `
            <article class="kb-startup-card">
              <div class="kb-st-head">
                <span class="kb-st-num">#${String(s.n).padStart(2, "0")}</span>
                <span class="kb-tier-tag tier-${s.tier.toLowerCase().replace(/\s+/g, "-")}">${esc(s.tier)}</span>
              </div>
              <h5>${esc(s.name)}</h5>
              <div class="kb-st-hq">${esc(s.hq)} · <span>${esc(s.modCat)}</span></div>
              <p class="kb-st-tech"><strong>Technology:</strong> ${esc(s.tech)}</p>
              <p class="kb-st-use"><strong>Target Use:</strong> ${esc(s.use)}</p>
              <p class="kb-st-status">${esc(s.status)}</p>
            </article>
          `).join("") : `<p class="kb-empty">No startups match your current filter.</p>`}
        </div>
      </div>

      <div class="kb-card">
        <h4>Five Strategic Patterns Defining the 2026 Market</h4>
        <ol class="kb-ol">
          <li><strong>Invasive Tissue Bifurcation:</strong> Penetrating high-bandwidth arrays (Neuralink, Paradromics, Blackrock, soft-polymer Axoft) advance into pivotal trials alongside non-penetrating surface films (Precision Layer 7, INBRAIN graphene, stretchable WISE leads).</li>
          <li><strong>Beyond Paralysis:</strong> Clinical targets span central vision restoration (Science PRIMA), TBI memory implants (Nia), adaptive brain-tumor bioelectronics (Coherence Neuro), and urinary/pediatric epilepsy DBS (Amber).</li>
          <li><strong>2026 Ultrasound &amp; Optical Wave:</strong> Major single-round capital flowed into non-invasive physics—Merge Labs ($252M), CoMind ($102M), Gestala ($62M + ~$45M Pre-A), Nudge, and Kernel.</li>
          <li><strong>Near-Term U.S. Clinical Revenue &amp; Payer Friction:</strong> Ceribell, Epitel, Firefly, Epiminder, Kandu, and ONWARD operate across hospitals and homes—yet private insurer denials for sub-scalp EEG prove FDA clearance does not automatically unlock reimbursement.</li>
          <li><strong>Invisible Consumer Form Factors &amp; Data Moats:</strong> NextSense earbuds, Neurable headphones, BrainCo, and OYMotion embed sensing into everyday gear backed by massive EEG training sets (Hemispheric 100k; Firefly &gt;200k).</li>
        </ol>
      </div>
    `;
  }

  function renderChapter9() {
    const q = glossarySearch.trim().toLowerCase();
    const list = GLOSSARY.filter((g) => !q || `${g.term} ${g.cat} ${g.def}`.toLowerCase().includes(q));

    return `
      <div class="kb-ch-head">
        <span class="kb-kicker">CHAPTER 09 · GLOSSARY &amp; HANDS-ON LAUNCHPAD</span>
        <h3>Plain-English Neurotech Glossary &amp; 4-Step Beginner Roadmap</h3>
        <p>Quick reference for core neuroscience, signal-processing, hardware, and regulatory terms—plus direct links into this portal's live reproducible labs.</p>
      </div>

      <div class="kb-card">
        <div class="kb-card-top">
          <div>
            <h4>Interactive Glossary (${list.length} / ${GLOSSARY.length} Terms)</h4>
            <p class="kb-sub">Filter instantly by keyword or domain (Neuroscience, Signal Processing, Hardware, Prosthetics, Clinical, Regulation).</p>
          </div>
          <input id="kb-glossary-search" class="kb-input" type="search" placeholder="Search glossary terms…" value="${esc(glossarySearch)}" aria-label="Search glossary" />
        </div>
        <div class="kb-glossary-grid">
          ${list.length ? list.map((g) => `
            <article class="kb-gloss-card">
              <div class="kb-gloss-top">
                <strong>${esc(g.term)}</strong>
                <span class="kb-gloss-cat">${esc(g.cat)}</span>
              </div>
              <p>${esc(g.def)}</p>
            </article>
          `).join("") : `<p class="kb-empty">No glossary entries match "${esc(glossarySearch)}".</p>`}
        </div>
      </div>

      <div class="kb-card">
        <h4>4-Step Hands-On Beginner Launchpad</h4>
        <div class="kb-step-grid">
          <div class="kb-step">
            <span class="kb-step-num">STEP 1</span>
            <strong>Build Anatomical &amp; Signal Literacy</strong>
            <p>Explore cortical lobes, contralateral motor mapping, and 3T clinical MRI/CT views interactively before touching raw EEG code.</p>
            <div class="kb-jump-row">
              <button type="button" class="btn" onclick="switchTab('brain')">Open Brain Explorer</button>
              <button type="button" class="btn" onclick="switchTab('eanatomy')">Open Brain e-Anatomy</button>
            </div>
          </div>
          <div class="kb-step">
            <span class="kb-step-num">STEP 2</span>
            <strong>Inspect Open Datasets &amp; Exhibits</strong>
            <p>Practice on open BIDS datasets (SeizeIT2 on OpenNeuro, TUH EEG Corpus, MOABB) and explore the multi-scale neuroscience exhibit monograph.</p>
            <div class="kb-jump-row">
              <button type="button" class="btn" onclick="switchTab('gallery')">Open Exhibits</button>
              <button type="button" class="btn" data-kb-ch="ch7">Landmark Papers</button>
            </div>
          </div>
          <div class="kb-step">
            <span class="kb-step-num">STEP 3</span>
            <strong>Run Filtering, ICA &amp; LSL Sync</strong>
            <p>Install MNE-Python or EEGLAB, apply bandpass + 50/60 Hz notch + ICA/ICLabel, and synchronize multimodal streams with Lab Streaming Layer.</p>
            <div class="kb-jump-row">
              <button type="button" class="btn" data-kb-ch="ch2">Ch. 02 BCI Pipeline</button>
              <button type="button" class="btn" data-kb-ch="ch3">Ch. 03 Sensing Stack</button>
            </div>
          </div>
          <div class="kb-step">
            <span class="kb-step-num">STEP 4</span>
            <strong>Study Ethics, Ecosystem &amp; Join Communities</strong>
            <p>Review FDA/EU AI Act pathways, HIPAA vs. GDPR, and global neurorights—and explore open communities like g.tec Spring School, PLUX/BITalino, and OpenBCI.</p>
            <div class="kb-jump-row">
              <button type="button" class="btn" data-kb-ch="ch5">Ch. 05 Regulation</button>
              <button type="button" class="btn btn-primary" data-kb-ch="ch8">Ch. 08 27 Startups</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function buildGlobalSearchResults(query) {
    const q = query.trim().toLowerCase();
    if (!q) return "";
    const hits = [];

    BRAINWAVES.forEach((w) => {
      if (`${w.name} ${w.hz} ${w.state} ${w.bci}`.toLowerCase().includes(q)) {
        hits.push({ ch: "ch1", badge: "Ch. 01 · Brainwave", title: `${w.name} (${w.hz})`, sub: w.bci });
      }
    });
    BRAIN_REGIONS.forEach((r) => {
      if (`${r.region} ${r.role} ${r.bci}`.toLowerCase().includes(q)) {
        hits.push({ ch: "ch1", badge: "Ch. 01 · Anatomy", title: r.region, sub: r.bci });
      }
    });
    SENSING_MODALITIES.forEach((m) => {
      if (`${m.name} ${m.inv} ${m.physics} ${m.trade}`.toLowerCase().includes(q)) {
        hits.push({ ch: "ch3", badge: `Ch. 03 · ${m.inv}`, title: m.name, sub: m.trade });
      }
    });
    HARDWARE_VENDORS.forEach((v) => {
      if (`${v.vendor} ${v.gear} ${v.notes}`.toLowerCase().includes(q)) {
        hits.push({ ch: "ch4", badge: "Ch. 04 · Hardware", title: v.vendor, sub: v.gear });
      }
    });
    NEURORIGHTS.forEach((n) => {
      if (`${n.jur} ${n.milestone} ${n.scope}`.toLowerCase().includes(q)) {
        hits.push({ ch: "ch5", badge: "Ch. 05 · Neurorights", title: `${n.jur}: ${n.milestone}`, sub: n.scope });
      }
    });
    LANDMARK_PAPERS.forEach((p) => {
      if (`${p.year} ${p.authors} ${p.contrib} ${p.why}`.toLowerCase().includes(q)) {
        hits.push({ ch: "ch7", badge: `Ch. 07 · Paper (${p.year})`, title: p.authors, sub: p.contrib });
      }
    });
    STARTUPS.forEach((s) => {
      if (`${s.name} ${s.hq} ${s.tech} ${s.use} ${s.status}`.toLowerCase().includes(q)) {
        hits.push({ ch: "ch8", badge: `Ch. 08 · ${s.tier}`, title: `${s.name} (${s.hq})`, sub: s.tech });
      }
    });
    GLOSSARY.forEach((g) => {
      if (`${g.term} ${g.cat} ${g.def}`.toLowerCase().includes(q)) {
        hits.push({ ch: "ch9", badge: `Ch. 09 · Glossary`, title: g.term, sub: g.def });
      }
    });
    if (window.BioScanDisorders?.catalog) {
      window.BioScanDisorders.catalog.forEach((d) => {
        const paperTxt = d.papers.map((p) => `${p.title} ${p.citation}`).join(" ");
        if (`${d.name} ${d.category} ${d.causes} ${d.precautions} ${d.achieved} ${paperTxt}`.toLowerCase().includes(q)) {
          hits.push({ ch: "ch10", badge: `Ch. 10 · Disorder (${d.maturity})`, title: d.name, sub: d.achieved });
        }
      });
    }
    if ("simulator fft lif neuron latency robotics lab riemannian labram".includes(q) || "computational neuroscience".includes(q) || "hri".includes(q)) {
      hits.push({ ch: "ch11", badge: "Ch. 11 · Live Workbench", title: "Comp. Neuro & Robotics Live Simulators", sub: "Interactive EEG/FFT Spectrum, LIF Spiking Neuron & Closed-Loop Latency Budgeter" });
    }

    const top = hits.slice(0, 12);
    return `
      <div class="kb-search-results">
        <div class="kb-sr-head">
          <span>Found <strong>${hits.length}</strong> match${hits.length === 1 ? "" : "es"} across all 11 chapters for "${esc(query)}"</span>
          <button type="button" class="btn" id="kb-clear-global">✕ Clear</button>
        </div>
        ${top.length ? `<div class="kb-sr-grid">
          ${top.map((h) => `
            <button type="button" class="kb-sr-item" data-jump-ch="${h.ch}">
              <span class="kb-badge-mini">${esc(h.badge)}</span>
              <strong>${esc(h.title)}</strong>
              <span>${esc(h.sub.slice(0, 118))}${h.sub.length > 118 ? "…" : ""}</span>
            </button>
          `).join("")}
        </div>` : `<p class="kb-empty">Try searching terms like "Mu", "RNS", "SUDEP", "PRIMA", "Neuralink", "HIPAA", "fNIRS", or "LSL".</p>`}
      </div>
    `;
  }

  function renderChapter10() {
    return `<div id="kb-disorders-mount" class="kb-body"></div>`;
  }

  function renderChapter11() {
    return `<div id="kb-compneuro-mount" class="kb-body"></div>`;
  }

  function renderChapterContent() {
    switch (activeChapter) {
      case "ch1": return renderChapter1();
      case "ch2": return renderChapter2();
      case "ch3": return renderChapter3();
      case "ch4": return renderChapter4();
      case "ch5": return renderChapter5();
      case "ch6": return renderChapter6();
      case "ch7": return renderChapter7();
      case "ch8": return renderChapter8();
      case "ch9": return renderChapter9();
      case "ch10": return renderChapter10();
      case "ch11": return renderChapter11();
      default: return renderChapter1();
    }
  }

  function renderKnowledgeBase() {
    const root = document.getElementById("kb-root");
    if (!root) return;

    const focusElId = document.activeElement?.id || "";
    const selStart = document.activeElement?.selectionStart;

    root.innerHTML = `
      <div class="kb-hero">
        <div class="kb-hero-top">
          <div>
            <span class="hero-kicker">NEUROTECHNOLOGY KNOWLEDGE BASE · 11 CHAPTERS · LIVE LABS &amp; DIAGRAMS · DEC 2026</span>
            <h2>Complete Guide to Brain–Computer Interfaces, Robotics, Comp. Neuro &amp; Clinical Solutions</h2>
            <p>Plain-English foundations united with neurological disorder dossiers, peer-reviewed DOI papers, live computational neuroscience simulators, embodied robotics latency budgets, 27 startups, and 7 Bio-Scan scientific diagrams.</p>
          </div>
          <div class="kb-hero-search">
            <input id="kb-global-search" class="kb-input kb-input-lg" type="search" placeholder="Instant search across all 11 chapters, disorders, startups, papers &amp; glossary…" value="${esc(globalSearch)}" aria-label="Search Knowledge Base" />
          </div>
        </div>

        <div class="kb-caveat-bar">
          <span><strong>Grounded Reality (Dec 2026):</strong> No permanently implanted motor/speech BCI holds full U.S. FDA PMA yet · BCIs act as functional bypasses rather than nerve-regeneration cures · Free unprompted inner monologue cannot be silently decoded.</span>
        </div>

        ${globalSearch.trim() ? buildGlobalSearchResults(globalSearch) : ""}

        <nav class="kb-ch-nav" role="tablist" aria-label="Knowledge Base Chapters">
          ${KB_CHAPTERS.map((c) => `
            <button type="button" class="kb-ch-btn ${c.id === activeChapter ? "active" : ""}" role="tab" aria-selected="${c.id === activeChapter ? "true" : "false"}" data-kb-ch="${c.id}">
              <span class="kb-ch-num">${c.num}</span>
              <span>${esc(c.label)}</span>
            </button>
          `).join("")}
        </nav>
      </div>

      <div class="kb-body" id="kb-chapter-body">
        ${renderChapterContent()}
      </div>

      <div class="kb-ch-pager">
        ${(() => {
          const idx = KB_CHAPTERS.findIndex((c) => c.id === activeChapter);
          const prev = idx > 0 ? KB_CHAPTERS[idx - 1] : null;
          const next = idx < KB_CHAPTERS.length - 1 ? KB_CHAPTERS[idx + 1] : null;
          return `
            <div>${prev ? `<button type="button" class="btn" data-kb-ch="${prev.id}">← ${prev.num} ${esc(prev.label)}</button>` : ""}</div>
            <span class="kb-pager-meta">Chapter ${KB_CHAPTERS[idx].num} of 11 · ${esc(KB_CHAPTERS[idx].label)}</span>
            <div>${next ? `<button type="button" class="btn btn-primary" data-kb-ch="${next.id}">${next.num} ${esc(next.label)} →</button>` : ""}</div>
          `;
        })()}
      </div>
    `;

    bindEvents(root);

    if (activeChapter === "ch10" && window.BioScanDisorders?.renderInto) {
      window.BioScanDisorders.renderInto(document.getElementById("kb-disorders-mount"));
    } else if (activeChapter === "ch11" && window.BioScanCompNeuro?.renderInto) {
      window.BioScanCompNeuro.renderInto(document.getElementById("kb-compneuro-mount"));
    }

    // Restore input focus smoothly while typing
    if (focusElId && focusElId.startsWith("kb-")) {
      const el = document.getElementById(focusElId);
      if (el) {
        el.focus();
        if (typeof selStart === "number" && el.setSelectionRange) {
          el.setSelectionRange(selStart, selStart);
        }
      }
    }
  }

  function bindEvents(root) {
    root.querySelectorAll("[data-kb-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeChapter = btn.dataset.kbCh;
        renderKnowledgeBase();
        const body = document.getElementById("kb-chapter-body");
        if (body) body.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    root.querySelectorAll("[data-jump-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeChapter = btn.dataset.jumpCh;
        globalSearch = "";
        renderKnowledgeBase();
        const body = document.getElementById("kb-chapter-body");
        if (body) body.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    const clearBtn = root.querySelector("#kb-clear-global");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        globalSearch = "";
        renderKnowledgeBase();
      });
    }

    const gSearch = root.querySelector("#kb-global-search");
    if (gSearch) {
      gSearch.addEventListener("input", (e) => {
        globalSearch = e.target.value;
        renderKnowledgeBase();
      });
    }

    root.querySelectorAll("[data-wave]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeWave = btn.dataset.wave;
        renderKnowledgeBase();
      });
    });

    root.querySelectorAll("[data-mod-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeModFilter = btn.dataset.modFilter;
        renderKnowledgeBase();
      });
    });

    root.querySelectorAll("[data-paper-era]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePaperEra = btn.dataset.paperEra;
        renderKnowledgeBase();
      });
    });

    const pSearch = root.querySelector("#kb-paper-search");
    if (pSearch) {
      pSearch.addEventListener("input", (e) => {
        paperSearch = e.target.value;
        renderKnowledgeBase();
      });
    }

    root.querySelector("#kb-paper-saved-toggle")?.addEventListener("click", () => {
      paperSavedOnly = !paperSavedOnly;
      renderKnowledgeBase();
    });

    root.querySelectorAll("[data-copy-bib]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const p = LANDMARK_PAPERS.find((x) => x.id === btn.dataset.copyBib);
        if (!p) return;
        try {
          await navigator.clipboard.writeText(p.bibtex);
          btn.textContent = "✓ Copied";
          setTimeout(() => { btn.textContent = "⎘ BibTeX"; }, 1600);
        } catch {
          btn.textContent = "✓ Ready";
        }
      });
    });

    root.querySelectorAll("[data-save-paper]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.dataset.savePaper;
        if (savedPaperIds.has(pid)) savedPaperIds.delete(pid);
        else savedPaperIds.add(pid);
        persistSavedPapers();
        renderKnowledgeBase();
      });
    });

    root.querySelector("#kb-export-bib")?.addEventListener("click", () => {
      const target = savedPaperIds.size
        ? LANDMARK_PAPERS.filter((p) => savedPaperIds.has(p.id))
        : LANDMARK_PAPERS;
      const content = target.map((p) => p.bibtex).join("\n\n") + "\n";
      downloadTextFile("bci_landmark_papers.bib", content);
    });

    root.querySelector("#kb-export-md")?.addEventListener("click", () => {
      const target = savedPaperIds.size
        ? LANDMARK_PAPERS.filter((p) => savedPaperIds.has(p.id))
        : LANDMARK_PAPERS;
      const lines = [
        "# BCI & Neuroscience Literature Reading List",
        "",
        ...target.map((p) => `- **${p.year} — ${p.authors}**: ${p.contrib} *(${p.why})* — [Paper](${p.url})`),
      ];
      downloadTextFile("bci_reading_list.md", lines.join("\n") + "\n", "text/markdown;charset=utf-8");
    });

    root.querySelectorAll("[data-ds-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDatasetCat = btn.dataset.dsCat;
        renderKnowledgeBase();
      });
    });

    const dsSearch = root.querySelector("#kb-ds-search");
    if (dsSearch) {
      dsSearch.addEventListener("input", (e) => {
        datasetSearch = e.target.value;
        renderKnowledgeBase();
      });
    }

    root.querySelectorAll("[data-st-tier]").forEach((btn) => {
      btn.addEventListener("click", () => {
        startupTier = btn.dataset.stTier;
        renderKnowledgeBase();
      });
    });

    root.querySelectorAll("[data-st-mod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        startupMod = btn.dataset.stMod;
        renderKnowledgeBase();
      });
    });

    const stSearch = root.querySelector("#kb-startup-search");
    if (stSearch) {
      stSearch.addEventListener("input", (e) => {
        startupSearch = e.target.value;
        renderKnowledgeBase();
      });
    }

    const glSearch = root.querySelector("#kb-glossary-search");
    if (glSearch) {
      glSearch.addEventListener("input", (e) => {
        glossarySearch = e.target.value;
        renderKnowledgeBase();
      });
    }

    root.querySelector("#kb-calc-fs")?.addEventListener("change", (e) => {
      calcFs = Number(e.target.value);
      renderKnowledgeBase();
    });
    root.querySelector("#kb-calc-win")?.addEventListener("change", (e) => {
      calcWindow = Number(e.target.value);
      renderKnowledgeBase();
    });
    root.querySelector("#kb-calc-band")?.addEventListener("change", (e) => {
      calcBand = e.target.value;
      renderKnowledgeBase();
    });

    const CODE_SNIPPETS = {
      mne_ica: `import mne\nraw = mne.io.read_raw_edf("sub01.edf", preload=True)\nraw.notch_filter([50., 60.]).filter(1., 40.)\nica = mne.preprocessing.ICA(n_components=15, random_state=42)\nica.fit(raw)  # Pair with mne-icalabel to reject EOG/ECG`,
      mne_psd: `psd = epochs.compute_psd(method="welch", fmin=8., fmax=30.)\nmu_power = psd.get_data(fmin=8., fmax=13.).mean(axis=-1)\nerd_pct = 100. * (mu_power - baseline) / baseline`,
      pylsl: `from pylsl import StreamInlet, resolve_byprop\nstreams = resolve_byprop("type", "EEG", timeout=5)\ninlet = StreamInlet(streams[0])\nsample, ts = inlet.pull_sample()  # Sub-ms aligned clock`,
    };
    root.querySelectorAll("[data-copy-snippet]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const code = CODE_SNIPPETS[btn.dataset.copySnippet];
        if (!code) return;
        try {
          await navigator.clipboard.writeText(code);
          btn.textContent = "✓ Copied";
          setTimeout(() => { btn.textContent = "⎘ Copy"; }, 1600);
        } catch {
          btn.textContent = "✓ Ready";
        }
      });
    });

    root.querySelectorAll("[data-kb-zoom]").forEach((el) => {
      const open = () => {
        const d = KB_DIAGRAMS[el.dataset.kbZoom];
        if (d) openKbLightbox(d.src, d.title);
      };
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  window.openKbChapter = (chId) => {
    if (KB_CHAPTERS.some((c) => c.id === chId)) {
      activeChapter = chId;
      globalSearch = "";
      renderKnowledgeBase();
    }
  };

  document.addEventListener("DOMContentLoaded", renderKnowledgeBase);
})();
