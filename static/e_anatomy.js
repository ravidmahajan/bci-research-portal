"use strict";

/* ============================================================================
   Brain e-Anatomy Atlas & Interactive Clinical PACS Viewer
   Inspired by IMAIOS e-Anatomy Brain Search — upgraded with photorealistic
   radiology/3D CGI renders, interactive anatomical pins, live PACS windowing,
   Latin Terminologia Anatomica search, and 1-click Full-HD download.
   ============================================================================ */

const EA_MODULES = [
  {
    id: "mod-ct-brain",
    kind: "module",
    title: "CT brain",
    subtitle: "CT",
    modality: "CT",
    pinColor: "#22c55e",
    thumbPins: [{ x: 24, y: 26 }, { x: 64, y: 58 }],
    image: "/assets/eanatomy/ct_brain.jpg",
    latin: "Tomographia computata encephali (Axial Non-Contrast)",
    plane: "Axial · Soft-Tissue Brain Window (W:80 L:40 HU)",
    tags: ["ct", "radiology", "axial", "ventricles", "basal ganglia", "calvarium", "stroke"],
    summary:
      "Axial non-contrast head computed tomography (NCCT) at the level of the basal ganglia and frontal horns of the lateral ventricles. Dense cortical bone of the calvarium appears hyperdense (bright white, >1000 HU), CSF spaces appear dark (0–15 HU), and gray–white matter differentiation distinguishes cortex, caudate head, lentiform nucleus, and internal capsule.",
    bciLink:
      "CT provides exact skull thickness and bone-conductivity geometry needed to build individualized Boundary Element Method (BEM) head models for sLORETA EEG source localization.",
    related: ["mod-mri-axial", "part-neurocranium", "part-ventricles", "part-vascular-territories"],
    landmarks: [
      { id: 1, x: 50, y: 12, name: "Frontal Bone (Calvarium)", latin: "Os frontale", note: "Hyperdense outer & inner cortical tables (~1000 HU) protecting anterior frontal poles; key factor in EEG volume conduction attenuation." },
      { id: 2, x: 43, y: 36, name: "Frontal Horn of Lateral Ventricle", latin: "Cornu frontale ventriculi lateralis", note: "Hypodense CSF-filled paired cavities separated by the thin septum pellucidum." },
      { id: 3, x: 35, y: 45, name: "Caudate Head & Lentiform Nucleus", latin: "Caput nuclei caudati et nucleus lentiformis", note: "Deep subcortical gray matter flanking the anterior and posterior limbs of the internal capsule." },
      { id: 4, x: 30, y: 55, name: "Sylvian Fissure & Insular Cortex", latin: "Sulcus lateralis (Insula)", note: "Major lateral sulcus housing middle cerebral artery (MCA) M2/M3 branches; early loss of the 'insular ribbon' signals acute ischemia." },
      { id: 5, x: 62, y: 69, name: "Choroid Plexus Calcification (Atrium)", latin: "Plexus choroideus (Glomus)", note: "Physiologic bright punctate calcifications inside the trigone/atrium of the lateral ventricles." },
    ],
  },
  {
    id: "mod-mri-axial",
    kind: "module",
    title: "MRI axial brain",
    subtitle: "MRI",
    modality: "MRI",
    pinColor: "#38bdf8",
    thumbPins: [{ x: 24, y: 28 }, { x: 66, y: 60 }],
    image: "/assets/eanatomy/mri_axial_brain.jpg",
    latin: "Resonantia magnetica encephali (Axial T2-Weighted)",
    plane: "Axial · 3.0T T2-Weighted Fast Spin Echo (FSE)",
    tags: ["mri", "t2", "axial", "radiology", "thalamus", "cortex", "csf", "basal ganglia"],
    summary:
      "High-resolution 3T axial T2-weighted MRI demonstrating bright hyperintense cerebrospinal fluid (CSF) filling cortical sulci and ventricles, crisp hypointense myelinated white matter tracts, and detailed visualization of the thalami, caudate nuclei, putamen, internal capsule, and splenium of the corpus callosum.",
    bciLink:
      "Axial T2/T1 structural MRI defines subject-specific cortical pial surfaces and cerebrospinal fluid compartments, raising cross-subject motor imagery decoding fidelity and cortical ROI alignment.",
    related: ["mod-mri-sagittal", "mod-ct-brain", "part-ventricles", "part-vascular-territories"],
    landmarks: [
      { id: 1, x: 50, y: 20, name: "Interhemispheric Fissure & Falx", latin: "Fissura longitudinalis cerebri", note: "Midline CSF-bright cleft separating left and right frontal lobes along the superior sagittal sinus." },
      { id: 2, x: 44, y: 34, name: "Frontal Horn (CSF Hyperintense)", latin: "Cornu anterius ventriculi lateralis", note: "Long T2 relaxation time makes CSF intensely bright on T2-weighted sequences." },
      { id: 3, x: 34, y: 49, name: "Putamen & Globus Pallidus", latin: "Nucleus lentiformis", note: "Darker iron-rich deep gray nuclei separated from the thalamus by the V-shaped internal capsule." },
      { id: 4, x: 45, y: 54, name: "Thalamus", latin: "Thalamus", note: "Primary sensory and motor relay hub bordering the slit-like third ventricle." },
      { id: 5, x: 50, y: 65, name: "Splenium of Corpus Callosum", latin: "Splenium corporis callosi", note: "Dense dark band of commissural myelinated fibers linking left and right parieto-occipital cortices." },
    ],
  },
  {
    id: "mod-arteriography",
    kind: "module",
    title: "Arteriography brain",
    subtitle: "Angiography",
    modality: "Angiography",
    pinColor: "#ec4899",
    thumbPins: [{ x: 24, y: 24 }, { x: 68, y: 48 }],
    image: "/assets/eanatomy/arteriography_brain.jpg",
    latin: "Angiographia digitalis substractionis (Lateral ICA DSA)",
    plane: "Lateral Projection · Digital Subtraction Angiography (DSA)",
    tags: ["angiography", "dsa", "arteriography", "vascular", "ica", "mca", "aca", "carotid"],
    summary:
      "Gold-standard lateral Digital Subtraction Angiography (DSA) following selective internal carotid artery (ICA) iodinated contrast injection. Background skull bone is digitally subtracted so the carotid siphon, pericallosal anterior cerebral artery (ACA), and Sylvian candelabra of the middle cerebral artery (MCA) stand out with sub-millimeter resolution.",
    bciLink:
      "Endovascular Stentrode BCIs navigate directly through intracranial vasculature mapped by DSA/venography to record motor cortex signals without open craniotomy.",
    related: ["mod-mra", "part-arteries", "part-blood-supply", "part-vascular-territories"],
    landmarks: [
      { id: 1, x: 45, y: 74, name: "Internal Carotid Artery (Siphon)", latin: "Arteria carotis interna (Pars cavernosa)", note: "Characteristic S-shaped cavernous and supraclinoid curve delivering anterior circulation inflow." },
      { id: 2, x: 42, y: 34, name: "Pericallosal Artery (ACA)", latin: "Arteria pericallosa", note: "Arcuate continuation of the ACA hugging the superior corpus callosum to supply medial motor foot/leg cortex." },
      { id: 3, x: 52, y: 52, name: "Middle Cerebral Artery (Sylvian Loop)", latin: "Arteria cerebri media (M2/M3)", note: "Dense fan of cortical candelabra branches ascending over the insula to perfuse lateral sensorimotor hand/face cortex." },
      { id: 4, x: 26, y: 46, name: "Callosomarginal Branch", latin: "Arteria callosomarginalis", note: "Major superior frontal branch coursing inside the cingulate sulcus." },
    ],
  },
  {
    id: "mod-mra",
    kind: "module",
    title: "MRA brain",
    subtitle: "MRI",
    modality: "MRI",
    pinColor: "#38bdf8",
    thumbPins: [{ x: 30, y: 54 }, { x: 70, y: 28 }],
    image: "/assets/eanatomy/mra_brain.jpg",
    latin: "Angiographia resonantiae magneticae (3D TOF Circle of Willis)",
    plane: "3D Maximum Intensity Projection (MIP) · Non-Contrast Time-of-Flight",
    tags: ["mra", "mri", "angiography", "vascular", "circle of willis", "basilar", "arteries"],
    summary:
      "Non-invasive 3D Time-of-Flight (TOF) Magnetic Resonance Angiography reconstructing arterial inflow without intravenous contrast. Clearly depicts the anastomotic Circle of Willis, bilateral internal carotid arteries, vertebral–basilar confluence, and M1/A1/P1 proximal cerebral trunks.",
    bciLink:
      "High-flow neurovascular coupling along M1–M3 and A1–A2 segments drives BOLD fMRI and fNIRS hemodynamic signatures used in hybrid EEG–hemodynamic BCIs.",
    related: ["mod-arteriography", "part-arteries", "part-vascular-territories", "mod-mrv"],
    landmarks: [
      { id: 1, x: 50, y: 34, name: "Anterior Communicating Complex (A1/ACom)", latin: "Arteria communicans anterior", note: "Cross-midline collateral bridge uniting left and right anterior cerebral arteries." },
      { id: 2, x: 28, y: 42, name: "Middle Cerebral Artery (M1 Segment)", latin: "Arteria cerebri media (Pars sphenoidalis)", note: "Primary lateral horizontal trunk giving rise to lenticulostriate perforators and cortical branches." },
      { id: 3, x: 40, y: 66, name: "Internal Carotid Artery Terminus", latin: "Arteria carotis interna", note: "Bifurcates into the ACA and MCA at the lateral corners of the Circle of Willis." },
      { id: 4, x: 50, y: 74, name: "Basilar Artery & Vertebral Confluence", latin: "Arteria basilaris", note: "Midline ventral brainstem trunk dividing superiorly into left and right posterior cerebral arteries (PCA)." },
    ],
  },
  {
    id: "mod-mri-sagittal",
    kind: "module",
    title: "MRI brain",
    subtitle: "MRI",
    modality: "MRI",
    pinColor: "#38bdf8",
    thumbPins: [{ x: 40, y: 24 }, { x: 66, y: 40 }],
    image: "/assets/eanatomy/mri_sagittal_brain.jpg",
    latin: "Resonantia magnetica encephali (Mid-Sagittal T1-Weighted)",
    plane: "Mid-Sagittal · 3.0T T1-Weighted MPRAGE",
    tags: ["mri", "sagittal", "t1", "corpus callosum", "cerebellum", "brainstem", "pons"],
    summary:
      "Classic mid-sagittal 3T T1-weighted MPRAGE slice revealing the C-shaped corpus callosum, cingulate gyrus, fornix, pituitary fossa, midbrain tectum, bulbous pons, medulla oblongata, cervicomedullary junction, and the finely foliated arbor vitae of the cerebellar vermis.",
    bciLink:
      "Mid-sagittal T1 MPRAGE is the canonical registration backbone for Freesurfer cortical reconstruction and MNE-Python forward-model co-registration.",
    related: ["mod-mri-axial", "mod-mri-head-neck", "part-brainstem", "part-ventricles"],
    landmarks: [
      { id: 1, x: 52, y: 36, name: "Corpus Callosum (Genu, Body, Splenium)", latin: "Corpus callosum", note: "Largest white matter commissure (~200M axons) synchronizing interhemispheric motor & cognitive processing." },
      { id: 2, x: 52, y: 23, name: "Cingulate Gyrus & Paracentral Lobule", latin: "Gyrus cinguli / Lobulus paracentralis", note: "Medial sensorimotor cortex representing contralateral lower limb/foot motor imagery (Cz electrode target)." },
      { id: 3, x: 55, y: 58, name: "Pons", latin: "Pons", note: "Ventral brainstem bulge relaying corticopontocerebellar motor planning commands." },
      { id: 4, x: 70, y: 61, name: "Cerebellar Vermis (Arbor Vitae)", latin: "Vermis cerebelli", note: "Branched white-matter tree coordinating timing, balance, and continuous predictive error correction." },
      { id: 5, x: 58, y: 80, name: "Medulla & Cervical Spinal Cord", latin: "Medulla oblongata et medulla spinalis", note: "Vital autonomic center transitioning through the foramen magnum into descending corticospinal tracts." },
    ],
  },
  {
    id: "mod-brain-illustrations",
    kind: "module",
    title: "Brain",
    subtitle: "Illustrations",
    modality: "Illustrations",
    pinColor: "#ef4444",
    thumbPins: [{ x: 24, y: 40 }, { x: 64, y: 28 }],
    image: "/assets/eanatomy/brain_ventral_3d.jpg",
    latin: "Encephalon — Facies inferior (3D Photorealistic Atlas)",
    plane: "Ventral / Inferior Base View · 3D Medical CGI",
    tags: ["illustrations", "3d", "ventral", "inferior", "cranial nerves", "chiasm", "cerebellum", "encephalon"],
    summary:
      "Photorealistic 3D medical illustration of the inferior (ventral) surface of the human brain displaying the orbital gyri of the frontal lobes, temporal poles, olfactory tracts, optic chiasm, midbrain cerebral peduncles, pons, medullary pyramids, and bilateral cerebellar hemispheres.",
    bciLink:
      "Clearly situates basal cranial nerves (CN I–XII) and ventral temporal-frontal interfaces relevant to visual/auditory evoked potential BCIs and ocular EOG artifact origin.",
    related: ["part-brain", "part-brainstem", "mod-mri-sagittal", "part-neurocranium"],
    landmarks: [
      { id: 1, x: 42, y: 24, name: "Orbital Gyri (Inferior Frontal Lobe)", latin: "Gyri orbitales", note: "Ventral prefrontal cortex resting directly above the orbital roof; prone to EOG blink contamination on Fp1/Fp2." },
      { id: 2, x: 50, y: 41, name: "Optic Chiasm", latin: "Chiasma opticum", note: "Partial decussation of nasal retinal fibers routing visual hemifields to contralateral occipital cortex." },
      { id: 3, x: 25, y: 48, name: "Temporal Pole & Parahippocampal Gyrus", latin: "Polus temporalis", note: "Ventral memory and visual-object recognition hub." },
      { id: 4, x: 50, y: 58, name: "Pons & Medullary Pyramids", latin: "Pons et pyramis medullae oblongatae", note: "Descending corticospinal motor highway carrying voluntary hand/grasp commands." },
      { id: 5, x: 68, y: 74, name: "Cerebellar Hemisphere", latin: "Hemispherium cerebelli", note: "Finely folded posterior fossa hemispheres mediating smooth closed-loop motor synergy." },
    ],
  },
  {
    id: "mod-mri-head-neck",
    kind: "module",
    title: "MRI head and neck",
    subtitle: "MRI",
    modality: "MRI",
    pinColor: "#38bdf8",
    thumbPins: [{ x: 30, y: 28 }, { x: 70, y: 74 }],
    image: "/assets/eanatomy/mri_head_neck.jpg",
    latin: "Resonantia magnetica capitis et colli (Coronal T1-Weighted)",
    plane: "Coronal · 3.0T T1-Weighted Neuro-Cervical Panorama",
    tags: ["mri", "coronal", "head and neck", "hippocampus", "spinal cord", "cervical", "brainstem"],
    summary:
      "Coronal T1-weighted MRI spanning the entire intracranial cerebrum down through the posterior fossa, craniocervical junction, cervical spinal cord, and deep neck spaces. Highlights coronal symmetry of the lateral ventricles, hippocampi, pons, medulla, and upper cervical cord.",
    bciLink:
      "Coronal neuro-cervical imaging maps the exact anatomical bridge between cortical motor areas (EEG) and descending cervical nerve roots innervating forearm muscles (sEMG).",
    related: ["mod-mri-sagittal", "part-blood-supply-spinal", "part-brainstem", "part-neurocranium"],
    landmarks: [
      { id: 1, x: 50, y: 34, name: "Bodies of Lateral Ventricles & Septum", latin: "Pars centralis ventriculi lateralis", note: "Symmetric butterfly silhouette beneath the corpus callosum." },
      { id: 2, x: 24, y: 44, name: "Lateral Temporal Cortex & Sylvian Fissure", latin: "Lobus temporalis", note: "Primary auditory & speech cortex flanking the deep Sylvian cistern." },
      { id: 3, x: 40, y: 54, name: "Hippocampal Formation", latin: "Hippocampus", note: "Curved medial temporal arch nestled beneath the temporal horn of the lateral ventricle." },
      { id: 4, x: 50, y: 66, name: "Brainstem (Pons & Medulla)", latin: "Truncus encephali", note: "Central vertical neuro-axis descending cleanly through the foramen magnum." },
      { id: 5, x: 50, y: 84, name: "Cervical Spinal Cord (C1–C4)", latin: "Medulla spinalis (Pars cervicalis)", note: "Intradural spinal cord conduit routing descending motor commands and ascending proprioceptive feedback." },
    ],
  },
  {
    id: "mod-mrv",
    kind: "module",
    title: "MR cerebral venography",
    subtitle: "MRI",
    modality: "MRI",
    pinColor: "#38bdf8",
    thumbPins: [{ x: 28, y: 30 }, { x: 64, y: 48 }],
    image: "/assets/eanatomy/mrv_brain.jpg",
    latin: "Venographia cerebralis resonantiae magneticae (3D Phase-Contrast MRV)",
    plane: "Lateral 3D MIP · Non-Contrast MR Venography",
    tags: ["mrv", "mri", "venography", "vascular", "veins", "sagittal sinus", "transverse sinus", "stentrode"],
    summary:
      "3D non-contrast Magnetic Resonance Venography mapping the cerebral venous drainage network: superior sagittal sinus arching beneath the cranial vault, deep internal cerebral veins and vein of Galen draining via the straight sinus into the torcular Herophili, and paired transverse/sigmoid sinuses continuing into the internal jugular veins.",
    bciLink:
      "The superior sagittal sinus sits directly adjacent to primary motor cortex (M1) and serves as the exact anatomical corridor for minimally invasive endovascular BCI stent-electrode arrays.",
    related: ["part-veins", "part-venous-territories", "mod-mra", "part-blood-supply"],
    landmarks: [
      { id: 1, x: 52, y: 18, name: "Superior Sagittal Sinus", latin: "Sinus sagittalis superior", note: "Midline dural venous channel collecting cortical bridging veins directly adjacent to M1 motor cortex." },
      { id: 2, x: 56, y: 46, name: "Straight Sinus & Vein of Galen", latin: "Sinus rectus / Vena magna cerebri", note: "Deep venous collector draining basal ganglia, thalami, and choroid plexuses." },
      { id: 3, x: 74, y: 58, name: "Confluence of Sinuses (Torcular)", latin: "Confluens sinuum", note: "Posterior occipital junction uniting superior sagittal, straight, and transverse sinuses." },
      { id: 4, x: 54, y: 74, name: "Transverse & Sigmoid Sinus → IJV", latin: "Sinus transversus et sigmoideus", note: "S-shaped lateral posterior fossa channels exiting the jugular foramen into the internal jugular vein." },
    ],
  },
];

const EA_PARTS = [
  {
    id: "part-neurocranium",
    kind: "part",
    title: "Neurocranium",
    subtitle: "Neurocranium",
    modality: "Osteology",
    image: "/assets/eanatomy/neurocranium.jpg",
    latin: "Neurocranium",
    plane: "3D Osteological Render · Cranial Vault & Sutures",
    tags: ["neurocranium", "skull", "bone", "sutures", "osteology", "10-20"],
    summary:
      "The protective bony cranial vault enclosing the brain, composed of eight fused bones (frontal, paired parietal, paired temporal, occipital, sphenoid, and ethmoid) joined by serrated fibrous sutures (coronal, sagittal, lambdoid, squamous).",
    bciLink:
      "External cranial landmarks (nasion, inion, preauricular points) anchor the International 10–20 EEG cap montage, while low skull electrical conductivity (~0.01 S/m) causes spatial smearing that sLORETA deconvolves.",
    related: ["mod-ct-brain", "part-brain", "mod-mri-head-neck"],
    landmarks: [
      { id: 1, x: 38, y: 24, name: "Frontal Bone", latin: "Os frontale", note: "Forms the forehead and anterior cranial fossa roof beneath Fp1/Fp2/F3/Fz/F4 electrodes." },
      { id: 2, x: 50, y: 22, name: "Coronal Suture", latin: "Sutura coronalis", note: "Fibrous joint uniting frontal and parietal bones just anterior to the central sulcus." },
      { id: 3, x: 64, y: 30, name: "Parietal Bone", latin: "Os parietale", note: "Forms the superior-lateral vault overlying primary sensorimotor (C3/Cz/C4) and parietal association areas." },
      { id: 4, x: 58, y: 56, name: "Temporal Squama & Mastoid", latin: "Os temporale", note: "Thin lateral bone housing the auditory canal and common EEG reference site (mastoids M1/M2)." },
    ],
  },
  {
    id: "part-vascular-territories",
    kind: "part",
    title: "Vascular territories of the brain",
    subtitle: "Areae vasculares encephali",
    modality: "Vascular",
    image: "/assets/eanatomy/vascular_territories.jpg",
    latin: "Areae vasculares encephali",
    plane: "Axial Color-Coded Vascular Territory Atlas",
    tags: ["vascular", "territories", "aca", "mca", "pca", "stroke", "ischemia", "perfusion"],
    summary:
      "Functional arterial perfusion map partitioning the cerebral hemispheres into distinct territories: Anterior Cerebral Artery (ACA, medial/frontal — green), Middle Cerebral Artery (MCA, broad lateral sensorimotor & language cortex — coral-red), Posterior Cerebral Artery (PCA, occipital & medial temporal — cyan), and deep perforating lenticulostriate / thalamoperforator zones (gold).",
    bciLink:
      "MCA strokes selectively impair hand/arm motor cortex while often sparing medial ACA foot cortex or ipsilesional pathways — directly guiding post-stroke BCI neuro-rehabilitation targets.",
    related: ["mod-mri-axial", "mod-arteriography", "part-arteries", "part-venous-territories"],
    landmarks: [
      { id: 1, x: 50, y: 24, name: "ACA Territory (Medial Frontal)", latin: "Area arteriae cerebri anterioris", note: "Green medial strip supplying leg/foot primary motor cortex and supplementary motor area (SMA)." },
      { id: 2, x: 26, y: 48, name: "MCA Territory (Lateral Convexity)", latin: "Area arteriae cerebri mediae", note: "Coral-red lateral zone perfusing hand/face motor strip (M1), somatosensory cortex, Broca's, and Wernicke's areas." },
      { id: 3, x: 50, y: 76, name: "PCA Territory (Occipital Visual)", latin: "Area arteriae cerebri posterioris", note: "Cyan posterior zone supplying primary visual cortex (V1) essential for SSVEP/P300 visual BCIs." },
      { id: 4, x: 43, y: 48, name: "Deep Perforator Zone (Basal Ganglia)", latin: "Arteriae centrales anterolaterales", note: "Gold central core perfused by lenticulostriate and anterior choroidal end-arteries." },
    ],
  },
  {
    id: "part-brain",
    kind: "part",
    title: "Brain",
    subtitle: "Encephalon",
    modality: "Neuroanatomy",
    image: "/assets/eanatomy/brain_encephalon.jpg",
    latin: "Encephalon",
    plane: "3D Macro-Anatomical Lateral Hemisphere Render",
    tags: ["brain", "encephalon", "cortex", "lobes", "cerebellum", "neuroanatomy"],
    summary:
      "The complete human encephalon (~1,350 g, ~86 billion neurons) comprising the left and right cerebral hemispheres (frontal, parietal, temporal, occipital, and insular lobes), diencephalon, cerebellum, and brainstem.",
    bciLink:
      "Synchronous postsynaptic potentials of ~10⁷ pyramidal neurons oriented perpendicular to cortical gyri generate the scalp EEG rhythms (delta, theta, alpha/mu, beta, gamma) decoded by noninvasive BCIs.",
    related: ["mod-brain-illustrations", "part-brainstem", "part-ventricles", "part-neurocranium"],
    landmarks: [
      { id: 1, x: 30, y: 36, name: "Frontal Lobe & Prefrontal Cortex", latin: "Lobus frontalis", note: "Executive control, working memory, speech production, and premotor movement planning." },
      { id: 2, x: 50, y: 26, name: "Central Sulcus & Primary Motor Strip", latin: "Sulcus centralis / Gyrus precentralis", note: "Primary anatomical landmark generating 8–30 Hz motor imagery ERD/ERS." },
      { id: 3, x: 68, y: 34, name: "Parietal & Occipital Lobes", latin: "Lobus parietalis et occipitalis", note: "Visuomotor integration, spatial attention, and alpha/SSVEP visual processing." },
      { id: 4, x: 46, y: 58, name: "Temporal Lobe", latin: "Lobus temporalis", note: "Auditory processing, language comprehension, and medial limbic memory circuits." },
      { id: 5, x: 64, y: 74, name: "Cerebellum", latin: "Cerebellum", note: "Contains >50% of all brain neurons; refines fine grasp timing and motor synergy." },
    ],
  },
  {
    id: "part-arteries",
    kind: "part",
    title: "Arteries of brain",
    subtitle: "Arteriae encephali",
    modality: "Vascular",
    image: "/assets/eanatomy/arteries_brain.jpg",
    latin: "Arteriae encephali",
    plane: "3D Translucent Glass Brain · Arterial Cast",
    tags: ["arteries", "vascular", "carotid", "mca", "aca", "circle of willis", "angiography"],
    summary:
      "High-pressure oxygenated arterial tree entering via paired internal carotid and vertebral arteries, anastomosing at the basal Circle of Willis, and fanning across every cortical sulcus via pial arterioles.",
    bciLink:
      "Regional arterial dilation in response to cortical neural firing drives neurovascular coupling measured by optical fNIRS and functional MRI.",
    related: ["mod-mra", "mod-arteriography", "part-vascular-territories", "part-blood-supply"],
    landmarks: [
      { id: 1, x: 46, y: 34, name: "Anterior Cerebral Artery (ACA)", latin: "Arteria cerebri anterior", note: "Curves over the corpus callosum to perfuse medial frontal and parietal cortex." },
      { id: 2, x: 54, y: 48, name: "Middle Cerebral Artery Arbor", latin: "Arteria cerebri media", note: "Largest cerebral arterial tree branching across the lateral frontal, parietal, and temporal convexities." },
      { id: 3, x: 68, y: 58, name: "Posterior Cerebral Artery (PCA)", latin: "Arteria cerebri posterior", note: "Wraps around the midbrain to supply occipital visual cortex and inferior temporal lobe." },
      { id: 4, x: 48, y: 76, name: "Vertebrobasilar & Carotid Inflow", latin: "Arteria carotis interna et vertebralis", note: "Dual-inflow trunks delivering ~750 mL/min (~15–20% of resting cardiac output) to the brain." },
    ],
  },
  {
    id: "part-bbb",
    kind: "part",
    title: "Blood-brain barrier",
    subtitle: "Claustrum hematoencephalicum",
    modality: "Microanatomy",
    image: "/assets/eanatomy/blood_brain_barrier.jpg",
    latin: "Claustrum hematoencephalicum",
    plane: "3D Cellular Neurovascular Unit Cutaway",
    tags: ["blood-brain barrier", "bbb", "astrocyte", "pericyte", "endothelium", "tight junction", "microanatomy"],
    summary:
      "Specialized semi-permeable neurovascular interface formed by non-fenestrated capillary endothelial cells sealed by claudin/occludin tight junctions, enveloped by contractile pericytes, basement membrane, and ensheathing astrocytic end-feet.",
    bciLink:
      "Maintaining BBB integrity is a primary biocompatibility requirement for chronic intracortical microelectrode implants, as micro-hemorrhage triggers glial scarring and impedance drift.",
    related: ["part-arteries", "part-blood-supply", "part-veins"],
    landmarks: [
      { id: 1, x: 34, y: 46, name: "Capillary Lumen & Erythrocytes", latin: "Lumen capillare", note: "Single-file red blood cell transit delivering O₂ and glucose while restricting neurotoxins and pathogens." },
      { id: 2, x: 48, y: 36, name: "Endothelial Tight Junctions", latin: "Zonula occludens", note: "Claudin-5 and occludin protein zippers eliminating paracellular leakage." },
      { id: 3, x: 56, y: 54, name: "Pericyte & Basement Membrane", latin: "Pericytus", note: "Contractile mural cells regulating capillary diameter, blood flow, and barrier stability." },
      { id: 4, x: 74, y: 42, name: "Astrocyte End-Feet", latin: "Astrocytus (Pediculi perivasculares)", note: "Star-shaped glial processes wrapping capillaries to couple synaptic firing to local vasodilation." },
    ],
  },
  {
    id: "part-blood-supply",
    kind: "part",
    title: "Blood supply of brain",
    subtitle: "Vasa sanguinea encephali",
    modality: "Vascular",
    image: "/assets/eanatomy/blood_supply_brain.jpg",
    latin: "Vasa sanguinea encephali",
    plane: "3D Cerebrovascular Circulation Overview",
    tags: ["blood supply", "vascular", "circulation", "perfusion", "circle of willis", "arteries", "veins"],
    summary:
      "Integrated cerebral hemodynamics combining anterior (carotid) and posterior (vertebrobasilar) arterial inflow, dense cortical capillary exchange beds, and low-resistance dural venous sinus outflow maintaining ~50 mL/100g/min cerebral blood flow.",
    bciLink:
      "Cerebrovascular autoregulation maintains constant neural metabolism; multimodal EEG + PPG systems decouple systemic cardiovascular pulses from cortical electrophysiological state.",
    related: ["part-arteries", "part-veins", "part-blood-supply-spinal", "part-bbb"],
    landmarks: [
      { id: 1, x: 36, y: 34, name: "Anterior Cortical Arterial Bed", latin: "Rami corticales anteriores", note: "High-density pial arterioles descending perpendicularly into cortical layers I–VI." },
      { id: 2, x: 52, y: 52, name: "Basal Circle of Willis Hub", latin: "Circulus arteriosus cerebri", note: "Redundant arterial ring safeguarding hemisphere perfusion against proximal stenosis." },
      { id: 3, x: 64, y: 40, name: "Parieto-Occipital Collateral Network", latin: "Anastomoses leptomeningeae", note: "Borderzone watershed collaterals linking ACA, MCA, and PCA territories." },
    ],
  },
  {
    id: "part-ventricles",
    kind: "part",
    title: "Ventricles of the brain",
    subtitle: "Ventriculi cerebri",
    modality: "Neuroanatomy",
    image: "/assets/eanatomy/ventricles_brain.jpg",
    latin: "Ventriculi cerebri",
    plane: "3D Translucent Brain · CSF Ventricular Cast",
    tags: ["ventricles", "csf", "lateral ventricle", "aqueduct", "fourth ventricle", "hydrocephalus"],
    summary:
      "Interconnected cerebrospinal fluid (CSF) cavities suspended deep inside the brain: paired C-shaped lateral ventricles (frontal, occipital, and temporal horns), interventricular foramina of Monro, midline third ventricle, narrow cerebral aqueduct of Sylvius, and diamond-shaped fourth ventricle.",
    bciLink:
      "CSF has ~5× higher electrical conductivity (~1.65 S/m) than brain parenchyma; accurate ventricular + subarachnoid CSF modeling sharpens EEG inverse-source estimation.",
    related: ["mod-mri-axial", "mod-ct-brain", "mod-mri-sagittal", "part-brainstem"],
    landmarks: [
      { id: 1, x: 36, y: 38, name: "Frontal Horn & Body (Lateral Ventricle)", latin: "Ventriculus lateralis", note: "C-shaped paired chambers housing CSF-producing choroid plexus." },
      { id: 2, x: 46, y: 54, name: "Temporal Horn", latin: "Cornu temporale", note: "Inferior arch curving forward directly above the hippocampus and amygdala." },
      { id: 3, x: 52, y: 48, name: "Third Ventricle & Foramen of Monro", latin: "Ventriculus tertius", note: "Narrow diencephalic midline cavity nestled between left and right thalami." },
      { id: 4, x: 58, y: 66, name: "Cerebral Aqueduct & Fourth Ventricle", latin: "Aqueductus mesencephali / Ventriculus quartus", note: "Midbrain conduit opening into the tent-shaped fourth ventricle between pons and cerebellum." },
    ],
  },
  {
    id: "part-blood-supply-spinal",
    kind: "part",
    title: "Blood supply of brain and spinal cord",
    subtitle: "Vasa sanguinea cerebrospinalia",
    modality: "Vascular",
    image: "/assets/eanatomy/blood_supply_brain_spinal.jpg",
    latin: "Vasa sanguinea cerebrospinalia",
    plane: "3D Neuro-Axis Arterial & Venous Angiogram Render",
    tags: ["spinal cord", "blood supply", "vascular", "anterior spinal artery", "vertebral", "cervical"],
    summary:
      "Continuous craniospinal vascular network uniting intracranial cerebral arteries/venous sinuses with the longitudinal anterior spinal artery, paired posterior spinal arteries, segmental radiculomedullary feeders, and epidural Batson venous plexus.",
    bciLink:
      "Spinal cord ischemia or trauma interrupts descending motor commands below the lesion while preserving intact cortical motor rhythms — the core clinical indication for brain-controlled neuroprosthetics.",
    related: ["mod-mri-head-neck", "part-blood-supply", "part-brainstem", "part-ascending-tracts"],
    landmarks: [
      { id: 1, x: 48, y: 26, name: "Intracranial Arterial & Sinus Vault", latin: "Vasa encephali", note: "Dual red arterial cortical tree paired with blue dural venous sinus drainage." },
      { id: 2, x: 50, y: 48, name: "Vertebrobasilar Junction", latin: "Arteriae vertebrales", note: "Paired vertebral arteries ascending through cervical transverse foramina to supply brainstem and cord." },
      { id: 3, x: 50, y: 68, name: "Anterior Spinal Artery", latin: "Arteria spinalis anterior", note: "Single midline artery perfusing the anterior two-thirds of the spinal cord (motor horn & corticospinal tract)." },
      { id: 4, x: 53, y: 82, name: "Spinal Venous Plexus", latin: "Plexus venosus vertebralis", note: "Valveless longitudinal veins draining thoracic and cervical cord segments." },
    ],
  },
  {
    id: "part-venous-territories",
    kind: "part",
    title: "Brain venous vascular territories",
    subtitle: "Areae vasculares venosi encephali",
    modality: "Vascular",
    image: "/assets/eanatomy/venous_territories.jpg",
    latin: "Areae vasculares venosi encephali",
    plane: "3D Cortical & Deep Venous Drainage Territories",
    tags: ["venous", "territories", "veins", "mrv", "sinuses", "trolard", "labbe", "vascular"],
    summary:
      "Anatomical drainage territories of the superficial and deep cerebral veins: superior anastomotic vein of Trolard draining superior-lateral cortex into the superior sagittal sinus, inferior vein of Labbé draining lateral temporal cortex into the transverse sinus, and deep internal cerebral veins draining basal ganglia and thalami.",
    bciLink:
      "Unlike arterial stroke zones, venous drainage territories cross arterial boundaries and guide safe surgical placement of ECoG grids and endovascular Stentrode leads.",
    related: ["mod-mrv", "part-veins", "part-vascular-territories"],
    landmarks: [
      { id: 1, x: 50, y: 20, name: "Superior Sagittal Drainage Zone", latin: "Territorium sinus sagittalis superioris", note: "Collects superior frontal, motor, and parietal bridging veins including the vein of Trolard." },
      { id: 2, x: 44, y: 50, name: "Superficial Middle Cerebral / Labbé Zone", latin: "Vena anastomotica inferior (Labbé)", note: "Drains lateral temporal and inferior parietal lobes toward the transverse sinus." },
      { id: 3, x: 56, y: 46, name: "Deep Galenic Venous Territory", latin: "Territorium venae magnae cerebri", note: "Drains bilateral thalami, striata, and periventricular white matter via the straight sinus." },
    ],
  },
  {
    id: "part-brainstem",
    kind: "part",
    title: "Brainstem",
    subtitle: "Truncus encephali",
    modality: "Neuroanatomy",
    image: "/assets/eanatomy/brainstem.jpg",
    latin: "Truncus encephali",
    plane: "3D Isolated Brainstem & Diencephalic Relay Render",
    tags: ["brainstem", "midbrain", "pons", "medulla", "thalamus", "autonomic", "cranial nerves"],
    summary:
      "Compact, evolutionarily conserved stalk uniting the cerebral hemispheres and spinal cord, organized rostral-to-caudal into the midbrain (mesencephalon), pons, and medulla oblongata. Houses cranial nerve nuclei III–XII, reticular activating arousal circuits, and cardiorespiratory centers.",
    bciLink:
      "In locked-in syndrome (ventral pontine stroke), descending motor fibers in the pons are disrupted while cortical EEG cognition remains intact — enabling communication BCIs.",
    related: ["part-ascending-tracts", "mod-mri-sagittal", "mod-brain-illustrations", "part-ventricles"],
    landmarks: [
      { id: 1, x: 50, y: 22, name: "Thalamus (Diencephalic Cap)", latin: "Thalamus", note: "Paired ovoid relay nuclei gating nearly all ascending sensory inputs to the neocortex." },
      { id: 2, x: 50, y: 38, name: "Midbrain (Cerebral Peduncles)", latin: "Mesencephalon", note: "Carries descending corticospinal tracts, substantia nigra dopamine cells, and ocular motor nuclei." },
      { id: 3, x: 50, y: 54, name: "Pons", latin: "Pons", note: "Broad transverse pontocerebellar bridge linking motor cortex to cerebellar hemispheres." },
      { id: 4, x: 50, y: 76, name: "Medulla Oblongata", latin: "Medulla oblongata", note: "Site of pyramidal decussation where ~85–90% of motor fibers cross to control contralateral limbs." },
    ],
  },
  {
    id: "part-veins",
    kind: "part",
    title: "Veins of brain",
    subtitle: "Venae encephali",
    modality: "Vascular",
    image: "/assets/eanatomy/veins_brain.jpg",
    latin: "Venae encephali",
    plane: "3D Translucent Glass Brain · Dural Venous Sinuses",
    tags: ["veins", "sinuses", "vascular", "venography", "mrv", "jugular", "sagittal sinus"],
    summary:
      "Valveless, thin-walled cerebral veins divided into superficial cortical veins, deep subependymal/internal cerebral veins, and rigid endothelial-lined dural venous sinuses channeling deoxygenated blood and resorbed CSF out through the internal jugular veins.",
    bciLink:
      "Superficial cortical veins emit susceptibility-weighted MRI phase shifts and represent prime vascular landmarks during subdural ECoG and intravascular BCI implantation.",
    related: ["mod-mrv", "part-venous-territories", "part-arteries", "part-blood-supply"],
    landmarks: [
      { id: 1, x: 50, y: 18, name: "Superior Sagittal Sinus", latin: "Sinus sagittalis superior", note: "Largest midline dural sinus running within the superior attached border of the falx cerebri." },
      { id: 2, x: 42, y: 38, name: "Superior Cortical Bridging Veins", latin: "Venae superiores cerebri", note: "Traverse the subarachnoid space to empty into the superior sagittal sinus." },
      { id: 3, x: 58, y: 48, name: "Internal Cerebral Veins & Straight Sinus", latin: "Venae internae cerebri / Sinus rectus", note: "Drain deep diencephalic structures posteriorly along the tentorial apex." },
      { id: 4, x: 64, y: 74, name: "Transverse & Sigmoid Sinuses", latin: "Sinus transversus et sigmoideus", note: "Paired posterior channels funneling intracranial venous outflow into the internal jugular bulbs." },
    ],
  },
  {
    id: "part-ascending-tracts",
    kind: "part",
    title: "Ascending tracts from brain stem",
    subtitle: "Tractus ascendentes trunci encephali",
    modality: "White Matter",
    image: "/assets/eanatomy/ascending_tracts.jpg",
    latin: "Tractus ascendentes trunci encephali",
    plane: "3D Tractography Cutaway · Brainstem Sensory Pathways",
    tags: ["ascending tracts", "white matter", "medial lemniscus", "spinothalamic", "somatosensory", "brainstem", "tracts"],
    summary:
      "Longitudinal white-matter projection bundles carrying proprioception, fine touch, vibration, pain, and temperature upward through the medulla, pons, and midbrain to the ventral posterolateral (VPL) thalamus and primary somatosensory cortex (S1): Dorsal Column–Medial Lemniscus, Anterolateral Spinothalamic Tract, and Spinocerebellar Pathways.",
    bciLink:
      "Closed-loop bidirectional prosthetics aim to restore these ascending proprioceptive & tactile pathways via sensory feedback so users can 'feel' object grasp force.",
    related: ["part-brainstem", "part-blood-supply-spinal", "mod-mri-sagittal"],
    landmarks: [
      { id: 1, x: 44, y: 26, name: "VPL / VPM Thalamic Termination", latin: "Nucleus ventralis posterolateralis", note: "Final subcortical synapse before thalamocortical radiations fan to somatosensory cortex (S1)." },
      { id: 2, x: 48, y: 44, name: "Medial Lemniscus", latin: "Lemniscus medialis", note: "Bright golden ascending ribbon conveying fine touch, two-point discrimination, and joint proprioception." },
      { id: 3, x: 58, y: 54, name: "Spinothalamic (Anterolateral) Tract", latin: "Tractus spinothalamicus", note: "Lateral ascending cyan pathway transmitting pain, temperature, and crude touch sensations." },
      { id: 4, x: 50, y: 76, name: "Internal Arcuate Decussation", latin: "Decussatio lemniscorum", note: "Lower medullary crossing where gracile/cuneate fibers project contralaterally toward the opposite hemisphere." },
    ],
  },
];

const EA_BRIEFS = [
  {
    id: "brief-pacs-viewer",
    title: "Interactive PACS Windowing & Multi-Planar Brain Atlases",
    date: "May 2026",
    category: "Clinical Atlas Feature",
    image: "/assets/eanatomy/mri_axial_brain.jpg",
    relatedId: "mod-mri-axial",
    excerpt:
      "How dynamic Brightness/Contrast windowing, radiology inversion, and toggleable Terminologia Anatomica pins bridge radiology training and BCI source localization.",
    body: [
      "Modern neuroanatomy learning requires far more than static textbook plates. Clinical radiologists continuously sweep Window Width (W) and Window Level (L) to highlight subtle gray–white differentiation on non-contrast CT (W:80 L:40 HU) or isolate hyperintense CSF on 3T T2-weighted MRI.",
      "Every module and anatomical part in this Brain e-Anatomy section opens inside an interactive clinical PACS viewer featuring real-time Brightness, Contrast, Zoom, and Radiology Invert controls alongside clickable Latin Terminologia Anatomica landmarks.",
      "For BCI engineers, inspecting axial, sagittal, and coronal MRI alongside vascular and ventricular casts makes forward-model physics tangible: you can directly see the skull bone thickness, CSF layers, and cortical gyral folding that govern sLORETA scalp-to-cortex projection.",
    ],
    takeaways: [
      "Use Invert mode in the PACS viewer to spot subtle sulcal effacement and fine arterial arborizations.",
      "Search by either English ('Ventricles') or Latin ('Ventriculi cerebri') to filter modules and anatomical parts simultaneously.",
      "Jump directly between CT, MRI, Angiography, and 3D anatomical casts via the cross-linked pills inside the viewer.",
    ],
  },
  {
    id: "brief-ct-vs-mri",
    title: "3T MRI vs. Non-Contrast CT: Reading Brain Anatomy in Clinical Practice",
    date: "Apr 2026",
    category: "Neuroimaging Guide",
    image: "/assets/eanatomy/ct_brain.jpg",
    relatedId: "mod-ct-brain",
    excerpt:
      "A side-by-side practical guide to Hounsfield density on CT versus T1/T2 relaxation contrast on MRI for rapid localization of hemorrhage, ischemia, and deep nuclei.",
    body: [
      "Non-contrast CT remains the frontline emergency modality because acquisition completes in seconds and acute intracranial hemorrhage, skull fractures, and calcifications shine brightly against soft parenchyma.",
      "Magnetic Resonance Imaging (3.0T) trades scan speed for unmatched soft-tissue contrast: T1-weighted MPRAGE cleanly separates bright myelinated white matter from gray cortex and dark CSF, while T2-weighted FSE makes CSF and edema intensely bright.",
      "Comparing our CT brain, MRI axial brain, and MRI sagittal brain modules side-by-side builds rapid cross-modal spatial intuition across the basal ganglia, internal capsule, corpus callosum, and brainstem.",
    ],
    takeaways: [
      "CT excels at dense bone (Neurocranium) and acute blood; MRI excels at soft tissue, white-matter tracts, and posterior fossa anatomy.",
      "T1 = Fat/White Matter bright, CSF dark (best for structural anatomy & Freesurfer). T2 = CSF/Water bright (best for pathology).",
      "Both modalities inform subject-specific EEG/MEG head-model geometry.",
    ],
  },
  {
    id: "brief-data-aug",
    title: "Data Augmentation for Deep Learning on 3D Brain MRI & Cortical Segmentation",
    date: "Mar 2026",
    category: "AI for Neuroimaging",
    image: "/assets/eanatomy/mri_sagittal_brain.jpg",
    relatedId: "mod-mri-sagittal",
    excerpt:
      "Why anatomically plausible bias-field, elastic deformation, and Rician noise augmentations unlock cross-scanner generalization in neuroimaging AI.",
    body: [
      "Clinical neuroimaging datasets are notoriously heterogeneous across 1.5T vs. 3T field strengths, vendor pulse sequences, and head-coil shading. Naive computer-vision flips can violate hemispheric language/motor lateralization if applied indiscriminately.",
      "Domain-specific augmentations — smooth B1 bias-field scaling, modest 3D elastic diffeomorphisms, k-space motion ghosts, and contrast gamma shifts — force convolutional and Transformer models to learn invariant neuroanatomy rather than scanner shortcuts.",
      "This mirrors modern trustworthy medical AI engineering: pairing signal augmentation and self-supervised pretraining with rigorous shortcut and OOD auditing.",
    ],
    takeaways: [
      "Preserve anatomical handedness when augmenting lateralized speech/motor datasets.",
      "Always evaluate medical imaging models on held-out sites/scanners (analogous to LOSO cross-subject EEG evaluation).",
      "Inspect attribution maps to ensure models attend to parenchyma rather than skull borders or FOV markers.",
    ],
  },
  {
    id: "brief-vascular-stroke",
    title: "Mapping Arterial & Venous Vascular Territories in Stroke & Neuro-Rehab",
    date: "Feb 2026",
    category: "Cerebrovascular",
    image: "/assets/eanatomy/vascular_territories.jpg",
    relatedId: "part-vascular-territories",
    excerpt:
      "Connecting ACA, MCA, and PCA arterial territories plus dural venous sinuses to focal neurological deficits and post-stroke BCI rehabilitation.",
    body: [
      "Because cortical motor and sensory homunculi are laid out along the central sulcus, vascular occlusion produces remarkably predictable deficits: ACA infarcts predominantly affect the contralateral leg/foot, whereas MCA infarcts impair contralateral hand, arm, and face control alongside language in the dominant hemisphere.",
      "On the venous side, cortical bridging veins and the superior sagittal sinus drain directly over primary motor cortex (M1) — an anatomical feature exploited by modern endovascular stent-electrode BCIs that record motor intent from inside the sinus without craniotomy.",
      "Explore our linked Arteriography, MRA, MR Venography, and Vascular Territories modules to trace blood flow from the carotid siphon to cortical pial beds and venous outflow.",
    ],
    takeaways: [
      "MCA = lateral convexity (hand/arm/face motor + language); ACA = medial wall (leg/foot motor + SMA); PCA = occipital visual cortex.",
      "Superior sagittal sinus runs immediately dorsal to M1 leg/hand cortex — key corridor for endovascular BCIs.",
      "Blood-brain barrier tight junctions protect parenchyma and govern biocompatibility of neural interfaces.",
    ],
  },
  {
    id: "brief-dl-architectures",
    title: "Convolutional & Transformer Architectures for Neuroimaging Classification",
    date: "Jan 2026",
    category: "AI for Neuroimaging",
    image: "/assets/eanatomy/mra_brain.jpg",
    relatedId: "mod-mra",
    excerpt:
      "Comparing 3D U-Net, nnU-Net, Swin-UNETR, and hybrid CNN–Transformer encoders for volumetric MRI parcellation, angiography vessel tracing, and EEG-fMRI fusion.",
    body: [
      "Convolutional encoders (3D ResNet, nnU-Net) excel at capturing local gyral edges, sulcal ribbons, and sub-millimeter vascular bifurcations on MRA/DSA thanks to strong spatial locality bias.",
      "Vision Transformers and hybrid CNN–Transformer models (such as Swin-UNETR) add long-range cross-hemispheric self-attention, enabling simultaneous comparison of bilateral thalami, ventricles, and symmetric vascular trees.",
      "For edge and clinical deployment, post-training INT8 quantization and ONNX Runtime graph optimization slash memory footprint and p95 inference latency while preserving clinical accuracy.",
    ],
    takeaways: [
      "Hybrid CNN front-ends + Transformer global attention combine sharp boundary precision with bilateral symmetry awareness.",
      "Self-supervised pretraining on unlabeled brain scans markedly improves low-label clinical transfer.",
      "ONNX FP32→INT8 quantization delivers >2.5× compression for portable point-of-care neuroimaging.",
    ],
  },
  {
    id: "brief-annotation-tools",
    title: "Open-Source Medical Image Annotation & Cortical Parcellation Workflows",
    date: "Dec 2025",
    category: "Open-Science Tools",
    image: "/assets/eanatomy/ventricles_brain.jpg",
    relatedId: "part-ventricles",
    excerpt:
      "A curated guide to 3D Slicer, ITK-SNAP, FreeSurfer, MNE-Python, and OpenNeuro for reproducible brain segmentation and atlas creation.",
    body: [
      "Reproducible neuroimaging starts with standardized formats (BIDS / NIfTI / DICOM) and transparent open-source software ecosystems. Tools such as 3D Slicer and ITK-SNAP enable semi-automatic geodesic segmentation of the ventricular system, hippocampi, and lesions.",
      "For cortical parcellation and EEG source imaging, FreeSurfer automatically reconstructs pial and white-matter surfaces and labels 68 Desikan–Killiany cortical ROIs, which plug seamlessly into MNE-Python's sLORETA inverse solver.",
      "Open-science neuroimaging workflows pair standardized public benchmarks (BIDS / NIfTI / DICOM) with reproducible preprocessing and segmentation pipelines.",
    ],
    takeaways: [
      "Store multimodal MRI/EEG cohorts in BIDS format for effortless cross-tool interoperability.",
      "Use FreeSurfer + MNE-Python to link structural T1 MRI directly to real-time cortical ROI decoding.",
      "All high-resolution Brain e-Anatomy plates on this page are downloadable with one click for academic study & teaching.",
    ],
  },
];

const ALL_EA_BRIEFS = [...EA_BRIEFS, ...(typeof EA_EXTRA_BRIEFS !== "undefined" ? EA_EXTRA_BRIEFS : [])];

function getAllPacsItems() {
  return [
    ...EA_MODULES.map((x) => ({ scope: "human", ...x })),
    ...EA_PARTS.map((x) => ({ scope: "human", ...x })),
    ...(typeof EA_VET_MODULES !== "undefined" ? EA_VET_MODULES : []),
    ...(typeof EA_VET_PARTS !== "undefined" ? EA_VET_PARTS : []),
    ...(typeof EA_CLINICAL_CASES !== "undefined" ? EA_CLINICAL_CASES : []),
  ];
}

let eaCaseAttributions = {};

let eaState = {
  scope: "all",
  query: "",
  filter: "all",
  expanded: {},
  activeId: null,
  activePinId: null,
  pinsVisible: true,
  brightness: 100,
  contrast: 100,
  zoom: 1,
  invert: false,
  filteredItems: [],
};

function eaEsc(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function eaMatchesScope(scopeVal) {
  if (eaState.scope === "all") return true;
  if (scopeVal === "all") return true;
  return scopeVal === eaState.scope;
}

function eaMatchesQuery(text, query) {
  if (!query) return true;
  const hay = text.toLowerCase();
  return query
    .split(/\s+/)
    .filter(Boolean)
    .every((tok) => hay.includes(tok));
}

function eaMatchesItem(item, query, filter) {
  const sc = item.scope || "human";
  if (!eaMatchesScope(sc)) return false;

  if (filter === "modules" && item.kind !== "module" && item.kind !== "vet-module") return false;
  if (filter === "parts" && item.kind !== "part" && item.kind !== "vet-part") return false;
  if (filter === "vet" && item.kind !== "vet-module" && item.kind !== "vet-part") return false;
  if (filter === "cases" && item.kind !== "case") return false;
  if (filter === "courses" || filter === "briefs") return false;
  if (filter === "mri" && item.modality !== "MRI") return false;
  if (filter === "ct" && item.modality !== "CT") return false;
  if (
    filter === "vascular" &&
    item.modality !== "Vascular" &&
    item.modality !== "Angiography" &&
    !(item.tags || []).includes("vascular")
  ) {
    return false;
  }

  const hay = [
    item.title,
    item.subtitle,
    item.latin,
    item.modality,
    item.plane,
    item.summary,
    item.presentation,
    item.findings,
    item.diagnosis,
    item.differential,
    item.teaching,
    ...(item.tags || []),
    ...(item.landmarks || []).flatMap((l) => [l.name, l.latin, l.note]),
  ].join(" ");
  return eaMatchesQuery(hay, query);
}

function eaMatchesCourse(c, query, filter) {
  if (!eaMatchesScope(c.scope || "human")) return false;
  if (filter !== "all" && filter !== "courses" && filter !== "mri") return false;
  const hay = [
    c.title,
    c.subtitle,
    c.chapter,
    c.equation,
    c.params,
    c.summary,
    ...(c.tags || []),
    ...(c.sections || []).flatMap((s) => [s.h, s.p]),
  ].join(" ");
  return eaMatchesQuery(hay, query);
}

function eaMatchesFoundations(fCourse, query, filter) {
  if (!fCourse) return false;
  if (!eaMatchesScope(fCourse.scope || "human")) return false;
  if (filter !== "all" && filter !== "courses") return false;
  const hay = [
    fCourse.title,
    fCourse.subtitle,
    fCourse.summary,
    ...fCourse.modules.flatMap((m) => [m.title, m.topics]),
  ].join(" ");
  return eaMatchesQuery(hay, query);
}

function eaMatchesBrief(brief, query, filter) {
  if (eaState.scope === "animal") {
    const isVetBrief = /vet|canine|equine|comparative/i.test(`${brief.title} ${brief.category}`);
    if (!isVetBrief) return false;
  }
  if (filter !== "all" && filter !== "briefs") return false;
  const hay = `${brief.title} ${brief.category} ${brief.excerpt} ${brief.body.join(" ")}`;
  return eaMatchesQuery(hay, query);
}

function renderPinDots(item) {
  if (!item.thumbPins || !item.thumbPins.length) return "";
  return item.thumbPins
    .map(
      (p) =>
        `<span class="ea-thumb-pin" style="left:${p.x}%;top:${p.y}%;--pin:${item.pinColor};" aria-hidden="true"></span>`
    )
    .join("");
}

function renderModuleCard(item) {
  const fname = `${item.id}.jpg`;
  return `
    <article class="ea-card" data-ea-id="${eaEsc(item.id)}" tabindex="0" role="button" aria-label="Open ${eaEsc(item.title)} (${eaEsc(item.subtitle)}) in Clinical PACS Viewer">
      <div class="ea-thumb ea-thumb--module">
        <img src="${eaEsc(item.image)}" alt="${eaEsc(item.title)} — ${eaEsc(item.latin)}" loading="lazy" />
        ${renderPinDots(item)}
      </div>
      <div class="ea-card-text">
        <div class="ea-card-title">${eaEsc(item.title)}</div>
        <div class="ea-card-sub">${eaEsc(item.subtitle)}</div>
      </div>
      <a class="ea-dl-icon" href="${eaEsc(item.image)}" download="${eaEsc(fname)}" title="Download Full-HD ${eaEsc(item.title)}" aria-label="Download ${eaEsc(item.title)} HD image" onclick="event.stopPropagation()">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
      </a>
    </article>
  `;
}

function renderPartCard(item) {
  const fname = `${item.id}.jpg`;
  return `
    <article class="ea-card" data-ea-id="${eaEsc(item.id)}" tabindex="0" role="button" aria-label="Open ${eaEsc(item.title)} (${eaEsc(item.subtitle)}) in Clinical PACS Viewer">
      <div class="ea-thumb ea-thumb--part">
        <img src="${eaEsc(item.image)}" alt="${eaEsc(item.title)} (${eaEsc(item.subtitle)})" loading="lazy" />
      </div>
      <div class="ea-card-text">
        <div class="ea-card-title">${eaEsc(item.title)}</div>
        <div class="ea-card-sub ea-card-latin">${eaEsc(item.subtitle)}</div>
      </div>
      <a class="ea-dl-icon" href="${eaEsc(item.image)}" download="${eaEsc(fname)}" title="Download Full-HD ${eaEsc(item.title)}" aria-label="Download ${eaEsc(item.title)} HD image" onclick="event.stopPropagation()">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
      </a>
    </article>
  `;
}

function renderCaseCard(item) {
  const fname = `${item.id}.jpg`;
  return `
    <article class="ea-card ea-card--case" data-ea-id="${eaEsc(item.id)}" tabindex="0" role="button" aria-label="Open Clinical Case: ${eaEsc(item.title)}">
      <div class="ea-thumb ea-thumb--case">
        <img src="${eaEsc(item.image)}" alt="${eaEsc(item.title)} — ${eaEsc(item.subtitle)}" loading="lazy" />
        <span class="ea-mod-tag">${eaEsc(item.modality)}</span>
      </div>
      <div class="ea-card-text">
        <div class="ea-card-title">${eaEsc(item.title)}</div>
        <div class="ea-card-sub">${eaEsc(item.subtitle)}</div>
      </div>
      <a class="ea-dl-icon" href="${eaEsc(item.image)}" download="${eaEsc(fname)}" title="Download Full-HD ${eaEsc(item.title)}" aria-label="Download ${eaEsc(item.title)} HD image" onclick="event.stopPropagation()">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
      </a>
    </article>
  `;
}

function renderCourseCard(c) {
  const fname = `${c.id}.jpg`;
  return `
    <article class="ea-card ea-card--course" data-course-id="${eaEsc(c.id)}" tabindex="0" role="button" aria-label="Open e-MRI Course: ${eaEsc(c.title)}">
      <div class="ea-thumb ea-thumb--course">
        <img src="${eaEsc(c.image)}" alt="${eaEsc(c.title)} — ${eaEsc(c.chapter)}" loading="lazy" />
      </div>
      <div class="ea-card-text">
        <div class="ea-card-title">${eaEsc(c.title)}</div>
        <div class="ea-card-sub">${eaEsc(c.subtitle)}</div>
      </div>
      <a class="ea-dl-icon" href="${eaEsc(c.image)}" download="${eaEsc(fname)}" title="Download HD Physics Figure" aria-label="Download ${eaEsc(c.title)} figure" onclick="event.stopPropagation()">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
      </a>
    </article>
  `;
}

function renderBriefCard(b) {
  return `
    <article class="ea-card ea-card--brief" data-brief-id="${eaEsc(b.id)}" tabindex="0" role="button" aria-label="Read post: ${eaEsc(b.title)}">
      <div class="ea-thumb ea-thumb--brief">
        <img src="${eaEsc(b.image)}" alt="${eaEsc(b.title)}" loading="lazy" />
      </div>
      <div class="ea-card-text">
        <div class="ea-card-title">${eaEsc(b.title)}</div>
        <div class="ea-card-sub">${eaEsc(b.date)} · ${eaEsc(b.category)}</div>
      </div>
    </article>
  `;
}

function buildSectionBlock(secKey, headingHtml, hint, items, renderFn, limit = 12) {
  if (!items.length) return "";
  const forceAll = Boolean(eaState.query.trim()) || eaState.filter !== "all" || Boolean(eaState.expanded[secKey]);
  const visible = forceAll ? items : items.slice(0, limit);
  const hasMore = items.length > limit;
  return `
    <section class="ea-section" aria-labelledby="ea-h-${secKey}">
      <div class="ea-section-head">
        <h3 id="ea-h-${secKey}">${headingHtml} (${items.length})</h3>
        <span class="ea-section-hint">${hint}</span>
      </div>
      <div class="ea-grid">
        ${visible.map(renderFn).join("")}
      </div>
      ${
        hasMore && !eaState.query.trim() && eaState.filter === "all"
          ? `<div class="ea-more-wrap"><button type="button" class="ea-more-btn" data-toggle-sec="${secKey}">${
              eaState.expanded[secKey] ? `SHOW LESS` : `SEE MORE (${items.length - limit} MORE)`
            }</button></div>`
          : ""
      }
    </section>
  `;
}

function renderEAnatomySections() {
  const root = document.getElementById("ea-sections-root");
  const countEl = document.getElementById("ea-match-count");
  if (!root) return;

  const q = eaState.query.trim().toLowerCase();
  const f = eaState.filter;

  const humanMods = EA_MODULES.map((x) => ({ scope: "human", ...x })).filter((m) => eaMatchesItem(m, q, f));
  const humanParts = EA_PARTS.map((x) => ({ scope: "human", ...x })).filter((p) => eaMatchesItem(p, q, f));
  const vetMods = (typeof EA_VET_MODULES !== "undefined" ? EA_VET_MODULES : []).filter((m) => eaMatchesItem(m, q, f));
  const vetParts = (typeof EA_VET_PARTS !== "undefined" ? EA_VET_PARTS : []).filter((p) => eaMatchesItem(p, q, f));
  const cases = (typeof EA_CLINICAL_CASES !== "undefined" ? EA_CLINICAL_CASES : []).filter((c) => eaMatchesItem(c, q, f));
  const courses = (typeof EA_EMRI_COURSES !== "undefined" ? EA_EMRI_COURSES : []).filter((c) => eaMatchesCourse(c, q, f));
  const foundCourse =
    typeof EA_FOUNDATIONS_COURSE !== "undefined" && eaMatchesFoundations(EA_FOUNDATIONS_COURSE, q, f)
      ? EA_FOUNDATIONS_COURSE
      : null;
  const briefs = ALL_EA_BRIEFS.filter((b) => eaMatchesBrief(b, q, f));

  eaState.filteredItems = [...humanMods, ...humanParts, ...vetMods, ...vetParts, ...cases];
  const total =
    humanMods.length +
    humanParts.length +
    vetMods.length +
    vetParts.length +
    cases.length +
    courses.length +
    (foundCourse ? 1 : 0) +
    briefs.length;

  if (countEl) {
    countEl.textContent = q || f !== "all" ? `${total} match${total === 1 ? "" : "es"}` : "";
  }

  let html = "";
  html += buildSectionBlock(
    "hmod",
    `E-ANATOMY <span class="ea-sep">-</span> MODULES`,
    "Photorealistic CT, 3T MRI, DSA, MRA &amp; MRV — click to open Clinical PACS Viewer",
    humanMods,
    renderModuleCard,
    8
  );
  html += buildSectionBlock(
    "hpart",
    `E-ANATOMY <span class="ea-sep">-</span> ANATOMICAL PARTS`,
    "English &amp; Latin Terminologia Anatomica · 3D medical renders",
    humanParts,
    renderPartCard,
    12
  );
  html += buildSectionBlock(
    "vmod",
    `VET-ANATOMY <span class="ea-sep">-</span> MODULES`,
    "Comparative canine &amp; equine brain MRI / head CT modules",
    vetMods,
    renderModuleCard,
    4
  );
  html += buildSectionBlock(
    "vpart",
    `VET-ANATOMY <span class="ea-sep">-</span> ANATOMICAL PARTS`,
    "Comparative mammalian brain surfaces, meninges layers, rhinencephalon &amp; pineal acervulus",
    vetParts,
    renderPartCard,
    9
  );
  html += buildSectionBlock(
    "cases",
    `E-CASES <span class="ea-sep">-</span> CLINICAL CASES`,
    "Neuroradiology clinical cases with authentic imaging, findings, diagnosis &amp; differential",
    cases,
    renderCaseCard,
    9
  );
  html += buildSectionBlock(
    "emri",
    `E-MRI <span class="ea-sep">-</span> COURSES`,
    "Mathematically exact MRI physics plots (¹H-MRS, Perfusion, fMRI BOLD, DTI, DWI &amp; 3T Physics)",
    courses,
    renderCourseCard,
    9
  );

  if (foundCourse) {
    html += `
      <section class="ea-section" aria-labelledby="ea-h-found">
        <div class="ea-section-head">
          <h3 id="ea-h-found">NEUROANATOMY COURSE (1)</h3>
          <span class="ea-section-hint">Structured 6-module cross-sectional &amp; functional brain curriculum</span>
        </div>
        <article class="ea-card ea-card--featured" data-foundations-open="true" tabindex="0" role="button" aria-label="Open Foundations of neuroanatomy course">
          <div class="ea-thumb ea-thumb--featured">
            <img src="${eaEsc(foundCourse.image)}" alt="${eaEsc(foundCourse.title)}" loading="lazy" />
          </div>
          <div class="ea-card-text">
            <div class="ea-card-title" style="font-size:1.08rem;">${eaEsc(foundCourse.title)}</div>
            <div class="ea-card-sub">${eaEsc(foundCourse.subtitle)}</div>
          </div>
          <span class="badge badge-info" style="white-space:nowrap;">6 Interactive Modules →</span>
        </article>
      </section>
    `;
  }

  html += buildSectionBlock(
    "briefs",
    `BLOG POSTS`,
    "Brain neuroimaging, comparative vet-anatomy &amp; medical AI technical briefs",
    briefs,
    renderBriefCard,
    9
  );

  if (!html) {
    html = `
      <div class="ea-empty">
        <p>No Brain e-Anatomy entries matched "<strong>${eaEsc(eaState.query)}</strong>".</p>
        <button type="button" class="btn btn-primary" id="ea-clear-empty">Reset Scope &amp; Search</button>
      </div>
    `;
  }

  root.innerHTML = html;

  document.getElementById("ea-clear-empty")?.addEventListener("click", () => {
    eaState.scope = "all";
    eaState.query = "";
    eaState.filter = "all";
    const inp = document.getElementById("ea-search");
    if (inp) inp.value = "";
    syncEAScopeTabs();
    syncEAFilterPills();
    renderEAnatomySections();
  });

  root.querySelectorAll("[data-toggle-sec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.toggleSec;
      eaState.expanded[k] = !eaState.expanded[k];
      renderEAnatomySections();
    });
  });

  root.querySelectorAll("[data-ea-id]").forEach((card) => {
    const open = () => openPacsViewer(card.dataset.eaId);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  root.querySelectorAll("[data-course-id]").forEach((card) => {
    const open = () => openCourseModal(card.dataset.courseId);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  root.querySelectorAll("[data-foundations-open]").forEach((card) => {
    const open = () => openFoundationsModal();
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  root.querySelectorAll("[data-brief-id]").forEach((card) => {
    const open = () => openBriefModal(card.dataset.briefId);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

function applyPacsTransform() {
  const wrap = document.getElementById("ea-pacs-stage-inner");
  const img = document.getElementById("ea-pacs-img");
  if (!wrap || !img) return;
  const inv = eaState.invert ? " invert(1)" : "";
  img.style.filter = `brightness(${eaState.brightness}%) contrast(${eaState.contrast}%)${inv}`;
  wrap.style.transform = `scale(${eaState.zoom})`;

  const bVal = document.getElementById("ea-val-bright");
  const cVal = document.getElementById("ea-val-contrast");
  const zVal = document.getElementById("ea-val-zoom");
  if (bVal) bVal.textContent = `${eaState.brightness}%`;
  if (cVal) cVal.textContent = `${eaState.contrast}%`;
  if (zVal) zVal.textContent = `${Number(eaState.zoom).toFixed(1)}×`;

  const invBtn = document.getElementById("ea-btn-invert");
  if (invBtn) invBtn.classList.toggle("active", eaState.invert);
  const pinBtn = document.getElementById("ea-btn-pins");
  if (pinBtn) {
    pinBtn.classList.toggle("active", eaState.pinsVisible);
    pinBtn.textContent = eaState.pinsVisible ? "📍 Pins: ON" : "📍 Pins: OFF";
  }
  const pinLayer = document.getElementById("ea-pacs-pins");
  if (pinLayer) pinLayer.style.display = eaState.pinsVisible ? "block" : "none";
}

function selectPacsLandmark(pinId) {
  const item = getAllPacsItems().find((x) => x.id === eaState.activeId);
  if (!item) return;
  eaState.activePinId = pinId;

  document.querySelectorAll(".ea-pacs-pin").forEach((el) => {
    el.classList.toggle("is-active", Number(el.dataset.pinId) === pinId);
  });
  document.querySelectorAll(".ea-lm-item").forEach((el) => {
    el.classList.toggle("is-active", Number(el.dataset.pinId) === pinId);
  });

  const lm = (item.landmarks || []).find((l) => l.id === pinId);
  const detailBox = document.getElementById("ea-pacs-pin-detail");
  if (detailBox && lm) {
    detailBox.innerHTML = `
      <div class="ea-lm-badge">LANDMARK #${lm.id}</div>
      <strong>${eaEsc(lm.name)}</strong>
      <div class="ea-lm-latin">${eaEsc(lm.latin)}</div>
      <p>${eaEsc(lm.note)}</p>
    `;
  }
}

function resetPacsControls() {
  eaState.brightness = 100;
  eaState.contrast = 100;
  eaState.zoom = 1;
  eaState.invert = false;
  const sB = document.getElementById("ea-rng-bright");
  const sC = document.getElementById("ea-rng-contrast");
  const sZ = document.getElementById("ea-rng-zoom");
  if (sB) sB.value = "100";
  if (sC) sC.value = "100";
  if (sZ) sZ.value = "1";
  applyPacsTransform();
}

function openPacsViewer(id) {
  const allPacs = getAllPacsItems();
  const item = allPacs.find((x) => x.id === id);
  const dlg = document.getElementById("eanatomy-viewer");
  if (!item || !dlg) return;

  eaState.activeId = id;
  eaState.activePinId = item.landmarks?.[0]?.id ?? null;

  const kindLabel =
    item.kind === "case"
      ? "E-CASES CLINICAL CASE"
      : item.kind === "vet-module"
        ? "VET-ANATOMY MODULE"
        : item.kind === "vet-part"
          ? "VET-ANATOMY PART"
          : item.kind === "module"
            ? "E-ANATOMY MODULE"
            : "ANATOMICAL PART";

  document.getElementById("ea-v-kicker").textContent = `${kindLabel} · ${(item.modality || "NEURO").toUpperCase()}`;
  document.getElementById("ea-v-title").textContent = item.title;
  document.getElementById("ea-v-latin").textContent = item.latin || item.subtitle || "";
  document.getElementById("ea-v-plane").textContent = item.plane || "";

  const summaryBlock = document.getElementById("ea-v-summary");
  const bciBlock = document.getElementById("ea-v-bci");
  const bciBox = bciBlock?.closest(".glb-bci-box");
  const caseWorkup = document.getElementById("ea-v-case-workup");

  if (item.kind === "case") {
    if (caseWorkup) {
      caseWorkup.style.display = "flex";
      caseWorkup.innerHTML = `
        <div class="ea-case-diag"><span>DIAGNOSIS</span><strong>${eaEsc(item.diagnosis)}</strong></div>
        <div class="ea-case-row"><b>Clinical Presentation:</b> ${eaEsc(item.presentation)}</div>
        <div class="ea-case-row"><b>Key Imaging Findings:</b> ${eaEsc(item.findings)}</div>
        <div class="ea-case-row"><b>Differential Diagnosis:</b> ${eaEsc(item.differential)}</div>
        <div class="ea-case-row ea-case-pearl"><b>Clinical Teaching Pearl:</b> ${eaEsc(item.teaching)}</div>
      `;
    }
    if (summaryBlock) summaryBlock.closest(".ea-side-block").style.display = "none";
    if (bciBox) bciBox.style.display = "none";
  } else {
    if (caseWorkup) caseWorkup.style.display = "none";
    if (summaryBlock) {
      summaryBlock.closest(".ea-side-block").style.display = "block";
      summaryBlock.textContent = item.summary || "";
    }
    if (bciBox && bciBlock) {
      bciBox.style.display = item.bciLink ? "block" : "none";
      bciBlock.textContent = item.bciLink || "";
    }
  }

  const img = document.getElementById("ea-pacs-img");
  img.src = item.image;
  img.alt = `${item.title} — ${item.latin || item.subtitle}`;

  const dl = document.getElementById("ea-v-download");
  dl.href = item.image;
  dl.setAttribute("download", `${item.id}_HD.jpg`);

  const pinLayer = document.getElementById("ea-pacs-pins");
  const accent = item.pinColor || (item.kind === "case" ? "#f59e0b" : "#38bdf8");
  pinLayer.innerHTML = (item.landmarks || [])
    .map(
      (lm) => `
      <button type="button" class="ea-pacs-pin" data-pin-id="${lm.id}" style="left:${lm.x}%;top:${lm.y}%;--pin:${accent};" title="${eaEsc(lm.name)} (${eaEsc(lm.latin)})" aria-label="Landmark ${lm.id}: ${eaEsc(lm.name)}">
        <span>${lm.id}</span>
      </button>
    `
    )
    .join("");

  const lmList = document.getElementById("ea-v-landmarks");
  lmList.innerHTML = (item.landmarks || [])
    .map(
      (lm) => `
      <button type="button" class="ea-lm-item" data-pin-id="${lm.id}">
        <span class="ea-lm-num" style="--pin:${accent};">${lm.id}</span>
        <span>
          <strong>${eaEsc(lm.name)}</strong>
          <em>${eaEsc(lm.latin)}</em>
        </span>
      </button>
    `
    )
    .join("");

  pinLayer.querySelectorAll(".ea-pacs-pin").forEach((btn) => {
    const idNum = Number(btn.dataset.pinId);
    btn.addEventListener("click", () => selectPacsLandmark(idNum));
    btn.addEventListener("mouseenter", () => selectPacsLandmark(idNum));
  });
  lmList.querySelectorAll(".ea-lm-item").forEach((btn) => {
    btn.addEventListener("click", () => selectPacsLandmark(Number(btn.dataset.pinId)));
  });

  const relEl = document.getElementById("ea-v-related");
  const allCourses = typeof EA_EMRI_COURSES !== "undefined" ? EA_EMRI_COURSES : [];
  const relHtml = (item.related || [])
    .map((rid) => {
      const p = allPacs.find((x) => x.id === rid);
      if (p) return `<button type="button" class="ea-rel-chip" data-jump-ea="${eaEsc(p.id)}">${eaEsc(p.title)}</button>`;
      const c = allCourses.find((x) => x.id === rid);
      if (c) return `<button type="button" class="ea-rel-chip" data-jump-course="${eaEsc(c.id)}">📘 ${eaEsc(c.title)}</button>`;
      return "";
    })
    .join("");
  relEl.innerHTML = relHtml;
  relEl.querySelectorAll("[data-jump-ea]").forEach((btn) => {
    btn.addEventListener("click", () => openPacsViewer(btn.dataset.jumpEa));
  });
  relEl.querySelectorAll("[data-jump-course]").forEach((btn) => {
    btn.addEventListener("click", () => {
      dlg.close();
      openCourseModal(btn.dataset.jumpCourse);
    });
  });

  const attrEl = document.getElementById("ea-v-attribution");
  if (attrEl) {
    const attr = eaCaseAttributions[item.image];
    if (attr) {
      attrEl.style.display = "block";
      attrEl.innerHTML = `
        <strong>Image Provenance &amp; License</strong>
        <span>${eaEsc(attr.file)}</span>
        <span>Credit: ${eaEsc(attr.artist)} · License: <b>${eaEsc(attr.license)}</b> · <a href="${eaEsc(attr.source_url)}" target="_blank" rel="noopener noreferrer">Wikimedia Source ↗</a></span>
      `;
    } else {
      attrEl.style.display = "none";
      attrEl.innerHTML = "";
    }
  }

  resetPacsControls();
  if (eaState.activePinId != null) {
    selectPacsLandmark(eaState.activePinId);
  }

  if (!dlg.open) dlg.showModal();
}

function stepPacsViewer(delta) {
  const list = eaState.filteredItems.length ? eaState.filteredItems : getAllPacsItems();
  const idx = list.findIndex((x) => x.id === eaState.activeId);
  const nextIdx = (idx + delta + list.length) % list.length;
  openPacsViewer(list[nextIdx].id);
}

function openCourseModal(courseId) {
  const courses = typeof EA_EMRI_COURSES !== "undefined" ? EA_EMRI_COURSES : [];
  const c = courses.find((x) => x.id === courseId);
  const dlg = document.getElementById("eanatomy-course-modal");
  if (!c || !dlg) return;

  document.getElementById("ea-c-chapter").textContent = `E-MRI PHYSICS COURSE · ${c.chapter.toUpperCase()}`;
  document.getElementById("ea-c-title").textContent = c.title;
  document.getElementById("ea-c-sub").textContent = c.subtitle;
  const img = document.getElementById("ea-c-img");
  img.src = c.image;
  img.alt = `${c.title} — ${c.chapter}`;
  const dl = document.getElementById("ea-c-download");
  dl.href = c.image;
  dl.setAttribute("download", `${c.id}_HD.jpg`);

  document.getElementById("ea-c-eq").textContent = c.equation;
  document.getElementById("ea-c-params").textContent = c.params;
  document.getElementById("ea-c-summary").textContent = c.summary;
  document.getElementById("ea-c-sections").innerHTML = (c.sections || [])
    .map((s) => `<div class="ea-course-sec"><h4>${eaEsc(s.h)}</h4><p>${eaEsc(s.p)}</p></div>`)
    .join("");
  document.getElementById("ea-c-bci").textContent = c.bciLink || "";

  const jumpBtn = document.getElementById("ea-c-jump");
  const allPacs = getAllPacsItems();
  const targetPacs = allPacs.find((x) => x.id === c.relatedId);
  const targetCourse = courses.find((x) => x.id === c.relatedId);
  if (jumpBtn) {
    if (targetPacs) {
      jumpBtn.style.display = "inline-flex";
      jumpBtn.textContent = `🔬 Open "${targetPacs.title}" in PACS Viewer`;
      jumpBtn.onclick = () => {
        dlg.close();
        openPacsViewer(targetPacs.id);
      };
    } else if (targetCourse) {
      jumpBtn.style.display = "inline-flex";
      jumpBtn.textContent = `📘 Next Chapter: ${targetCourse.title}`;
      jumpBtn.onclick = () => openCourseModal(targetCourse.id);
    } else {
      jumpBtn.style.display = "none";
    }
  }

  if (!dlg.open) dlg.showModal();
}

function openFoundationsModal() {
  const fc = typeof EA_FOUNDATIONS_COURSE !== "undefined" ? EA_FOUNDATIONS_COURSE : null;
  const dlg = document.getElementById("eanatomy-foundations-modal");
  if (!fc || !dlg) return;

  document.getElementById("ea-f-title").textContent = fc.title;
  document.getElementById("ea-f-summary").textContent = fc.summary;
  const listEl = document.getElementById("ea-f-modules");
  listEl.innerHTML = fc.modules
    .map(
      (m) => `
      <div class="ea-f-mod">
        <div>
          <span class="ea-lm-badge">${eaEsc(m.num)}</span>
          <strong>${eaEsc(m.title)}</strong>
          <p>${eaEsc(m.topics)}</p>
        </div>
        <button type="button" class="btn btn-primary ea-f-jump" data-f-jump="${eaEsc(m.jumpId)}">${eaEsc(m.jumpLabel)} →</button>
      </div>
    `
    )
    .join("");

  listEl.querySelectorAll("[data-f-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      dlg.close();
      openPacsViewer(btn.dataset.fJump);
    });
  });

  if (!dlg.open) dlg.showModal();
}

function openBriefModal(briefId) {
  const b = ALL_EA_BRIEFS.find((x) => x.id === briefId);
  const dlg = document.getElementById("eanatomy-brief-modal");
  if (!b || !dlg) return;

  document.getElementById("ea-b-meta").textContent = `${b.category.toUpperCase()} · ${b.date}`;
  document.getElementById("ea-b-title").textContent = b.title;
  const img = document.getElementById("ea-b-img");
  img.src = b.image;
  img.alt = b.title;

  document.getElementById("ea-b-body").innerHTML = b.body.map((p) => `<p>${eaEsc(p)}</p>`).join("");
  document.getElementById("ea-b-takeaways").innerHTML = b.takeaways
    .map((t) => `<li>${eaEsc(t)}</li>`)
    .join("");

  const jumpBtn = document.getElementById("ea-b-open-module");
  const relPacs = getAllPacsItems().find((x) => x.id === b.relatedId);
  const relCourse = (typeof EA_EMRI_COURSES !== "undefined" ? EA_EMRI_COURSES : []).find((x) => x.id === b.relatedId);
  if (jumpBtn) {
    if (relPacs) {
      jumpBtn.style.display = "inline-flex";
      jumpBtn.textContent = `🔬 Open "${relPacs.title}" in Clinical PACS Viewer`;
      jumpBtn.onclick = () => {
        dlg.close();
        openPacsViewer(relPacs.id);
      };
    } else if (relCourse) {
      jumpBtn.style.display = "inline-flex";
      jumpBtn.textContent = `📘 Open "${relCourse.title}" e-MRI Course`;
      jumpBtn.onclick = () => {
        dlg.close();
        openCourseModal(relCourse.id);
      };
    } else {
      jumpBtn.style.display = "none";
    }
  }

  if (!dlg.open) dlg.showModal();
}

function syncEAScopeTabs() {
  document.querySelectorAll("#ea-scope-tabs .ea-scope-btn").forEach((btn) => {
    const active = btn.dataset.eaScope === eaState.scope;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function syncEAFilterPills() {
  document.querySelectorAll("#ea-filter-pills .pill-opt").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.eaFilter === eaState.filter);
  });
}

function initEAnatomy() {
  const root = document.getElementById("ea-sections-root");
  if (!root) return;

  const searchInput = document.getElementById("ea-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      eaState.query = e.target.value;
      renderEAnatomySections();
    });
  }

  document.querySelectorAll("#ea-scope-tabs .ea-scope-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      eaState.scope = btn.dataset.eaScope;
      syncEAScopeTabs();
      renderEAnatomySections();
    });
  });

  document.querySelectorAll("#ea-filter-pills .pill-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      eaState.filter = btn.dataset.eaFilter;
      syncEAFilterPills();
      renderEAnatomySections();
    });
  });

  // PACS viewer controls
  const dlg = document.getElementById("eanatomy-viewer");
  if (dlg) {
    document.getElementById("ea-v-close")?.addEventListener("click", () => dlg.close());
    document.getElementById("ea-v-prev")?.addEventListener("click", () => stepPacsViewer(-1));
    document.getElementById("ea-v-next")?.addEventListener("click", () => stepPacsViewer(1));
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });

    document.getElementById("ea-rng-bright")?.addEventListener("input", (e) => {
      eaState.brightness = Number(e.target.value);
      applyPacsTransform();
    });
    document.getElementById("ea-rng-contrast")?.addEventListener("input", (e) => {
      eaState.contrast = Number(e.target.value);
      applyPacsTransform();
    });
    document.getElementById("ea-rng-zoom")?.addEventListener("input", (e) => {
      eaState.zoom = Number(e.target.value);
      applyPacsTransform();
    });
    document.getElementById("ea-btn-invert")?.addEventListener("click", () => {
      eaState.invert = !eaState.invert;
      applyPacsTransform();
    });
    document.getElementById("ea-btn-pins")?.addEventListener("click", () => {
      eaState.pinsVisible = !eaState.pinsVisible;
      applyPacsTransform();
    });
    document.getElementById("ea-btn-reset")?.addEventListener("click", resetPacsControls);

    window.addEventListener("keydown", (e) => {
      if (!dlg.open) return;
      if (e.key === "ArrowLeft") stepPacsViewer(-1);
      if (e.key === "ArrowRight") stepPacsViewer(1);
    });
  }

  const courseDlg = document.getElementById("eanatomy-course-modal");
  if (courseDlg) {
    document.getElementById("ea-c-close")?.addEventListener("click", () => courseDlg.close());
    courseDlg.addEventListener("click", (e) => {
      if (e.target === courseDlg) courseDlg.close();
    });
  }

  const foundDlg = document.getElementById("eanatomy-foundations-modal");
  if (foundDlg) {
    document.getElementById("ea-f-close")?.addEventListener("click", () => foundDlg.close());
    foundDlg.addEventListener("click", (e) => {
      if (e.target === foundDlg) foundDlg.close();
    });
  }

  const briefDlg = document.getElementById("eanatomy-brief-modal");
  if (briefDlg) {
    document.getElementById("ea-b-close")?.addEventListener("click", () => briefDlg.close());
    briefDlg.addEventListener("click", (e) => {
      if (e.target === briefDlg) briefDlg.close();
    });
  }

  fetch("/assets/eanatomy/case_attributions.json")
    .then((r) => (r.ok ? r.json() : {}))
    .then((data) => {
      eaCaseAttributions = data || {};
    })
    .catch(() => {});

  renderEAnatomySections();
}

document.addEventListener("DOMContentLoaded", initEAnatomy);
