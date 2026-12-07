#!/usr/bin/env python
"""Photographic HD Restoration, Deduplication & Categorization Pipeline for the Neuroscience Gallery.

Processes all 63 uploaded neuroscience exhibit photographs across 6 curated categories:
  1. Automatically scores duplicate/multi-angle sets via Laplacian sharpness (and prefers
     glare-free matte panels over glass-reflection shots), pruning 10 duplicates cleanly.
  2. Preserves 100% of real text, microscopy fibers, and specimen details via detail-safe
     Full-HD Lanczos upscaling (1920px long edge), chroma-only denoising, adaptive glare/haze
     recovery, multi-scale local clarity, and edge-aware micro-sharpening.
  3. Outputs Full-HD downloadable JPEGs (95% quality, 4:4:4 chroma), fast gallery thumbnails,
     and `gallery_manifest.json` with detailed scientific descriptions for every exhibit.
"""

from __future__ import annotations

import json
from dataclasses import dataclass
from pathlib import Path
from typing import Dict, List, Tuple

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter, ImageOps
from scipy.ndimage import gaussian_filter, laplace

PORTAL_DIR = Path(__file__).resolve().parent.parent
OUT_ROOT = PORTAL_DIR / "static" / "assets" / "gallery"
HD_DIR = OUT_ROOT / "hd"
THUMB_DIR = OUT_ROOT / "thumbs"
UPLOAD_DIR = Path(
    r"C:\Users\ravid\.gemini\antigravity\brain\699a2d0e-0d47-478c-a794-018c36198cc5\.user_uploaded"
)

CATEGORIES = [
    {
        "id": "anatomy-specimens",
        "title": "Brain Anatomy, Structure & Real Specimens",
        "subtitle": "Major cortical lobes, gray/white matter & CSF architecture, preserved human brain & spinal cord specimen, and individual brain uniqueness.",
        "accent": "#ec4899",
    },
    {
        "id": "neurons-signaling",
        "title": "Neurons, Synapses & Neural Signaling",
        "subtitle": "Real Humboldt squid giant axon specimens, neuron anatomy, electrical action potentials, synaptic chemistry, glial cells, and myelinated conduction speed.",
        "accent": "#38bdf8",
    },
    {
        "id": "connectome-imaging",
        "title": "Connectome, Pathways & Neuroimaging",
        "subtitle": "Sagittal MRI pathway maps, Diffusion Tensor Imaging (DTI) white-matter sculptures, Brainbow confocal microscopy, and multi-pathway routing.",
        "accent": "#a855f7",
    },
    {
        "id": "motor-touch",
        "title": "Touch, Motor Control & Sensorimotor Loops",
        "subtitle": "Tactile sensitivity, contralateral motor wiring, dopamine execution, Supplementary Motor Area (SMA) planning, and cerebellar predictive cancellation.",
        "accent": "#10b981",
    },
    {
        "id": "perception-memory",
        "title": "Vision, Perception, Memory & Language",
        "subtitle": "Ventral/dorsal visual streams, Stroop conflict & ACC, thalamic relay, Fusiform Face Area, hippocampal memory (Patient H.M.), McGurk speech, and split-brain hemispheres.",
        "accent": "#f59e0b",
    },
    {
        "id": "emotion-lifespan",
        "title": "Emotion, Fear, Lifespan & Neuroethics",
        "subtitle": "Fast amygdala fear shortcuts, fight-or-flight physiology, universal facial expressions, brain aging from ages 0 to 90, neuroplasticity, and neuroethics.",
        "accent": "#f43f5e",
    },
]


@dataclass
class ExhibitSpec:
    slug: str
    title: str
    category: str
    summary: str
    detailed_description: str
    bci_link: str
    candidates: List[str]
    preset: str = "dark_exhibit"   # "dark_exhibit" | "bright_gallery" | "sculpture_macro"
    prefer_first: bool = False     # True when first candidate is unambiguously superior framing/glare-free


EXHIBIT_SPECS: List[ExhibitSpec] = [
    # =========================================================================
    # 1. BRAIN ANATOMY, STRUCTURE & REAL SPECIMENS (7 exhibits)
    # =========================================================================
    ExhibitSpec(
        slug="what-is-the-brain-lobes-mural",
        title="What Is the Brain? — Major Anatomical Lobes",
        category="anatomy-specimens",
        summary="Color-coded lateral wall mural mapping Frontal, Parietal, Temporal, and Occipital lobes alongside the Cerebellum, Brain Stem, and Spinal Cord.",
        detailed_description=(
            "A bold, color-coded anatomical diagram illustrating the major macroscopic divisions of the human central nervous system: "
            "the Frontal Lobe (pink, executive planning & motor output), Parietal Lobe (yellow, spatial integration & somatosensation), "
            "Temporal Lobe (cyan, auditory processing, memory & affect), Occipital Lobe (violet, primary visual cortex), "
            "Cerebellum (green, movement smoothness & timing), Brain Stem (orange, autonomic relay), and Spinal Cord (gray, motor/sensory conduit)."
        ),
        bci_link="Directly mirrors the 11 cortical & subcortical targets in our Interactive Brain Anatomy Atlas",
        candidates=["media_1796522213833_1b6e5f11.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="explore-brains-basic-structure",
        title="Explore the Brain's Basic Structure (Gray Matter, White Matter & CSF)",
        category="anatomy-specimens",
        summary="Axial MRI layout detailing outer gray matter (neuron cell bodies), inner white matter (axonal wiring), and central cerebrospinal fluid ventricles.",
        detailed_description=(
            "Explains how Magnetic Resonance Imaging (MRI) reveals the brain's three fundamental tissue compartments: "
            "(1) Gray Matter along the folded cortical surface where neuronal cell bodies perform active computation and thought processing; "
            "(2) White Matter deeper inside composed of long myelinated axonal cables that route signals across regions; and "
            "(3) Cerebrospinal Fluid (CSF) filling the central ventricles and surrounding the cortex to cushion impacts, clear metabolic waste, and circulate signaling molecules."
        ),
        bci_link="Tissue conductivity boundaries (brain/CSF/skull/scalp) define our sLORETA BEM head model in Project 2",
        candidates=["media_1796522213798_8a2be063.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="preserved-human-brain-spinal-cord",
        title="Preserved Real Human Brain and Spinal Cord Specimen",
        category="anatomy-specimens",
        summary="Full-length glass display housing an intact preserved human brain connected continuously to its descending spinal cord and nerve roots.",
        detailed_description=(
            "An authentic anatomical specimen showcasing the continuous physical architecture of the human central nervous system—from the convoluted "
            "cerebral hemispheres (~3 lbs / 1.4 kg average weight) and cerebellum through the brainstem down the full length of the spinal cord "
            "and cauda equina nerve roots that carry motor commands to limbs and return sensory feedback to the cortex."
        ),
        bci_link="Illustrates the physical corticospinal pathway bypassed or assisted by closed-loop neuroprosthetic BCIs",
        candidates=["media_1796522203475_ce47e442.jpg", "media_1796522213856_133cbb21.jpg"],
        preset="sculpture_macro",
        prefer_first=True,
    ),
    ExhibitSpec(
        slug="no-two-brains-are-alike",
        title="No Two Brains Are Alike (Similar Looking, Yet Unique)",
        category="anatomy-specimens",
        summary="Triptych gallery wall exploring why structurally similar human brains harbor uniquely individual synaptic wiring and cognitive fingerprints.",
        detailed_description=(
            "Presents three core neuroscientific principles—'Similar Looking', 'Yet Unique', and 'A Challenging Puzzle': although healthy human brains "
            "share the same macroscopic lobes and gyri, every person's thoughts, memories, habits, and skills physically sculpt distinct micro-scale "
            "connectivity patterns, making each individual's neural signature as unique as a fingerprint."
        ),
        bci_link="Explains both Cross-Subject (LOSO) domain shift in Project 1 and why neural biometric privacy matters in Project 4",
        candidates=["media_1796522203481_22c807f1.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="you-use-100-percent-of-your-brain",
        title="You Use 100% of Your Brain",
        category="anatomy-specimens",
        summary="Debunks the '10% brain myth' using fMRI evidence: representing just 2% of body weight, the brain consumes roughly 20% of total metabolic energy.",
        detailed_description=(
            "Three exhibit panels ('Hard Working', 'Ever Changing', 'Still Mysterious') explain how functional MRI (fMRI) blood-flow mapping proves "
            "that humans actively recruit virtually 100% of their brain over the course of a day. Despite accounting for only ~2% of body mass, "
            "the brain demands ~20% of resting metabolic energy as neural circuits continuously reorganize around new experiences."
        ),
        bci_link="Contextualizes rich multi-band resting-state background EEG present across all cortical electrodes",
        candidates=["media_1796522203541_4a8b3ee2.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="brain-is-a-24-hour-processor",
        title="Your Brain Is a 24-Hour Processor",
        category="anatomy-specimens",
        summary="Translucent cortical graphic highlighting the continuous gather → synthesize → trigger-action computational loop running non-stop.",
        detailed_description=(
            "Visualizes the brain as a massively parallel, always-on biological processor with illuminated cortical hubs. Every waking and sleeping moment, "
            "distributed networks swiftly gather incoming multimodal sensory streams, synthesize them with internal memory and goals, and trigger coordinated "
            "behavioral or autonomic outputs."
        ),
        bci_link="Mirrors the real-time ingest → filter → source-project → decode loop in our LSL pipeline (Project 2)",
        candidates=["media_1796522187395_9b69e680.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="neural-climb-cortical-gyri",
        title="Neural Climb — Sculpted Cortical Gyri Gallery Entrance",
        category="anatomy-specimens",
        summary="Larger-than-life glossy cortical folds and sulci framing the immersive walk-through neural network gallery.",
        detailed_description=(
            "Architectural close-up of oversized three-dimensional rose-red gyri and teal sulcal valleys lining the entrance to the interactive "
            "Neural Climb tunnel, illustrating how intense cortical folding dramatically increases surface area inside the skull to pack ~86 billion neurons."
        ),
        bci_link="Cortical surface folding (gyral crowns vs. sulcal banks) governs radial vs. tangential dipole orientation in EEG/sLORETA",
        candidates=["media_1796522203540_267d997a.jpg"],
        preset="bright_gallery",
    ),

    # =========================================================================
    # 2. NEURONS, SYNAPSES & NEURAL SIGNALING (8 exhibits)
    # =========================================================================
    ExhibitSpec(
        slug="see-a-real-neuron-squid-giant-axon",
        title="See a Real Neuron — Humboldt Squid Stellate Ganglion & Giant Axon",
        category="neurons-signaling",
        summary="Preserved biological specimen of a Humboldt squid giant axon (~1,000× thicker than a human neuron), pivotal to discovering action potential biophysics.",
        detailed_description=(
            "Displays an authentic dissected stellate ganglion and giant axon bundle from a Humboldt squid mounted inside an optical glass tank with a built-in "
            "magnifying lens and anatomical schematic below. Because squid giant axons are roughly a thousand times wider than typical human axons (supporting "
            "rapid jet-propulsion escape reflexes), neurophysiologists could insert intracellular electrodes directly into them to derive the Hodgkin–Huxley equations of neural firing."
        ),
        bci_link="Action potential ion-channel biophysics discovered in squid giant axons underpin every neural recording technology",
        candidates=["media_1796522203490_ab85e3d5.jpg", "media_1796522203510_b1606d6b.jpg"],
        preset="sculpture_macro",
    ),
    ExhibitSpec(
        slug="squid-giant-axon-macro",
        title="Humboldt Squid Giant Axon (Magnified Specimen Macro)",
        category="neurons-signaling",
        summary="Close-up view through the optical magnifier showing the golden-yellow branching giant nerve fiber pinned across its preservation chamber.",
        detailed_description=(
            "Macro photograph peering directly through the exhibit's circular magnifying lens onto the preserved squid nerve bundle and fine branching axonal "
            "filaments held taut by micro-pins, making individual macroscopic nerve architecture visible to the unaided human eye."
        ),
        bci_link="Tangible micro-to-macro bridge between single-axon physiology and population-level EEG/EMG decoding",
        candidates=[
            "media_1796522203496_e360b6a2.jpg",
            "media_1796522203494_2f784120.jpg",
            "media_1796522203498_74b41ce5.jpg",
        ],
        preset="sculpture_macro",
        prefer_first=True,
    ),
    ExhibitSpec(
        slug="neurons-great-communicators",
        title="Neurons Are Great Communicators",
        category="neurons-signaling",
        summary="Full-wall anatomical neuron sculpture detailing Dendrites (input), Cell Body (integration), Myelinated Axon (conduction), and Axon Terminals (output).",
        detailed_description=(
            "An expansive sculpted wall relief of a prototypical multipolar neuron showing every functional compartment: tree-like Dendrites receiving "
            "chemical inputs from neighboring cells, the Cell Body (soma) summing incoming electrical potentials, the segmented myelinated Axon conducting "
            "rapid pulses, and branching Axon Terminals relaying messages across synapses to downstream neurons."
        ),
        bci_link="Synchronized post-synaptic potentials across aligned pyramidal dendrites produce the scalp voltages recorded by EEG",
        candidates=["media_1796522134893_65301ba9.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="your-brain-is-well-connected",
        title="Your Brain Is Well Connected (Synaptogenesis: Birth → Age 14)",
        category="neurons-signaling",
        summary="Backlit dual display contrasting cortical synaptic density at Birth, Age 3, and Age 14 alongside a glowing whole-body nervous system map.",
        detailed_description=(
            "Illustrates explosive early synaptogenesis—by age three, a child's brain forms roughly one thousand trillion synaptic connections—followed by "
            "experience-driven pruning into adolescence (Age 14) and adulthood, where adults retain roughly half as many synapses as toddlers while preserving "
            "lifelong capacity to forge new neural pathways whenever learning new skills."
        ),
        bci_link="Visualizes the central-to-peripheral nervous system continuum connecting cortical EEG to forearm sEMG (Project 3)",
        candidates=["media_1796522134891_ba139f2c.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="electricity-and-chemistry",
        title="Your Brain Runs on Electricity & Thinking Requires Chemistry",
        category="neurons-signaling",
        summary="Side-by-side glowing panels explaining intra-cellular electrical action potentials and inter-cellular synaptic vesicles & neurotransmitter receptors.",
        detailed_description=(
            "Breaks down electrochemical neural transmission into two tightly coupled phases: (Left) charged ion fluxes across the cell membrane trigger an "
            "all-or-none electrical 'action potential' wave racing from soma to axon terminals; (Right) arrival at the terminal releases chemical neurotransmitters "
            "stored in synaptic vesicles that bind to specialized post-synaptic receptors to excite ('go') or inhibit ('stop') the next neuron."
        ),
        bci_link="Explains why EEG measures fast millisecond electrical synchrony while autonomic/affective states reflect neuromodulatory chemistry",
        candidates=["media_1796522134891_ec521c87.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="neurons-not-only-brain-cells",
        title="Neurons Are Not The Only Brain Cells (Glia, Vasculature & Self Reflected)",
        category="neurons-signaling",
        summary="Highlights glial support cells and cerebral blood vessels (outnumbering or matching neurons) beside the illuminated 'Self Reflected' neural plate.",
        detailed_description=(
            "Draws attention to the non-neuronal ecosystem essential for brain computation: dense vascular capillary networks delivering oxygen and glucose, "
            "and glial cells forming structural scaffolding, nourishing active neurons, and clearing cellular debris. Notes that functional brain scans "
            "(such as fMRI and fNIRS) infer neural firing indirectly by tracking blood-flow and glial metabolic changes, paired with the 'Self Reflected' cortical micro-etching."
        ),
        bci_link="Clarifies the physical difference between direct electrical EEG recording and indirect vascular fMRI/fNIRS imaging",
        candidates=["media_1796522135447_f80d9460.jpg", "media_1796522134890_77806144.jpg"],
        preset="dark_exhibit",
        prefer_first=True,
    ),
    ExhibitSpec(
        slug="painful-lesson-signaling-speed",
        title="A Painful Lesson in Signaling Speed & Myelin",
        category="neurons-signaling",
        summary="Demonstrates why stubbing your toe registers impact (~1/100 s via thick myelinated fibers) noticeably before slower unmyelinated pain arrives.",
        detailed_description=(
            "Pairs a glowing orange spinal-to-toe conduction pathway diagram with an interactive 'Test Your Neural Speed' kiosk and a myelin sheath schematic. "
            "Explains that thick, fatty myelin insulation accelerates neural impulse velocity down the body's longest axons (~10 ms spine-to-toe), whereas thinner "
            "unmyelinated nociceptive fibers lag behind—and notes how demyelinating diseases like multiple sclerosis disrupt rapid motor signaling."
        ),
        bci_link="Biological benchmark behind our <50 ms real-time closed-loop sLORETA + ONNX Runtime latency SLA (Project 2)",
        candidates=["media_1796522135454_edf5548e.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="how-does-it-work-send-a-signal",
        title="How Does It Work? — Send a Signal Interactive Mural",
        category="neurons-signaling",
        summary="Vibrant illustrated head profile with an illuminated touchscreen cortex demonstrating rapid signal propagation across interconnected brain cells.",
        detailed_description=(
            "An interactive mixed-media wall mural featuring an anatomical profile housing a glowing cyan cortical touchscreen ('SEND A SIGNAL — Touch to start') "
            "surrounded by playful visual metaphors of speech, lightbulbs, mechanical gears, and sensory streams, showing how activating one hub triggers "
            "cascading network propagation across the brain."
        ),
        bci_link="Accessible visual metaphor for how localized cortical motor imagery spreads into measurable network dynamics",
        candidates=["media_1796522203539_52c61212.jpg", "media_1796522203544_8cc34e7a.jpg"],
        preset="bright_gallery",
    ),

    # =========================================================================
    # 3. CONNECTOME, PATHWAYS & NEUROIMAGING (7 exhibits)
    # =========================================================================
    ExhibitSpec(
        slug="trace-your-brains-pathways",
        title="Trace Your Brain's Pathways (Full Sagittal MRI Circuit Map)",
        category="connectome-imaging",
        summary="Crisp sagittal MRI overlay tracing Vision (yellow), Fear (green), and Touch/Motor (magenta) loops across 10 key cortical and subcortical hubs.",
        detailed_description=(
            "High-clarity anatomical sagittal MRI diagram overlaid with three color-coded neural highways: "
            "(1) Vision Pathway (yellow: Eyes → Thalamus → Visual Cortex); "
            "(2) Fear Pathway (green: Sensory input → Thalamus → Amygdala, Hippocampus & Prefrontal Cortex); and "
            "(3) Touch/Motor Pathway (magenta: Touch Receptors → Spinal Cord → Medulla → Thalamus → Sensory Cortex → Motor Cortex → Cerebellum → Motor Neurons)."
        ),
        bci_link="Master blueprint connecting our Motor Imagery (P1), sLORETA Motor ROI (P2), Grasp (P3), and Affective Stress (P4) suites",
        candidates=["media_1796522203561_16f6bd20.jpg", "media_1796522134895_7cbe757e.jpg"],
        preset="dark_exhibit",
        prefer_first=True,
    ),
    ExhibitSpec(
        slug="neurons-are-connected-connectome",
        title="Neurons Are Connected — The Human Connectome",
        category="connectome-imaging",
        summary="Illuminated Human Connectome Project diffusion MRI tractography visualizations mapping whole-brain white-matter wiring.",
        detailed_description=(
            "Showcases high-resolution structural connectome reconstructions generated via advanced diffusion MRI techniques. Explains that no neuron operates "
            "in isolation: mapping the complete 'connectome' of axonal pathways across the brain parallels the ambition of the Human Genome Project and unlocks "
            "what shapes individual cognition, behavior, and neurological health."
        ),
        bci_link="Motivates multi-ROI cortical source connectivity rather than isolated single-electrode EEG features",
        candidates=["media_1796522134895_ae7494b0.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="neural-microscopy-brainbow-wall",
        title="Neural Microscopy & Brainbow Imaging Wall",
        category="connectome-imaging",
        summary="16-panel illuminated gallery uniting fluorescence microscopy, Brainbow multi-color neuronal tracing, axonal tracts, and axial PET/fMRI brain scans.",
        detailed_description=(
            "A breathtaking 4×4 matrix of real scientific neuroimaging datasets spanning multiple spatial scales—from glowing fluorescent astrocytes, "
            "rainbow-tagged 'Brainbow' cortical neurons, and 3D confocal tissue volumes to whole-brain axial metabolic PET/fMRI activity maps—illustrating "
            "how modern optical and magnetic imaging visualize both structure and function."
        ),
        bci_link="Highlights multi-scale neuroimaging complementary to high-temporal-resolution EEG/sLORETA decoding",
        candidates=["media_1796522134904_2b747f00.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="how-is-your-brain-wired-dtisculpture",
        title="How Is Your Brain Wired? — 3D DTI White-Matter Sculpture",
        category="connectome-imaging",
        summary="Centerpiece pedestal displaying a 3D-printed Diffusion Tensor Imaging (DTI) sculpture of real white-matter tracts from a 40-year-old human brain.",
        detailed_description=(
            "Full installation view of the physical 3D-printed white-matter fiber sculpture derived from Diffusion Tensor Imaging (DTI) MRI data—which tracks "
            "anisotropic water diffusion along myelinated axon bundles. The curved interpretive plaque explains how intersecting hubs coordinate vision, fear, "
            "touch, and movement across the brain's global network."
        ),
        bci_link="Tactile 3D visualization of the real anatomical fiber tracts linking our 12 bilateral motor ROIs in Project 2",
        candidates=["media_1796522134906_d5d841a3.jpg"],
        preset="sculpture_macro",
    ),
    ExhibitSpec(
        slug="white-matter-connectome-closeup",
        title="3D White-Matter Connectome Sculpture (Macro Close-Up)",
        category="connectome-imaging",
        summary="Intricate macro view of the 3D-printed DTI axonal fiber bundles fanning out toward the cortical ribbon.",
        detailed_description=(
            "High-detail close-up inside the acrylic cylinder highlighting hundreds of delicately sculpted white-matter fiber bundles—including the corona radiata, "
            "corpus callosum arches, and long-range association tracts radiating outward toward every lobe of the cerebral cortex."
        ),
        bci_link="Demonstrates dense structural inter-hemispheric & fronto-parietal wiring behind coordinated hand grasping (Project 3)",
        candidates=["media_1796522134925_d9fbad98.jpg"],
        preset="sculpture_macro",
    ),
    ExhibitSpec(
        slug="multi-pathway-decision-making",
        title="Multi-Pathway Decision Making",
        category="connectome-imaging",
        summary="Glowing neural routing diagram showing how everyday decisions combine parallel signals across sensory, emotional, and motor circuits.",
        detailed_description=(
            "An illuminated head silhouette overlaid with intersecting yellow, teal, and magenta pathway nodes illustrating that 'Each decision you make "
            "combines information from many brain pathways'—never relying on a single isolated module, but instead synthesizing sensory inputs, memory, "
            "affective valence, and motor readiness simultaneously."
        ),
        bci_link="Directly motivates cross-modal attention fusion over EEG + EMG (Project 3) and EEG + EDA/PPG (Project 4)",
        candidates=["media_1796522134926_27f224b2.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="which-brain-pathways-active",
        title="Which Brain Pathways Are Active? (DTI Tractography Doorway)",
        category="connectome-imaging",
        summary="Full-height rainbow white-matter tractography graphic showing Attention, Vision, Hearing, Fear, Motion, and Decision-Making working together.",
        detailed_description=(
            "Uses a striking multi-colored diffusion tractography backdrop to trace the real-time cascade of brain pathways triggered by spotting an overhead "
            "hazard (a precariously hanging piano): visual perception, fear appraisal, risk evaluation, and motor planning to walk around or beneath it—all "
            "unfolding within fractions of a second."
        ),
        bci_link="Real-world example of simultaneous affective (stress/fear) & motor-planning neural state decoding",
        candidates=["media_1796522135105_c24467f1.jpg"],
        preset="bright_gallery",
    ),

    # =========================================================================
    # 4. TOUCH, MOTOR CONTROL & SENSORIMOTOR LOOPS (5 exhibits)
    # =========================================================================
    ExhibitSpec(
        slug="touch-motor-pathway-sensitivity",
        title="Touch / Motor Pathway — Test Your Sensitivity & Touch and Go",
        category="motor-touch",
        summary="Interactive two-point tactile discrimination board comparing dense fingertip mechanoreceptors (100× denser than the back) to palm sensitivity.",
        detailed_description=(
            "Combines six illuminated tactile test squares with an anatomical sensorimotor loop graphic ('Touch and Go'). Explains how skin receptors encode "
            "pressure, temperature, and pain, routing via the Thalamus to the Sensory Cortex, which immediately informs the adjacent Motor Cortex, Basal Ganglia, "
            "and Cerebellum to issue precise muscle commands—highlighting why fingertips command enormous cortical representation."
        ),
        bci_link="Directly parallels closed-loop sensory-motor dexterous hand control & 20-DOF synergy decoding (Project 3)",
        candidates=["media_1796522187343_dbaa437b.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="get-a-move-on-dopamine-motor",
        title="Get a Move On — Contralateral Motor Wiring & Dopamine",
        category="motor-touch",
        summary="Touch/Motor Pathway panel explaining control vs. execution motor regions, Parkinson's dopamine signaling, and contralateral left/right body wiring.",
        detailed_description=(
            "Highlights two cornerstone facts of human motor neuroscience: (1) initiating smooth motion requires tight cooperation between motor control and "
            "execution circuits mediated by the neurotransmitter dopamine (illustrated by Parkinson's disease when dopamine production declines); and "
            "(2) contralateral cortical organization—the right hemisphere controls the left side of the body, and the left hemisphere controls the right."
        ),
        bci_link="Exact neurophysiological basis of contralateral C3/C4 ERD/ERS decoded in Projects 1 & 2",
        candidates=["media_1796522203544_40c96dab.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="the-past-is-always-present-sma",
        title="The Past Is Always Present — SMA, Premotor & Primary Motor Cortex",
        category="motor-touch",
        summary="Explains how the Supplementary Motor Area (SMA) links past movement memories to motor planning, highlighting M1, SMA & Premotor cortex.",
        detailed_description=(
            "Features a color-coded cortical diagram distinguishing Primary Motor Cortex (yellow), Supplementary Motor Area (red), and Premotor Cortex (orange). "
            "Explains that everyday actions—like holding a spoon—draw on learned motor programs stored in SMA circuits, and notes how studying apraxia "
            "(an SMA coordination disorder) revealed the bridge between motor planning and physical execution."
        ),
        bci_link="Maps directly to our Premotor, SMA & Primary Motor sLORETA cortical ROIs in Project 2 & synergy planning in Project 3",
        candidates=["media_1796522187443_7bb7ddb3.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="you-cant-surprise-yourself-cerebellum",
        title="You Can't Surprise Yourself — Cerebellar Predictive Cancellation",
        category="motor-touch",
        summary="Explains why you cannot tickle yourself: the cerebellum anticipates the sensory outcome of self-planned finger movements and cancels surprise.",
        detailed_description=(
            "Part of the Touch/Motor Pathway gallery featuring a translucent whole-body silhouette highlighting the Cerebellum at the posterior base of the brain. "
            "Illustrates internal forward models ('efference copy'): because your brain plans your own movements in advance, the cerebellum predicts the exact "
            "tactile sensation of your wiggling fingers and attenuates the resulting ticklish surprise."
        ),
        bci_link="Biological inspiration for predictive smooth PD trajectory control in closed-loop prosthetic grasping (Project 3)",
        candidates=["media_1796522203546_65e7930e.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="simple-actions-are-complex",
        title="Simple Actions Are Complex (Sensorimotor Coordination)",
        category="motor-touch",
        summary="Illustrates the immense computational coordination hidden behind 'simple' tasks like catching a ball, climbing a ladder, or learning to walk.",
        detailed_description=(
            "Placed beside an everyday home-painting ladder scene, this plaque explains how seemingly effortless interactions—like catching a tossed ball—require "
            "simultaneously estimating object size, velocity, and trajectory while dynamically adjusting whole-body balance, arm posture, and millisecond grasp timing."
        ),
        bci_link="Explains why low-dimensional PCA / Robust PCA hand synergies dramatically simplify real-time robotic control (Project 3)",
        candidates=["media_1796522187448_49db26c1.jpg"],
        preset="bright_gallery",
    ),

    # =========================================================================
    # 5. VISION, PERCEPTION, MEMORY & LANGUAGE (13 exhibits)
    # =========================================================================
    ExhibitSpec(
        slug="seeing-is-not-simple-visual-streams",
        title="Seeing Is Not Simple — Primary Visual Cortex ('What' & 'Where' Streams)",
        category="perception-memory",
        summary="Vision Pathway tower mapping binocular crossover to Primary Visual Cortex and bifurcation into ventral ('what') and dorsal ('where') streams.",
        detailed_description=(
            "Curved two-panel Vision Pathway installation with a glowing cortical tract overlay showing how visual input crosses hemispheres to the Primary Visual "
            "Cortex (occipital pole), which parses basic light and dark before splitting into two parallel routes: the Ventral ('What') pathway analyzing color, "
            "shape, and identity, and the Dorsal ('Where') pathway tracking spatial location and motion."
        ),
        bci_link="Dorsal visuomotor parietal stream guides hand preshaping & aperture during reach-to-grasp tasks (Project 3)",
        candidates=["media_1796522187385_856e2f5b.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="cope-with-conflict-stroop-acc",
        title="Your Brain Must Cope With Conflict — Confuse Your Vision (Stroop & ACC)",
        category="perception-memory",
        summary="Classic Stroop color-word interference challenge paired with an Anterior Cingulate Cortex (ACC) conflict-monitoring diagram.",
        detailed_description=(
            "Dual Vision Pathway exhibit featuring a timed Stroop test (Column A: congruent color words vs. Column B: incongruent ink colors) alongside a medial "
            "brain illustration highlighting the Anterior Cingulate Cortex (ACC). Explains how the ACC resolves competing automatic reading impulses against "
            "deliberate color-naming goals, measurably slowing reaction times under cognitive conflict."
        ),
        bci_link="Cognitive conflict & error-related negativity (ERN) in ACC/FCz are key biomarkers for adaptive & stress-aware BCIs",
        candidates=["media_1796522187412_c5af968c.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="seeing-stars-neuron-misfire",
        title="Seeing Stars Is a Neuron Misfire (Visual Phosphenes)",
        category="perception-memory",
        summary="Explains why a bump to the head produces flashes of light: mechanical shock randomly excites visual pathway neurons interpreted as starry sparks.",
        detailed_description=(
            "Part of the Vision Pathway series featuring a glowing occipital cortex heat highlight on a translucent human figure. Clarifies that 'seeing stars' "
            "after hitting your head is a biological short-circuit—mechanical acceleration depolarizes neurons along the occipital visual cortex randomly, and "
            "the brain faithfully decodes any firing in that area as flashes of light (phosphenes)."
        ),
        bci_link="Demonstrates labeled-line cortical coding—the exact principle exploited by cortical visual prostheses & stimulation BCIs",
        candidates=["media_1796522187415_7a1b0e1a.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="senses-rely-on-relay-system",
        title="Your Senses Rely on a Relay System (Thalamus & ACC)",
        category="perception-memory",
        summary="Medial brain diagram illustrating how the Thalamus routes sensory data to the Anterior Cingulate Cortex (ACC) and explains the thermal grill illusion.",
        detailed_description=(
            "Highlights the Thalamus (central sensory relay hub) and Anterior Cingulate Cortex (ACC, linking nociception to emotional distress). Explains the "
            "striking thermal grill illusion: touching interlaced warm and cool bars simultaneously causes a 'traffic jam' in thalamic and ACC integration, "
            "producing an intense illusory burning sensation without actual tissue damage."
        ),
        bci_link="Illustrates subcortical-to-cortical sensory gating that shapes evoked potentials in EEG",
        candidates=["media_1796522187363_3aab884d.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="you-look-so-familiar-ffa-pareidolia",
        title="You Look So Familiar... (Fusiform Face Area & Pareidolia)",
        category="perception-memory",
        summary="Playful gallery of everyday 'faces' (zipper pocket, mushroom, wood knots, gadget) illustrating the Fusiform Face Area (FFA) and prosopagnosia.",
        detailed_description=(
            "Explains specialized facial configuration processing in the Fusiform Face Area (FFA) on the ventral temporal surface—so finely tuned to detect "
            "eye-nose-mouth geometry that we effortlessly perceive faces in inanimate objects (pareidolia). Notes that studying prosopagnosia ('face blindness') "
            "allowed neuroscientists to localize the FFA precisely."
        ),
        bci_link="Classic N170 face-evoked potential recorded over ventral temporal/occipitotemporal EEG sites",
        candidates=["media_1796522187328_c819272d.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="brain-builds-big-picture-perception",
        title="Your Brain Builds the Big Picture (Multisensory Spatial Integration)",
        category="perception-memory",
        summary="Vertical five-pillar cognitive sign highlighting how binaural timing/volume cues and cross-modal integration construct our spatial world.",
        detailed_description=(
            "Highlights the Perception pillar beneath Language, Memory, Attention, and Emotion, explaining how the auditory brain computes subtle interaural "
            "volume and arrival-time differences to localize sound sources—and how combining vision with hearing recruits nonlinear multisensory integration "
            "beyond a simple sum of two isolated pathways."
        ),
        bci_link="Supports why attention-based multimodal fusion outperforms isolated single-modality decoders (Projects 3 & 4)",
        candidates=["media_1796522187492_403d7dd7.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="brain-mapmaker-and-lasting-memory",
        title="Your Brain Is a Mapmaker & Make a Lasting Memory (Hippocampus & H.M.)",
        category="perception-memory",
        summary="Dual cafe-themed exhibit exploring hippocampal spatial maps (London taxi drivers), synaptic rehearsal, amnesia patient H.M., and sleep consolidation.",
        detailed_description=(
            "Two companion plaques set against a warm café backdrop: (Left) 'Your Brain Is a Mapmaker' explains how the hippocampus encodes landmarks, distances, "
            "and mental maps—visibly enlarged in experienced London cab drivers; (Right) 'Make a Lasting Memory' details how repeated neuronal co-firing strengthens "
            "pathways, cites landmark amnesia patient H.M. (unable to form new memories past ~20–30 seconds), and highlights deep sleep's role in memory consolidation."
        ),
        bci_link="Connects hippocampal theta-gamma memory dynamics & sleep EEG biomarkers to cognitive state monitoring",
        candidates=["media_1796522187473_4e81496f.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="multitasking-is-a-myth",
        title="Multitasking Is a Myth (Prefrontal Cortex Spotlight of Attention)",
        category="perception-memory",
        summary="Warm wood-panel display highlighting the Prefrontal Cortex and why 'multitasking' is actually costly rapid task-switching.",
        detailed_description=(
            "Features a highlighted blue Prefrontal Cortex brain diagram explaining that human attention operates like a single spotlight: attempting to juggle "
            "multiple demanding tasks simultaneously forces rapid context-switching that degrades accuracy, efficiency, and long-term prefrontal focus—contrasted "
            "with young children's deep single-threaded absorption."
        ),
        bci_link="Frontal theta / alpha workload metrics quantify cognitive task-switching & attention load in passive BCIs",
        candidates=["media_1796522187483_09a6d51d.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="two-halves-make-a-whole",
        title="Two Halves Make A Whole (Hemispheric Specialization & Split-Brain)",
        category="perception-memory",
        summary="Explains inter-hemispheric collaboration and classic split-brain discoveries: left-hemisphere grammar/vocabulary vs. right-hemisphere prosody.",
        detailed_description=(
            "Details how most complex activities recruit both cerebral hemispheres cooperatively while distributing specialized sub-tasks—such as left-hemisphere "
            "syntax and naming paired with right-hemisphere emotional tone. Summarizes pioneering 'split-brain' epilepsy surgery studies demonstrating that "
            "severing the corpus callosum can allow a patient to use an object skillfully while remaining unable to name it verbally."
        ),
        bci_link="Directly illuminates hemispheric asymmetry exploited by both C3/C4 Motor Imagery (P1) and F4/F3 Affective FAA (P4)",
        candidates=["media_1796522162569_7eac2f24.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="how-do-you-hear-words-mcgurk",
        title="How Do You Hear Words? — Mix Sound and Sight (McGurk Effect)",
        category="perception-memory",
        summary="Interactive sliding-screen McGurk Effect station demonstrating how visual lip movements reshape heard speech, plus aphasia insights.",
        detailed_description=(
            "Invites visitors to listen to an identical repeating phoneme ('ba') while sliding a viewing panel to reveal mismatched lip movements—causing the "
            "brain to perceive an entirely different syllable (the McGurk audio-visual illusion). Companion text notes how both hemispheres bind sound to mouth "
            "kinematics while left-hemisphere language networks specialize in lexical decoding, illuminated by aphasia research."
        ),
        bci_link="Demonstrates tight temporal-frontal audio-visual integration relevant to speech & auditory-attention BCIs",
        candidates=["media_1796522162560_7c84ea20.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="your-brain-leaps-over-gaps",
        title="Your Brain Leaps Over Gaps (Top-Down vs. Bottom-Up Processing)",
        category="perception-memory",
        summary="Contrasts expectation-driven top-down shortcuts against bottom-up sensory analysis using the ambiguous Rat/Man perceptual figure.",
        detailed_description=(
            "Illustrates predictive processing: rather than rebuilding reality strictly pixel-by-pixel ('bottom-up processing'), the brain continually leverages "
            "prior experience to fill gaps rapidly ('top-down processing'). While this cognitive shortcut saves precious time, the classic Rat/Man line drawing "
            "proves how top-down priors can bias ambiguous perception."
        ),
        bci_link="Conceptually parallels shortcut reliance in deep neural decoders—audited and mitigated in Project 4",
        candidates=["media_1796522162549_30c8d324.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="listen-and-look-attention-mural",
        title="Listen & Look — Auditory & Visual Attention Mural",
        category="perception-memory",
        summary="Playful black-and-white mural framing two cognitive plaques: the tension-inducing Shepard-tone auditory illusion and visual salience.",
        detailed_description=(
            "Two deep-indigo plaques mounted over an intricate monochrome wall illustration: (Left) 'LISTEN' describes the endless-climbing Shepard-tone illusion "
            "whose layered octaves keep alerting circuits perpetually on edge; (Right) 'LOOK' explains how visual focus is steered both by low-level color/luminance "
            "contrast and high-level personal semantic meaning."
        ),
        bci_link="Explains bottom-up vs. top-down attention mechanisms tracked via P300 & alpha-suppression EEG markers",
        candidates=["media_1796522134901_4932dedf.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="mindfulness-repetition-mural",
        title="Mindfulness, Repetition & Iconographic Storytelling Mural",
        category="perception-memory",
        summary="Close-up of the maximalist black-and-white mural and artist statement exploring mindfulness, visual repetition, and hidden-pattern discovery.",
        detailed_description=(
            "Captures the layered monochrome linework and accompanying exhibition plaque describing how repeating graphic motifs engage mindfulness, visual "
            "pattern recognition, and figure-ground exploration across dense, story-rich compositions."
        ),
        bci_link="Connects visual pattern parsing & mindfulness states to occipital-parietal alpha coherence",
        candidates=["media_1796522135107_fe08ba9c.jpg"],
        preset="bright_gallery",
    ),

    # =========================================================================
    # 6. EMOTION, FEAR, LIFESPAN & NEUROETHICS (13 exhibits)
    # =========================================================================
    ExhibitSpec(
        slug="afraid-think-twice-amygdala",
        title="Afraid? Think Twice — Fast Amygdala Shortcut vs. Slow Cortex",
        category="emotion-lifespan",
        summary="Traces dual threat routes from the Thalamus: a rapid survival shortcut straight to the Amygdala vs. slower appraisal via Cortex & Hippocampus.",
        detailed_description=(
            "Glowing translucent brain diagram labeling the Thalamus and Amygdala alongside a misty woodland backdrop. Explains Joseph LeDoux's classic "
            "dual-pathway fear circuit: sudden startling stimuli zip from the thalamus directly to the amygdala to trigger instant defensive reflexes, while a "
            "longer secondary loop through sensory cortex and hippocampus checks memory (e.g., recognizing a sudden shadow as your own dog) to calm the response."
        ),
        bci_link="Subcortical-cortical fear dynamics drive acute stress EEG + EDA skin conductance responses modeled in Project 4",
        candidates=["media_1796522203520_734cbc4f.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="are-you-a-thrill-seeker-amygdala",
        title="Are You a Thrill Seeker? — Amygdala Fear & Reward Hub",
        category="emotion-lifespan",
        summary="Roller-coaster and whole-body neural exhibit showing how the Amygdala bridges fear arousal and dopamine reward pathways.",
        detailed_description=(
            "Combines thrilling amusement-park imagery with an anatomical translucent body showing the Amygdala linking brain and autonomic nerves. Explains "
            "that because the amygdala sits at the intersection of fear and reward circuits, experiencing high arousal inside a safe context (like a roller coaster "
            "or suspenseful film) lets reward signals outweigh the impulse to flee."
        ),
        bci_link="Explains why high-arousal states can have either positive or negative valence—requiring 2D valence/arousal decoding (DEAP)",
        candidates=["media_1796522187191_48f8e3ce.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="run-for-your-life-fight-or-flight",
        title="Run For Your Life — Fight-or-Flight Sympathetic Surge",
        category="emotion-lifespan",
        summary="Full-height translucent body display showing how perceived threat triggers adrenal hormones, racing heart (PPG), rapid breathing, and tense muscles.",
        detailed_description=(
            "Illuminates the heart, lungs, and sympathetic autonomic nerve cascade activated during acute threat: brain alarm circuits stimulate adrenal glands "
            "to release adrenaline, rapidly elevating heart rate, accelerating respiration, tensing skeletal muscles, and mobilizing energy for immediate "
            "fight-or-flight action."
        ),
        bci_link="Exact physiological basis of elevated PPG heart rate & sympathetic EDA phasic SCR fused with EEG in Project 4",
        candidates=["media_1796522187428_d375ca8f.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="five-pillars-attention-emotion",
        title="Attention · Language · Memory · Perception · Emotion",
        category="emotion-lifespan",
        summary="Illuminated five-pillar cognitive display paired with an interactive tactile affective slider console (Nervous/Relaxed, Happy/Sad, Friendly/Unfriendly).",
        detailed_description=(
            "Highlights 'EMOTION' in bright yellow beneath Attention, Language, Memory, and Perception, accompanied by a foreground physical slider deck "
            "letting visitors dial continuous emotional dimensions—closely mirroring how affective computing models represent mental states along continuous "
            "valence and arousal axes."
        ),
        bci_link="Direct conceptual parallel to dimensional affective BCI modeling (SEED / DEAP / WESAD in Project 4)",
        candidates=["media_1796522162548_e606fa8b.jpg", "media_1796522162555_6394d52e.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="emotions-are-universal",
        title="Emotions Are Universal — Read The Faces",
        category="emotion-lifespan",
        summary="28-portrait cross-cultural interactive facial emotion wall demonstrating distributed brain and bodily signatures of core human emotions.",
        detailed_description=(
            "Displays 28 diverse facial portraits alongside an interactive 'Read the Faces' prompt. Explains that core human emotions are experienced universally "
            "across cultures and recruit distributed whole-brain networks plus body-wide chemical and autonomic changes—rather than living inside a single isolated "
            "'happy' or 'sad' spot—even though cultural display rules vary."
        ),
        bci_link="Supports multimodal central (EEG) + peripheral (EDA/PPG) affect decoding over localized single-channel heuristics",
        candidates=["media_1796522162536_7345d532.jpg", "media_1796522162545_5bd7ff0a.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="actions-speak-loudly-biomotion",
        title="Actions Speak Loudly — Biological Motion & Amygdala",
        category="emotion-lifespan",
        summary="Theatrical point-light kinematic walker stage showing how the amygdala infers emotion and social intent purely from posture and gait.",
        detailed_description=(
            "A red-curtained projection stage displaying an animated skeletal point-light walker beside an interpretive plaque highlighting the Amygdala. "
            "Demonstrates that even reduced to a handful of moving joint dots, human posture, gesture, and gait convey rich emotional and social cues "
            "that the brain decoded long before spoken language evolved."
        ),
        bci_link="Connects low-dimensional biomechanical kinematics (Project 3) with affective social perception (Project 4)",
        candidates=["media_1796522162537_b9f412d8.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="lie-to-me-microexpressions",
        title="Lie To Me — Micro-Expressions & Facial Muscle Cues",
        category="emotion-lifespan",
        summary="Interactive deception-detection booth highlighting involuntary ocular & facial EMG signatures of Fear, Contempt, Anger, and Surprise.",
        detailed_description=(
            "Two-sided interactive booth flanked by anatomical facial expression guides ('Fear: eyes widened', 'Contempt: corner of mouth raised', "
            "'Anger: lips pressed', 'Surprise: eyebrows raised') and a touchscreen deception game, demonstrating subtle involuntary facial muscle and eye movements "
            "associated with emotional concealment."
        ),
        bci_link="Highlights why involuntary ocular/facial EMG artifacts strongly confound frontal EEG unless audited via OSR (Project 4)",
        candidates=["media_1796522162510_2f5fd04f.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="changing-brain-ages-0-to-20",
        title="The Changing Brain: Ages 0 to 20",
        category="emotion-lifespan",
        summary="Curved gallery displaying axial human brain cross-sections across infancy, childhood, and adolescence as gray matter and prefrontal circuits mature.",
        detailed_description=(
            "Four illuminated acrylic brain slices tracing rapid developmental growth from ages 0 to 20. Explains that early childhood triggers explosive gray-matter "
            "expansion as millions of new synapses wire up first-time experiences, followed during adolescence by major maturation of the prefrontal lobes and "
            "hippocampus—supporting abstract reasoning, emotional regulation, and impulse control."
        ),
        bci_link="Documents structural cortical development underlying age-dependent alpha/theta EEG spectral shifts",
        candidates=["media_1796522162500_c09a81db.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="changing-brain-ages-20-to-60",
        title="The Changing Brain: Ages 20 to 60",
        category="emotion-lifespan",
        summary="Curved axial brain slice gallery across adulthood illustrating peak white-matter myelination and why synaptic complexity—not brain size—drives cognition.",
        detailed_description=(
            "Four suspended axial brain cross-sections spanning ages 20 through 60. Notes that the brain reaches maximum physical volume around age 25 yet "
            "continues strengthening white-matter connectivity for decades afterward; remaining neurons grow richer dendritic arbors in response to life experience, "
            "and cognitive ability tracks network complexity rather than gross brain volume."
        ),
        bci_link="Visualizes adult anatomical variation that motivates subject-invariant LOSO evaluation in Project 1",
        candidates=["media_1796522162489_9d4b9735.jpg", "media_1796522162523_5f2c45ab.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="changing-brain-ages-60-to-90",
        title="The Changing Brain: Ages 60 to 90",
        category="emotion-lifespan",
        summary="Axial brain cross-sections from ages 60 to 90 illustrating gradual structural remodeling alongside preserved white-matter connectivity and wisdom.",
        detailed_description=(
            "Completes the lifespan arc with four axial brain slices across later adulthood. Explains that while some synaptic speed and tissue volume gradually "
            "remodel with age, older brains often retain stronger white-matter network integration—supporting pattern synthesis, emotional stability, and lifelong "
            "knowledge retrieval."
        ),
        bci_link="Critical design context for assistive motor & neurorehabilitation BCIs serving older adult populations",
        candidates=["media_1796522162497_72f92b40.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="your-brain-under-construction",
        title="Your Brain Is Under Construction (Neuroplasticity & Injury Recovery)",
        category="emotion-lifespan",
        summary="Explains lifelong neuroplasticity, how intact regions compensate after stroke, and why even mild concussions require careful repair.",
        detailed_description=(
            "Freestanding translucent blue plaque detailing the brain's lifelong adaptability: new learning continually expands neural pathways and generates fresh "
            "neurons, while functional reorganization enables healthy cortical zones to partially take over after stroke injury—contrasted with how head trauma "
            "and concussions force prolonged structural repair."
        ),
        bci_link="Core biological principle empowering closed-loop BCI motor rehabilitation after stroke or spinal injury",
        candidates=["media_1796522162510_b1e2676c.jpg"],
        preset="bright_gallery",
    ),
    ExhibitSpec(
        slug="brain-hard-at-work-all-day",
        title="Your Brain Is Hard At Work All Day, Every Day",
        category="emotion-lifespan",
        summary="Vibrant full-frame active neuroimaging graphic celebrating nonstop spontaneous and task-driven cortical activity.",
        detailed_description=(
            "High-saturation multicolor active neuroimaging poster (credited to Laboratory of Neuro Imaging) underscoring that the living brain never switches off—even "
            "during quiet rest, default-mode and sensorimotor networks generate continuous multi-frequency oscillatory activity."
        ),
        bci_link="Explains why continuous streaming BCI decoders must separate active task intent from rich ongoing resting rhythms",
        candidates=["media_1796522162569_65143467.jpg"],
        preset="dark_exhibit",
    ),
    ExhibitSpec(
        slug="new-knowledge-raises-new-questions",
        title="New Knowledge Raises New Questions (Neuroethics & Neural Privacy)",
        category="emotion-lifespan",
        summary="Geometric blue wall installation examining neuroethics: brain-data ownership, cognitive enhancement, equitable access, and mental privacy.",
        detailed_description=(
            "Three faceted panels ('Growing Insights', 'Incredible Possibilities', 'Big Decisions') pose the defining ethical questions of modern neurotechnology: "
            "as neuroimaging and brain interfaces advance toward treating dementia, trauma, and paralysis—or decoding thoughts and feelings—who owns collected "
            "brain data, who can afford emerging neuro-therapies, and how do we protect personal cognitive privacy?"
        ),
        bci_link="Directly motivates our Trustworthy BCI pillar: shortcut auditing, de-identified HMAC-SHA256 tokens & Differential Privacy (Project 4)",
        candidates=["media_1796522187432_7f4b52d7.jpg"],
        preset="bright_gallery",
    ),
]


def sharpness_score(img: Image.Image) -> float:
    """Compute Laplacian variance sharpness metric on luminance channel."""
    gray = np.asarray(img.convert("L"), dtype=np.float32)
    return float(np.var(laplace(gray)))


def enhance_photo_hd(img: Image.Image, preset: str = "dark_exhibit", target_long_edge: int = 1920) -> Image.Image:
    """Detail-preserving Full-HD photographic restoration & museum editorial color grading.

    Strictly preserves 100% of real text, textures, and details (zero AI hallucination):
      1. High-order Lanczos HD upscaling to 1920px long edge.
      2. Chroma-only noise smoothing (cleans low-light ISO color grain while keeping
         luminance fine text and fiber edges 100% razor-sharp).
      3. Adaptive luminance haze/glare black-point recovery + gentle S-curve micro-contrast.
      4. Multi-scale local clarity boost + edge-preserving fine detail restoration.
      5. Natural editorial vibrance & subtle unsharp-mask finishing pass.
    """
    im = ImageOps.exif_transpose(img).convert("RGB")
    w, h = im.size
    long_edge = max(w, h)
    if long_edge < target_long_edge:
        scale = target_long_edge / float(long_edge)
        new_size = (int(round(w * scale)), int(round(h * scale)))
        im = im.resize(new_size, Image.Resampling.LANCZOS)

    ycbcr = np.asarray(im.convert("YCbCr"), dtype=np.float32)
    Y = ycbcr[:, :, 0] / 255.0
    Cb = gaussian_filter(ycbcr[:, :, 1], sigma=0.85)
    Cr = gaussian_filter(ycbcr[:, :, 2], sigma=0.85)

    if preset == "dark_exhibit":
        p_low, p_high = np.percentile(Y, [1.5, 99.4])
        shadow_lift = 0.04
        local_clarity = 0.24
        vibrance = 1.14
    elif preset == "sculpture_macro":
        p_low, p_high = np.percentile(Y, [1.0, 99.5])
        shadow_lift = 0.025
        local_clarity = 0.28
        vibrance = 1.12
    else:  # bright_gallery
        p_low, p_high = np.percentile(Y, [0.8, 99.5])
        shadow_lift = 0.03
        local_clarity = 0.20
        vibrance = 1.10

    denom = max(float(p_high - p_low), 0.20)
    Y_stretch = np.clip((Y - p_low) / denom, 0.0, 1.0)
    Y_norm = 0.62 * Y_stretch + 0.38 * Y

    Y_norm = np.clip(Y_norm + shadow_lift * (1.0 - Y_norm) * Y_norm * 2.5, 0.0, 1.0)
    Y_scurve = np.clip(Y_norm - 0.055 * np.sin(2.0 * np.pi * (Y_norm - 0.5)), 0.0, 1.0)

    Y_blur_wide = gaussian_filter(Y_scurve, sigma=18.0)
    Y_clarity = np.clip(Y_scurve + local_clarity * (Y_scurve - Y_blur_wide), 0.0, 1.0)

    Y_blur_fine = gaussian_filter(Y_clarity, sigma=1.1)
    detail = Y_clarity - Y_blur_fine
    mask_detail = np.clip((np.abs(detail) - 0.008) / 0.015, 0.0, 1.0)
    Y_final = np.clip(Y_clarity + 0.65 * detail * mask_detail, 0.0, 1.0)

    out_ycbcr = np.stack([Y_final * 255.0, Cb, Cr], axis=-1)
    out_im = Image.fromarray(np.clip(out_ycbcr, 0, 255).astype(np.uint8), mode="YCbCr").convert("RGB")

    out_im = ImageEnhance.Color(out_im).enhance(vibrance)
    out_im = out_im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=75, threshold=4))
    return out_im


def main() -> None:
    HD_DIR.mkdir(parents=True, exist_ok=True)
    THUMB_DIR.mkdir(parents=True, exist_ok=True)

    items_out: List[Dict] = []
    removed_duplicates: List[Dict] = []

    for spec in EXHIBIT_SPECS:
        existing = [UPLOAD_DIR / fname for fname in spec.candidates if (UPLOAD_DIR / fname).exists()]
        if not existing:
            print(f"[WARN] Missing source image(s) for {spec.slug}: {spec.candidates}")
            continue

        scored: List[Tuple[float, Path]] = []
        for p in existing:
            with Image.open(p) as im_tmp:
                im_tmp = ImageOps.exif_transpose(im_tmp)
                scored.append((sharpness_score(im_tmp), p))

        if spec.prefer_first:
            best_score, best_path = scored[0]
            dropped = scored[1:]
        else:
            scored.sort(key=lambda x: x[0], reverse=True)
            best_score, best_path = scored[0]
            dropped = scored[1:]

        for dup_score, dup_path in dropped:
            removed_duplicates.append({
                "kept": best_path.name,
                "kept_sharpness": round(best_score, 1),
                "removed": dup_path.name,
                "removed_sharpness": round(dup_score, 1),
                "exhibit": spec.title,
            })

        hd_filename = f"{spec.slug}-hd.jpg"
        thumb_filename = f"{spec.slug}-thumb.jpg"
        hd_path = HD_DIR / hd_filename
        thumb_path = THUMB_DIR / thumb_filename

        with Image.open(best_path) as raw_im:
            orig_size = ImageOps.exif_transpose(raw_im).size
            # Re-enhance if missing or if preferred source changed (e.g. trace-your-brains-pathways)
            hd_im = enhance_photo_hd(raw_im, preset=spec.preset, target_long_edge=1920)
            hd_im.save(hd_path, format="JPEG", quality=95, subsampling=0, optimize=True)

            tw, th = hd_im.size
            t_scale = 760.0 / max(tw, th)
            thumb_im = hd_im.resize((int(round(tw * t_scale)), int(round(th * t_scale))), Image.Resampling.LANCZOS)
            thumb_im.save(thumb_path, format="JPEG", quality=90, optimize=True)
            hd_size = hd_im.size

        items_out.append({
            "slug": spec.slug,
            "title": spec.title,
            "category": spec.category,
            "summary": spec.summary,
            "detailed_description": spec.detailed_description,
            "bci_link": spec.bci_link,
            "hd_url": f"/assets/gallery/hd/{hd_filename}",
            "thumb_url": f"/assets/gallery/thumbs/{thumb_filename}",
            "download_filename": hd_filename,
            "orig_resolution": f"{orig_size[0]}×{orig_size[1]}",
            "hd_resolution": f"{hd_size[0]}×{hd_size[1]}",
            "hd_size_kb": round(hd_path.stat().st_size / 1024.0, 1),
            "aspect": "landscape" if hd_size[0] >= hd_size[1] else "portrait",
        })
        print(f"  [HD OK] {spec.slug:40s} | {orig_size[0]}x{orig_size[1]} -> {hd_size[0]}x{hd_size[1]} ({round(hd_path.stat().st_size/1024.0, 1)} KB)")

    manifest = {
        "total_uploaded": sum(len(s.candidates) for s in EXHIBIT_SPECS),
        "total_unique_hd": len(items_out),
        "duplicates_removed": len(removed_duplicates),
        "duplicate_log": removed_duplicates,
        "categories": CATEGORIES,
        "items": items_out,
    }
    manifest_path = OUT_ROOT / "gallery_manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(f"\nDone! Enhanced {len(items_out)} unique HD exhibits (pruned {len(removed_duplicates)} duplicates) -> {manifest_path}")


if __name__ == "__main__":
    main()
