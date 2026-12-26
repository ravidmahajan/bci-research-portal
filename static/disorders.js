/**
 * Neurological Disorders, Causes, Precautions & Evidence-Backed Research Module
 * Shared engine powering both the top-level "Disorders & Research" section and
 * Knowledge Base Chapter 10 ("Disorders & Evidence") with zero data duplication.
 *
 * All claims are strictly separated between peer-reviewed clinical outcomes,
 * regulatory status, and current translational limits. Educational/Research only.
 */
"use strict";

(function () {
  const DISORDERS_CATALOG = [
    {
      id: "als-speech-paralysis",
      name: "ALS & Severe Speech Paralysis (Anarthria)",
      category: "Neurodegenerative & Communication",
      maturity: "Pivotal Trial / Research",
      modality: "Intracortical Microarrays / Voice BCI",
      circuit: "Ventral Precentral Gyrus (Speech Motor Cortex), Corticobulbar & Corticospinal Tracts",
      anatomyJump: { tab: "brain", regionId: "primary-motor-cortex", label: "Explore Speech/Motor Cortex" },
      description:
        "Amyotrophic Lateral Sclerosis (ALS) progressively degenerates upper and lower motor neurons, impairing speech articulation (dysarthria → anarthria) and voluntary movement while often preserving cognition, sensation, and emotional awareness.",
      causes:
        "~90–95% sporadic (unknown multifactorial gene–environment triggers, glutamate excitotoxicity, TDP-43 proteinopathy, mitochondrial stress); ~5–10% familial (e.g., C9orf72, SOD1, TARDBP, FUS mutations).",
      precautions:
        "Implanted speech arrays carry surgical infection, hemorrhage, and foreign-body gliosis risks; decoders require daily recalibration on signal drift and must include explicit activation gates (e.g., mental password) so covert inner speech is not unintentionally broadcast. No permanent implantable speech BCI has full U.S. FDA PMA yet.",
      achieved:
        "Sustained 97.5% ALS speech-to-text accuracy over 8.4 months (~32 wpm; Card et al., NEJM 2024), instantaneous 10 ms neural-to-voice synthesis with pitch & singing inflection (Wairagkar et al., Nature 2025), 80 ms streaming voice/text (Littlejohn et al., Nat. Neurosci. 2025), and 98.75%-accurate mental-password gating separating attempted from inner speech (Kunz et al., Cell 2025). Neuralink's ALS LINK pivotal IDE study began late 2026.",
      papers: [
        {
          id: "card2024",
          citation: "Card NS, Wairagkar M, Iacobacci C et al. — NEJM (2024)",
          title: "An Accurate and Rapidly Calibrating Speech Neuroprosthesis",
          finding: "97.5% sustained ALS decoding accuracy (~32 wpm) over 8.4 months in personalized voice.",
          url: "https://doi.org/10.1056/NEJMoa2314132",
          bibtex: "@article{card2024speech,\n  author = {Card, Nicholas S. and Wairagkar, Maitreyee and Iacobacci, Carrina and others},\n  title = {An Accurate and Rapidly Calibrating Speech Neuroprosthesis},\n  journal = {New England Journal of Medicine},\n  volume = {391},\n  pages = {609--618},\n  year = {2024},\n  doi = {10.1056/NEJMoa2314132}\n}"
        },
        {
          id: "wairagkar2025",
          citation: "Wairagkar M, Card NS, Stavisky SD et al. — Nature (2025)",
          title: "An instantaneous voice-synthesis neuroprosthesis",
          finding: "10 ms direct cortical-to-audio synthesis restoring prosody, intonation, and singing.",
          url: "https://doi.org/10.1038/s41586-025-09127-3",
          bibtex: "@article{wairagkar2025voice,\n  author = {Wairagkar, Maitreyee and Card, Nicholas S. and Singer-Clark, Tyler and others},\n  title = {An instantaneous voice-synthesis neuroprosthesis},\n  journal = {Nature},\n  volume = {644},\n  pages = {145--152},\n  year = {2025},\n  doi = {10.1038/s41586-025-09127-3}\n}"
        },
        {
          id: "kunz2025",
          citation: "Kunz EM, Krasa BA, Willett FR et al. — Cell (2025)",
          title: "Inner speech in motor cortex and implications for speech neuroprostheses",
          finding: "Inner speech registers weakly in motor cortex; supports a 98.75% mental-password privacy gate.",
          url: "https://doi.org/10.1016/j.cell.2025.06.015",
          bibtex: "@article{kunz2025innerspeech,\n  author = {Kunz, Erin M. and Krasa, Benyamin A. and Kamdar, Foram and Willett, Francis R. and others},\n  title = {Inner speech in motor cortex and implications for speech neuroprostheses},\n  journal = {Cell},\n  volume = {188},\n  number = {17},\n  pages = {4658--4673},\n  year = {2025},\n  doi = {10.1016/j.cell.2025.06.015}\n}"
        },
        {
          id: "chaudhary2022",
          citation: "Chaudhary U, Vlachos I, Birbaumer N et al. — Nat. Commun. (2022)",
          title: "Spelling interface using intracortical signals in a completely locked-in patient",
          finding: "Enabled voluntary word/sentence selection via auditory neurofeedback in completely locked-in ALS.",
          url: "https://doi.org/10.1038/s41467-022-28859-8",
          bibtex: "@article{chaudhary2022spelling,\n  author = {Chaudhary, Ujwal and Vlachos, Ioannis and Zimmermann, Jonas B. and Birbaumer, Niels and others},\n  title = {Spelling interface using intracortical signals in a completely locked-in patient enabled via auditory neurofeedback training},\n  journal = {Nature Communications},\n  volume = {13},\n  pages = {1236},\n  year = {2022},\n  doi = {10.1038/s41467-022-28859-8}\n}"
        }
      ]
    },
    {
      id: "spinal-cord-injury",
      name: "Spinal Cord Injury (Tetraplegia & Paraplegia)",
      category: "Motor & Neurotrauma",
      maturity: "FDA De Novo / Class III Clinical",
      modality: "Brain–Spine Interface & Spinal Neuromodulation",
      circuit: "Primary Motor Cortex (M1), Descending Corticospinal Tract & Lumbosacral/Cervical Central Pattern Generators",
      anatomyJump: { tab: "eanatomy", regionId: "mod-mri-sagittal", label: "Inspect Spinal Cord MRI" },
      description:
        "Traumatic or non-traumatic damage to the spinal cord disrupts bidirectional electrical signaling between the brain and skeletal muscles or autonomic centers, causing loss of voluntary locomotion, grasp, sensation, and blood-pressure homeostasis.",
      causes:
        "High-energy trauma (motor vehicle crashes, falls, sports injuries), spinal fractures/dislocations, vascular ischemia, tumors, or compressive myelopathy followed by secondary neuroinflammation and glial scarring.",
      precautions:
        "Screen rigorously for autonomic dysreflexia (sudden dangerous hypertension below injury level), skin breakdown under surface electrodes, orthostatic hypotension during verticalization, spasticity triggers, and hardware lead migration/infection in implanted epidurals.",
      achieved:
        "Wireless WIMAGINE cortical-to-epidural Brain–Spine Interface (~300 ms loop) restored natural standing, walking, and stair climbing in chronic paraplegia (Lorach et al., Nature 2023); non-invasive ONWARD ARC-EX earned FDA De Novo (Dec 2024) + home 510(k) (Nov 2025; 90% Up-LIFT upper-limb responder rate); China NMPA approved Neuracle NEO (Mar 2026); ARC-IM stabilized severe post-SCI orthostatic hypotension (Nat. Med. 2025).",
      papers: [
        {
          id: "lorach2023",
          citation: "Lorach H, Gálvez A, Bloch J, Courtine G et al. — Nature (2023)",
          title: "Walking naturally after spinal cord injury using a brain–spine interface",
          finding: "Restored wireless cortical control of standing, overground walking, and climbing stairs.",
          url: "https://doi.org/10.1038/s41586-023-06094-5",
          bibtex: "@article{lorach2023bsi,\n  author = {Lorach, Henri and Gálvez, Andrea and Spagnolo, Valeria and Courtine, Grégoire and Bloch, Jocelyne and others},\n  title = {Walking naturally after spinal cord injury using a brain--spine interface},\n  journal = {Nature},\n  volume = {618},\n  pages = {126--133},\n  year = {2023},\n  doi = {10.1038/s41586-023-06094-5}\n}"
        },
        {
          id: "hochberg2006",
          citation: "Hochberg LR, Serruya MD, Donoghue JP et al. — Nature (2006)",
          title: "Neuronal ensemble control of prosthetic devices by a human with tetraplegia",
          finding: "Foundational BrainGate milestone proving multi-year cortical cursor & robotic limb control.",
          url: "https://doi.org/10.1038/nature04970",
          bibtex: "@article{hochberg2006neuronal,\n  author = {Hochberg, Leigh R. and Serruya, Mijail D. and Friehs, Gerhard M. and others},\n  title = {Neuronal ensemble control of prosthetic devices by a human with tetraplegia},\n  journal = {Nature},\n  volume = {442},\n  pages = {164--171},\n  year = {2006},\n  doi = {10.1038/nature04970}\n}"
        }
      ]
    },
    {
      id: "drug-resistant-epilepsy",
      name: "Drug-Resistant Focal Epilepsy & SUDEP Risk",
      category: "Epilepsy & Seizure Networks",
      maturity: "FDA Approved (RNS / Sub-Scalp)",
      modality: "Closed-Loop RNS, Sub-Scalp & Wearable EEG",
      circuit: "Mesial Temporal Lobe (Hippocampus / Amygdala), Focal Cortical Dysplasia & Brainstem Pre-Bötzinger Complex",
      anatomyJump: { tab: "eanatomy", regionId: "case-tmj-seizure", label: "Inspect Seizure Case" },
      description:
        "Recurrent unprovoked seizures persisting despite ≥2 appropriately chosen anti-seizure medications (~1/3 of the ~3.4M Americans with epilepsy). Carries elevated risk of Sudden Unexpected Death in Epilepsy (SUDEP), mostly following nocturnal generalized seizures.",
      causes:
        "Mesial temporal/hippocampal sclerosis, focal cortical dysplasia, structural trauma, cerebrovascular scarring, CNS infections, genetic ion-channel/synaptic variants (e.g., SCN1A), or autoimmune encephalitis.",
      precautions:
        "Per the 2026 AES / Epilepsy Foundation / Danny Did Joint Position Statement, there is insufficient clinical evidence that wrist wearables prevent SUDEP; wearables miss most nonconvulsive focal seizures and trigger false-alarm fatigue. Maintain supervised medication adherence, sleep hygiene, and nocturnal monitoring protocols.",
      achieved:
        "MORTEMUS (Ryvlin et al., Lancet Neurol. 2013) pinpointed post-ictal central apnea (≤11 min) preceding cardiac arrest in all 10 completely monitored SUDEP cases. FDA-approved NeuroPace RNS achieved 75% median seizure reduction at Year 9 (LTT, Nair et al. 2020) and 82% at Year 3+ real-world outcomes (SUDEP reduced to 2.8/1,000 py). Sub-scalp Epiminder Minder (FDA De Novo 2025) and open SeizeIT2 (125 patients, BIDS) advance long-horizon focal forecasting.",
      papers: [
        {
          id: "nair2020",
          citation: "Nair DR, Morrell MJ, Skarpaas TL et al. — Neurology (2020)",
          title: "Nine-year prospective efficacy and safety of brain-responsive neurostimulation for focal epilepsy",
          finding: "Closed-loop NeuroPace RNS achieved 75% median seizure reduction at 9 years with 73% responder rate.",
          url: "https://doi.org/10.1212/WNL.0000000000010154",
          bibtex: "@article{nair2020rns,\n  author = {Nair, Dileep R. and Morrell, Martha J. and Skarpaas, Tara L. and others},\n  title = {Nine-year prospective efficacy and safety of brain-responsive neurostimulation for focal epilepsy},\n  journal = {Neurology},\n  volume = {95},\n  number = {9},\n  pages = {e1244--e1256},\n  year = {2020},\n  doi = {10.1212/WNL.0000000000010154}\n}"
        },
        {
          id: "ryvlin2013",
          citation: "Ryvlin P, Nashef L, Lhatoo SD et al. — Lancet Neurology (2013)",
          title: "Incidence and mechanisms of cardiorespiratory arrests in epilepsy monitoring units (MORTEMUS)",
          finding: "Mapped the 3–15 min post-ictal apnea-to-asystole SUDEP window across 160 EMUs.",
          url: "https://doi.org/10.1016/S1474-4422(13)70214-X",
          bibtex: "@article{ryvlin2013mortemus,\n  author = {Ryvlin, Philippe and Nashef, Lina and Lhatoo, Samden D. and others},\n  title = {Incidence and mechanisms of cardiorespiratory arrests in epilepsy monitoring units (MORTEMUS): a retrospective study},\n  journal = {The Lancet Neurology},\n  volume = {12},\n  number = {10},\n  pages = {966--977},\n  year = {2013},\n  doi = {10.1016/S1474-4422(13)70214-X}\n}"
        }
      ]
    },
    {
      id: "parkinsons-disease",
      name: "Parkinson's Disease (Bradykinesia, Rigidity & Tremor)",
      category: "Movement Disorders",
      maturity: "FDA Approved (aDBS & FUS)",
      modality: "Adaptive DBS (LFP Beta-Sensing) & Focused Ultrasound",
      circuit: "Substantia Nigra Pars Compacta, Striatum, Subthalamic Nucleus (STN) & Globus Pallidus Interna (GPi)",
      anatomyJump: { tab: "eanatomy", regionId: "mod-mri-axial", label: "Inspect Basal Ganglia MRI" },
      description:
        "Progressive movement disorder marked by resting tremor, bradykinesia, rigidity, and gait freezing caused by loss of nigrostriatal dopamine and pathological hypersynchrony in subthalamic beta (13–30 Hz) local field potentials.",
      causes:
        "Progressive degeneration of dopaminergic neurons in the substantia nigra with α-synuclein Lewy pathology; contributions from aging, monogenic variants (LRRK2, GBA1, SNCA, PRKN), and environmental toxicant exposures (pesticides/solvents).",
      precautions:
        "Dopaminergic medication timing must coordinate carefully with stimulation thresholds to avoid dyskinesias; DBS carries MRI-heating and surgical hardware precautions; focused ultrasound pallidotomy/thalamotomy produces irreversible lesions and requires careful candidate screening (especially for staged bilateral treatments) to minimize dysarthria or gait side effects.",
      achieved:
        "Closed-loop adaptive DBS (Medtronic BrainSense ADAPT-PD, Bronte-Stewart et al., JAMA Neurol. 2025; FDA approved Feb 2025) senses pathological STN beta-band LFP bursts and dynamically titrates stimulation, reducing medication-induced dyskinesia and battery draw. Unilateral GPi MRI-guided focused ultrasound ablation (Krishna et al., NEJM 2023) improved motor function or reduced dyskinesia without craniotomy, with staged bilateral FUS cleared Jul 2025.",
      papers: [
        {
          id: "brontestewart2025",
          citation: "Bronte-Stewart HM et al. — JAMA Neurology (2025)",
          title: "Long-Term Personalized Adaptive Deep Brain Stimulation in Parkinson Disease (ADAPT-PD)",
          finding: "Demonstrated sustained real-world safety and symptom control via closed-loop STN beta-burst aDBS.",
          url: "https://doi.org/10.1001/jamaneurol.2025.2781",
          bibtex: "@article{brontestewart2025adaptpd,\n  author = {Bronte-Stewart, Helen M. and others},\n  title = {Long-Term Personalized Adaptive Deep Brain Stimulation in Parkinson Disease: A Nonrandomized Clinical Trial},\n  journal = {JAMA Neurology},\n  year = {2025},\n  doi = {10.1001/jamaneurol.2025.2781}\n}"
        },
        {
          id: "krishna2023",
          citation: "Krishna V, Fishman PS, Eisenberg HM et al. — NEJM (2023)",
          title: "Trial of Globus Pallidus Focused Ultrasound Ablation in Parkinson's Disease",
          finding: "69% active treatment responder rate at 3 months vs. 32% sham using incisionless FUS.",
          url: "https://doi.org/10.1056/NEJMoa2202721",
          bibtex: "@article{krishna2023fus,\n  author = {Krishna, Vibhor and Fishman, Paul S. and Eisenberg, Howard M. and others},\n  title = {Trial of Globus Pallidus Focused Ultrasound Ablation in Parkinson's Disease},\n  journal = {New England Journal of Medicine},\n  volume = {388},\n  number = {8},\n  pages = {683--693},\n  year = {2023},\n  doi = {10.1056/NEJMoa2202721}\n}"
        }
      ]
    },
    {
      id: "stroke-hemiparesis",
      name: "Post-Stroke Upper-Limb Hemiparesis & Neurorehab",
      category: "Cerebrovascular & Neurorehab",
      maturity: "FDA De Novo (IpsiHand) / RCT Proven",
      modality: "Non-Invasive EEG BCI + FES / Robotic Orthosis",
      circuit: "Primary Motor Cortex (M1), Ipsilesional & Contralesional Premotor Networks, Corticospinal Tract",
      anatomyJump: { tab: "eanatomy", regionId: "part-vascular-territories", label: "Explore Stroke Vascular Maps" },
      description:
        "Chronic weakness or loss of fine hand grasp after ischemic or hemorrhagic stroke (especially Middle Cerebral Artery infarcts). Standard physical therapy plateaus for many survivors beyond 6 months post-stroke.",
      causes:
        "Focal interruption of cerebral blood flow (thromboembolic occlusion, carotid stenosis, small-vessel lacunar disease, or hypertensive/aneurysmal hemorrhage); modifiable drivers include hypertension, atrial fibrillation, diabetes, smoking, and dyslipidemia.",
      precautions:
        "Strict secondary stroke prevention (BP/anticoagulation control) before vigorous rehab; monitor hemiplegic shoulder subluxation/pain, muscle fatigue during FES, and avoid unrealistic promises—BCI neurorehab drives incremental Fugl-Meyer functional gains rather than instant full restoration.",
      achieved:
        "Closed-loop EEG Mu/Beta ERD decoding paired synchronously with Functional Electrical Stimulation (Biasiucci et al., Nat. Commun. 2018) produced significantly greater and lasting upper-limb Fugl-Meyer recovery than sham FES. FDA De Novo-authorized Kandu IpsiHand harnesses contralesional hemispheric signals to drive a robotic hand orthosis at home (2026 NIH BCI-REHAB RCT). g.tec recoveriX combines MI-BCI with FES/avatar neurofeedback.",
      papers: [
        {
          id: "biasiucci2018",
          citation: "Biasiucci A, Leeb R, Millán JDR et al. — Nat. Commun. (2018)",
          title: "Brain-actuated functional electrical stimulation elicits lasting arm motor recovery after stroke",
          finding: "BCI-synchronized FES elicited clinically significant, durable Fugl-Meyer motor recovery and cortical reorganization.",
          url: "https://doi.org/10.1038/s41467-018-04673-z",
          bibtex: "@article{biasiucci2018stroke,\n  author = {Biasiucci, Andrea and Leeb, Robert and Iturrate, Iñaki and Millán, José del R. and others},\n  title = {Brain-actuated functional electrical stimulation elicits lasting arm motor recovery after stroke},\n  journal = {Nature Communications},\n  volume = {9},\n  pages = {2421},\n  year = {2018},\n  doi = {10.1038/s41467-018-04673-z}\n}"
        },
        {
          id: "pfurtscheller1999",
          citation: "Pfurtscheller G & Lopes da Silva FH — Clin. Neurophysiol. (1999)",
          title: "Event-related EEG/MEG synchronization and desynchronization: basic principles",
          finding: "Defined the Mu/Beta ERD biomarker used to trigger stroke-rehab exoskeletons and FES.",
          url: "https://doi.org/10.1016/S1388-2457(99)00141-8",
          bibtex: "@article{pfurtscheller1999erd,\n  author = {Pfurtscheller, Gert and Lopes da Silva, Fernando H.},\n  title = {Event-related EEG/MEG synchronization and desynchronization: basic principles},\n  journal = {Clinical Neurophysiology},\n  volume = {110},\n  number = {11},\n  pages = {1842--1857},\n  year = {1999},\n  doi = {10.1016/S1388-2457(99)00141-8}\n}"
        }
      ]
    },
    {
      id: "limb-amputation-prosthetics",
      name: "Limb Amputation & Missing Sensory Proprioception",
      category: "Prosthetics & Neuro-Robotics",
      maturity: "FDA Registered sEMG / Surgical AMI Clinical",
      modality: "Surface EMG Pattern Recognition & AMI Surgery",
      circuit: "Residual Peripheral Motor Nerves, Spinal Alpha Motor Units, S1 Proprioceptive Spindles & M1",
      anatomyJump: { tab: "brain", regionId: "somatosensory-cortex", label: "Explore S1 Touch/Proprioception" },
      description:
        "Loss of an upper or lower limb severs both efferent motor actuators and afferent muscle-spindle/tendon proprioception, causing severe prosthetic cognitive burden, high device abandonment, and phantom limb pain.",
      causes:
        "Vascular disease & diabetes complications (lower limb), severe industrial/motor trauma (upper limb), sarcoma/oncologic resection, or congenital limb differences.",
      precautions:
        "Monitor residual limb skin integrity under sockets/electrodes, neuromas and phantom-limb pain management, surgical exclusion criteria for AMI reconstruction, and clear user expectations (sEMG pattern recognition requires intact residual peripheral nerves).",
      achieved:
        "MIT's Agonist-Antagonist Myoneural Interface (AMI) surgery reconnected opposing muscles to restore natural proprioception, enabling 41% faster biomimetic walking and terrain adaptation in below-knee amputees (Song & Herr, Nature Medicine 2024) and a tissue-integrated bionic knee (2025). Johns Hopkins proved volitional control + autonomous slip reflexes + cutaneous haptics outperforms visual-only grasp. CMS established HCPCS code L6700 (Apr 2025) alongside Coapt/Ottobock/IBT multi-electrode pattern recognition.",
      papers: [
        {
          id: "song2024ami",
          citation: "Song H, Hsieh TH, Herr HM et al. — Nature Medicine (2024)",
          title: "Continuous neural control of a bionic limb restores biomimetic gait after amputation",
          finding: "AMI neuroprosthetic interface restored biological proprioceptive feedback and natural terrain adaptation.",
          url: "https://doi.org/10.1038/s41591-024-02994-9",
          bibtex: "@article{song2024ami,\n  author = {Song, Hyungeun and Hsieh, Tzu-Hao and Yeon, Seong Ho and Herr, Hugh M. and others},\n  title = {Continuous neural control of a bionic limb restores biomimetic gait after amputation},\n  journal = {Nature Medicine},\n  volume = {30},\n  pages = {2010--2019},\n  year = {2024},\n  doi = {10.1038/s41591-024-02994-9}\n}"
        }
      ]
    },
    {
      id: "geographic-atrophy-blindness",
      name: "Geographic Atrophy (Advanced Dry AMD) & Retinal Blindness",
      category: "Sensory & Visual Prosthetics",
      maturity: "CE Mark Commercial (EU) / Pivotal NEJM Trial",
      modality: "Subretinal Photovoltaic Microchip + AR Glasses",
      circuit: "Outer Photoreceptors (Lost) → Inner Bipolar/Ganglion Retinal Neurons → Optic Nerve → Occipital Cortex (V1)",
      anatomyJump: { tab: "brain", regionId: "occipital-lobe", label: "Explore Occipital Visual Cortex" },
      description:
        "Advanced dry age-related macular degeneration (AMD) destroys central macular photoreceptors while sparing inner retinal bipolar cells and visual cortex—causing central legal blindness despite preserved peripheral vision.",
      causes:
        "Aging, retinal pigment epithelium oxidative/complement inflammation (e.g., CFH/ARMS2 risk alleles), smoking, and cardiovascular risk factors.",
      precautions:
        "Requires intact inner retinal layers and optic nerve (patients with total optic nerve atrophy require cortical V1 implants instead); subretinal surgery carries transient IOP elevation/hemorrhage risks, and restored vision is monochrome/low-resolution prosthetic reading vision requiring visual rehabilitation training.",
      achieved:
        "Science Corp's PRIMA wireless 2×2 mm photovoltaic subretinal microchip paired with near-infrared projection glasses restored central prosthetic letter/word reading across >80% of treated geographic-atrophy patients at 12 months in a pivotal NEJM trial (Holz, Palanker, Sahel et al., 2025/2026) with durable 36-month outcomes (Oct 2026) and CE Mark clearance.",
      papers: [
        {
          id: "holz2025prima",
          citation: "Holz FG, Palanker D, Sahel JA et al. — NEJM (2025/2026)",
          title: "Subretinal Photovoltaic Implant to Restore Vision in Geographic Atrophy Due to AMD",
          finding: "PRIMA wireless subretinal array restored meaningful central letter acuity in geographic atrophy.",
          url: "https://doi.org/10.1056/NEJMoa2501396",
          bibtex: "@article{holz2025prima,\n  author = {Holz, Frank G. and Palanker, Daniel and Sahel, José-Alain and others},\n  title = {Subretinal Photovoltaic Implant to Restore Vision in Geographic Atrophy Due to AMD},\n  journal = {New England Journal of Medicine},\n  volume = {394},\n  number = {3},\n  pages = {232--242},\n  year = {2026},\n  doi = {10.1056/NEJMoa2501396}\n}"
        }
      ]
    },
    {
      id: "tbi-memory-impairment",
      name: "Moderate-to-Severe TBI: Executive & Memory Impairment",
      category: "Neurotrauma & Cognitive Recovery",
      maturity: "FDA Breakthrough / Phase 1–2 Trials",
      modality: "Closed-Loop Hippocampal/Temporal & Central Thalamic DBS",
      circuit: "Central Lateral Thalamus (Fronto-Striatal Arousal), Hippocampus & Lateral Temporal Cortex",
      anatomyJump: { tab: "eanatomy", regionId: "case-proc-hemorrhage", label: "Inspect Head Trauma Scans" },
      description:
        "Chronic cognitive slowing, attentional fatigability, and episodic memory encoding failure persisting years after moderate-to-severe traumatic brain injury due to diffuse axonal shearing across thalamic and medial temporal hubs.",
      causes:
        "Blunt or blast deceleration trauma causing diffuse axonal injury (DAI), contusions, intracranial hemorrhage, secondary hypoxia/ICP elevation, and chronic white-matter disconnection.",
      precautions:
        "Wait until neurological baseline stabilizes post-trauma before elective neuromodulation; exclude progressive hydrocephalus or uncontrolled post-traumatic seizures; memory implants augment specific encoding epochs and do not reverse structural tissue loss.",
      achieved:
        "Phase 1 central lateral thalamic DBS safely improved executive processing speed (Trail Making Test Part B by ~32% average) years after injury (Schiff et al., Nature Medicine 2023). Separately, closed-loop temporal-cortex stimulation triggered only during predicted memory lapses rescued word recall by ~15% (Ezzyat & Kahana et al., Nat. Commun. 2018), underpinning Nia Therapeutics' FDA Breakthrough 60-ch SNS memory system.",
      papers: [
        {
          id: "schiff2023tbi",
          citation: "Schiff ND, Giacino JT, Butson CR et al. — Nature Medicine (2023)",
          title: "Thalamic deep brain stimulation in traumatic brain injury: a phase 1 feasibility study",
          finding: "Continuous central lateral thalamic DBS improved chronic executive attention years after msTBI.",
          url: "https://doi.org/10.1038/s41591-023-02638-4",
          bibtex: "@article{schiff2023tbi,\n  author = {Schiff, Nicholas D. and Giacino, Joseph T. and Butson, Christopher R. and others},\n  title = {Thalamic deep brain stimulation in traumatic brain injury: a phase 1, randomized feasibility study},\n  journal = {Nature Medicine},\n  volume = {29},\n  number = {12},\n  pages = {3162--3174},\n  year = {2023},\n  doi = {10.1038/s41591-023-02638-4}\n}"
        },
        {
          id: "ezzyat2018memory",
          citation: "Ezzyat Y, Wanda PA, Kahana MJ et al. — Nat. Commun. (2018)",
          title: "Closed-loop stimulation of temporal cortex rescues functional networks and improves memory",
          finding: "Machine-learning-triggered stimulation during low-encoding states improved episodic word recall ~15%.",
          url: "https://doi.org/10.1038/s41467-017-02753-0",
          bibtex: "@article{ezzyat2018memory,\n  author = {Ezzyat, Youssef and Wanda, Paul A. and Levy, Deborah F. and Kahana, Michael J. and others},\n  title = {Closed-loop stimulation of temporal cortex rescues functional networks and improves memory},\n  journal = {Nature Communications},\n  volume = {9},\n  pages = {365},\n  year = {2018},\n  doi = {10.1038/s41467-017-02753-0}\n}"
        }
      ]
    },
    {
      id: "alzheimers-dementia",
      name: "Alzheimer's Disease & Progressive Network Decline",
      category: "Neurodegenerative & Communication",
      maturity: "Preclinical Mechanistic / Early Clinical Trials",
      modality: "40 Hz Gamma Sensory / Temporal Interference / qEEG Tracking",
      circuit: "Hippocampus, Entorhinal Cortex, Default Mode Network (PCC/mPFC) & Glymphatic Clearance Pathways",
      anatomyJump: { tab: "eanatomy", regionId: "case-fazekas", label: "Inspect Dementia & WMH MRI" },
      description:
        "Most common cause of progressive dementia, marked by episodic memory loss, visuospatial disorientation, network slowing on EEG (loss of fast alpha/gamma rhythms), and progressive medial temporal atrophy.",
      causes:
        "Multifactorial cascade involving extracellular Amyloid-β plaques, hyperphosphorylated Tau neurofibrillary tangles, neuroinflammation, vascular dysfunction, aging, and APOE ε4 genetic susceptibility.",
      precautions:
        "Patients with seizure susceptibility should be screened before bright 40 Hz flicker; non-invasive gamma/ultrasound neuromodulation remains investigational (does not replace approved disease-modifying antibodies or standard care); qEEG biomarkers act strictly as decision support, not standalone diagnosis.",
      achieved:
        "Mechanistic Nature research showed multisensory 40 Hz gamma stimulation accelerates aquaporin-4-mediated glymphatic amyloid clearance in AD mouse models (Murdock & Tsai, Nature 2024), while non-invasive Temporal Interference reached deep human hippocampus without surgery (Violante et al., Nat. Neurosci. 2023). Foundation models over >200k qEEG scans (Firefly) and Kernel Flow 2 target objective longitudinal decline tracking.",
      papers: [
        {
          id: "murdock2024gamma",
          citation: "Murdock MH, Yang CY, Tsai LH et al. — Nature (2024)",
          title: "Multisensory gamma stimulation promotes glymphatic clearance of amyloid",
          finding: "40 Hz audiovisual stimulation mobilized VIP interneurons and arterial pulsatility to clear brain amyloid.",
          url: "https://doi.org/10.1038/s41586-024-07132-6",
          bibtex: "@article{murdock2024gamma,\n  author = {Murdock, Mitchell H. and Yang, Cheng-Yi and Sun, Na and Tsai, Li-Huei and others},\n  title = {Multisensory gamma stimulation promotes glymphatic clearance of amyloid},\n  journal = {Nature},\n  volume = {627},\n  pages = {149--156},\n  year = {2024},\n  doi = {10.1038/s41586-024-07132-6}\n}"
        },
        {
          id: "violante2023ti",
          citation: "Violante IR, Alania K, Grossman N et al. — Nat. Neurosci. (2023)",
          title: "Non-invasive temporal interference electrical stimulation of the human hippocampus",
          finding: "Demonstrated focal non-invasive modulation of deep human hippocampal memory activity.",
          url: "https://doi.org/10.1038/s41593-023-01456-8",
          bibtex: "@article{violante2023ti,\n  author = {Violante, Ines R. and Alania, Ketevan and Cassara, Antonino M. and others},\n  title = {Non-invasive temporal interference electrical stimulation of the human hippocampus},\n  journal = {Nature Neuroscience},\n  volume = {26},\n  pages = {1994--2004},\n  year = {2023},\n  doi = {10.1038/s41593-023-01456-8}\n}"
        }
      ]
    },
    {
      id: "treatment-resistant-depression",
      name: "Treatment-Resistant Major Depression (TRD)",
      category: "Neuropsychiatric Neuromodulation",
      maturity: "FDA Cleared (SAINT fMRI-TMS) / Research DBS",
      modality: "fMRI-Targeted Accelerated iTBS / Adaptive SCC-DBS",
      circuit: "Left Dorsolateral Prefrontal Cortex (dlPFC) ↔ Subgenual Anterior Cingulate Cortex (SCC / Brodmann 25)",
      anatomyJump: { tab: "brain", regionId: "prefrontal-cortex", label: "Explore Prefrontal Targets" },
      description:
        "Major depressive disorder failing to remit after ≥2 adequate antidepressant trials, characterized by persistent anhedonia, psychomotor dysregulation, and hyper-connectivity in subgenual cingulate mood networks.",
      causes:
        "Biopsychosocial dysregulation across monoaminergic/glutamatergic neurotransmission, HPA-axis stress sensitization, fronto-limbic circuit imbalance, genetic vulnerability, and chronic psychosocial trauma.",
      precautions:
        "Screen strictly for seizure history, metallic intracranial/cochlear implants, bipolar switch risk (manic/hypomanic emergence), and acute suicidality before accelerated TMS or investigational DBS. Note: under the EU AI Act (effective Feb 2025), emotion-inferring AI is prohibited in workplace/educational settings.",
      achieved:
        "Stanford Neuromodulation Therapy (SAINT: personalized resting-state fMRI connectivity targeting left dlPFC most anti-correlated with SCC; 50 high-dose iTBS sessions over 5 days) achieved 79% remission in active-arm double-blind RCT vs. 13% sham (Cole & Williams et al., Am J Psychiatry 2022) and earned FDA clearance, integrated into neuronavigated robotic TMS setups.",
      papers: [
        {
          id: "cole2022saint",
          citation: "Cole EJ, Phillips AL, Williams NR et al. — Am. J. Psychiatry (2022)",
          title: "Stanford Neuromodulation Therapy (SNT): A Double-Blind Randomized Controlled Trial",
          finding: "Personalized fMRI-guided 5-day accelerated iTBS produced rapid 79% remission in TRD.",
          url: "https://doi.org/10.1176/appi.ajp.2021.20101429",
          bibtex: "@article{cole2022saint,\n  author = {Cole, Eleanor J. and Phillips, Angela L. and Bentzley, Brandon S. and Williams, Nolan R. and others},\n  title = {Stanford Neuromodulation Therapy (SNT): A Double-Blind Randomized Controlled Trial},\n  journal = {American Journal of Psychiatry},\n  volume = {179},\n  number = {2},\n  pages = {132--141},\n  year = {2022},\n  doi = {10.1176/appi.ajp.2021.20101429}\n}"
        }
      ]
    },
    {
      id: "refractory-chronic-pain",
      name: "Refractory Chronic Neuropathic Pain",
      category: "Pain & Sensory Circuits",
      maturity: "First-in-Human Biomarker Clinical Trial",
      modality: "Intracranial ACC / OFC Biomarker-Driven DBS",
      circuit: "Anterior Cingulate Cortex (ACC), Orbitofrontal Cortex (OFC) & Ventral Striatum",
      anatomyJump: { tab: "brain", regionId: "frontal-lobe", label: "Explore Frontal/ACC Circuits" },
      description:
        "Debilitating persistent pain lasting months to years after nerve, phantom-limb, or post-stroke central injury that remains unresponsive to pharmacotherapy and conventional spinal cord stimulation.",
      causes:
        "Peripheral/central somatosensory deafferentation, post-stroke thalamic syndrome, spinal cord hyperexcitability, and maladaptive cortical affective-valuation remodeling in ACC/OFC circuits.",
      precautions:
        "Intracranial pain DBS remains investigational and requires multidisciplinary pain-psychiatry evaluation to separate nociceptive, neuropathic, and affective contributors, mitigate surgical complications, and avoid unilateral dependency on subjective biomarkers.",
      achieved:
        "Shirvalkar et al. (Nature Neuroscience 2023) achieved the first long-term, at-home chronic recordings of human chronic pain states directly from OFC and ACC implants—showing Orbitofrontal delta/low-frequency power robustly predicted real-world chronic pain flares differently from acute evoked thermal pain in the ACC.",
      papers: [
        {
          id: "shirvalkar2023pain",
          citation: "Shirvalkar P, Prosky J, Chang EF et al. — Nat. Neurosci. (2023)",
          title: "First-in-human prediction of chronic pain state using intracranial neural biomarkers",
          finding: "Identified sustained Orbitofrontal Cortex (OFC) signatures tracking daily chronic neuropathic pain.",
          url: "https://doi.org/10.1038/s41593-023-01338-z",
          bibtex: "@article{shirvalkar2023pain,\n  author = {Shirvalkar, Prasad and Prosky, Jordan and Chin, Gregory and others},\n  title = {First-in-human prediction of chronic pain state using intracranial neural biomarkers},\n  journal = {Nature Neuroscience},\n  volume = {26},\n  pages = {1090--1099},\n  year = {2023},\n  doi = {10.1038/s41593-023-01338-z}\n}"
        }
      ]
    },
    {
      id: "glioblastoma-neuro-oncology",
      name: "Glioblastoma & Eloquent-Cortex Brain Tumors",
      category: "Neuro-Oncology & Bioelectronics",
      maturity: "FDA Approved (TTFields) / FIH Graphene BCI",
      modality: "Tumor-Treating Fields (TTFields) & Graphene ECoG Mapping",
      circuit: "Tumor Microenvironment & Adjacent Eloquent Sensorimotor / Language Cortices",
      anatomyJump: { tab: "eanatomy", regionId: "case-meningioma", label: "Inspect Neuro-Oncology Case" },
      description:
        "Aggressive primary astrocytic malignancy infiltrating eloquent white matter and cortex, demanding maximal safe surgical resection alongside precise preservation of speech and motor pathways.",
      causes:
        "Somatic glial mutations (IDH-wildtype TERT/EGFR/PTEN alterations, MGMT promoter status); known risk modifiers include ionizing cranial radiation and rare hereditary cancer syndromes.",
      precautions:
        "Array placement (Optune TTFields) requires scalp shaving and dermatitis surveillance; awake/intraoperative graphene or Layer 7 cortical mapping requires neurosurgical team coordination and careful differentiation between tumor-induced hyperexcitability and artifact.",
      achieved:
        "Alternating intermediate-frequency (200 kHz) Tumor-Treating Fields + temozolomide significantly extended overall survival in the Phase 3 EF-14 RCT (Stupp et al., JAMA 2017; median OS 20.9 vs. 16.0 mos). In 2026, INBRAIN Neuroelectronics completed first-in-human clinical graphene cortical mapping (NCT06368310) with micron-scale tumor-boundary precision, while Coherence Neuro advances adaptive bioelectronic tumor monitoring.",
      papers: [
        {
          id: "stupp2017ttfields",
          citation: "Stupp R, Taillibert S, Kanner A et al. — JAMA (2017)",
          title: "Effect of Tumor-Treating Fields Plus Maintenance Temozolomide on Survival in Glioblastoma",
          finding: "Added 200 kHz wearable electric-field arrays significantly extended median and 5-year GBM survival.",
          url: "https://doi.org/10.1001/jama.2017.18718",
          bibtex: "@article{stupp2017ttfields,\n  author = {Stupp, Roger and Taillibert, Sophie and Kanner, Andrew and others},\n  title = {Effect of Tumor-Treating Fields Plus Maintenance Temozolomide vs Maintenance Temozolomide Alone on Survival in Patients With Glioblastoma: A Randomized Clinical Trial},\n  journal = {JAMA},\n  volume = {318},\n  number = {23},\n  pages = {2306--2316},\n  year = {2017},\n  doi = {10.1001/jama.2017.18718}\n}"
        }
      ]
    }
  ];

  const DISORDER_CATS = [
    "All",
    "Neurodegenerative & Communication",
    "Motor & Neurotrauma",
    "Epilepsy & Seizure Networks",
    "Movement Disorders",
    "Cerebrovascular & Neurorehab",
    "Prosthetics & Neuro-Robotics",
    "Sensory & Visual Prosthetics",
    "Neurotrauma & Cognitive Recovery",
    "Neuropsychiatric Neuromodulation",
    "Pain & Sensory Circuits",
    "Neuro-Oncology & Bioelectronics"
  ];

  const state = {
    category: "All",
    search: "",
    view: "cards" // "cards" | "matrix"
  };

  function dEsc(v) {
    return String(v ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function downloadFile(filename, content, mime = "text/plain;charset=utf-8") {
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

  function getFiltered() {
    const q = state.search.trim().toLowerCase();
    return DISORDERS_CATALOG.filter((d) => {
      if (state.category !== "All" && d.category !== state.category) return false;
      if (!q) return true;
      const paperStr = d.papers.map((p) => `${p.title} ${p.citation} ${p.finding}`).join(" ");
      return `${d.name} ${d.category} ${d.maturity} ${d.modality} ${d.circuit} ${d.description} ${d.causes} ${d.precautions} ${d.achieved} ${paperStr}`
        .toLowerCase()
        .includes(q);
    });
  }

  function maturityBadgeClass(maturity) {
    const m = maturity.toLowerCase();
    if (m.includes("approved") || m.includes("de novo") || m.includes("commercial") || m.includes("cleared")) {
      return "dis-mat-approved";
    }
    if (m.includes("pivotal") || m.includes("breakthrough") || m.includes("rct")) {
      return "dis-mat-pivotal";
    }
    return "dis-mat-research";
  }

  function renderMarkup() {
    const list = getFiltered();
    const totalPapers = DISORDERS_CATALOG.reduce((acc, d) => acc + d.papers.length, 0);

    const kpisHtml = `
      <div class="kb-kpi-row">
        <div class="kb-kpi"><span class="kb-kpi-v">${DISORDERS_CATALOG.length}</span><span class="kb-kpi-l">Clinical Conditions Covered</span></div>
        <div class="kb-kpi"><span class="kb-kpi-v">${totalPapers}</span><span class="kb-kpi-l">Verified Peer-Reviewed Solution Papers</span></div>
        <div class="kb-kpi"><span class="kb-kpi-v">Causes + Risks</span><span class="kb-kpi-l">Pathophysiology, Precautions &amp; Contraindications</span></div>
        <div class="kb-kpi"><span class="kb-kpi-v">Clinical Maturity</span><span class="kb-kpi-l">Separates FDA/CE Clearances from Early Trials</span></div>
      </div>
    `;

    const controlsHtml = `
      <div class="kb-card">
        <div class="kb-card-top">
          <div>
            <h4>Filter Disorders, Solutions &amp; Clinical Research (${list.length} / ${DISORDERS_CATALOG.length})</h4>
            <p class="kb-sub">Search any condition (e.g. ALS, epilepsy, stroke, depression, pain, PRIMA, DBS), open verified DOI papers, or export BibTeX/Markdown.</p>
          </div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;align-items:center;">
            <button type="button" class="pill-opt ${state.view === "cards" ? "active" : ""}" data-dis-view="cards">Dossiers</button>
            <button type="button" class="pill-opt ${state.view === "matrix" ? "active" : ""}" data-dis-view="matrix">Evidence Table</button>
            <button type="button" class="btn" data-dis-export="bib">⬇ .bib</button>
            <button type="button" class="btn" data-dis-export="md">⬇ .md</button>
          </div>
        </div>

        <div class="kb-toolbar">
          <input id="dis-search-input" class="kb-input" style="max-width:420px;flex:1 1 280px;" type="search" placeholder="Search disease, cause, precaution, author, DOI, modality…" value="${dEsc(state.search)}" aria-label="Search neurological disorders and research papers" />
          <div class="kb-filter-pills">
            ${DISORDER_CATS.map((c) => `
              <button type="button" class="kb-pill ${state.category === c ? "active" : ""}" data-dis-cat="${dEsc(c)}">${dEsc(c)}</button>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    let bodyHtml = "";
    if (!list.length) {
      bodyHtml = `<div class="kb-card"><p class="kb-empty">No disorders matched "${dEsc(state.search)}". Try searching <em>epilepsy</em>, <em>stroke</em>, <em>speech</em>, <em>Parkinson</em>, or <em>pain</em>.</p></div>`;
    } else if (state.view === "matrix") {
      bodyHtml = `
        <div class="kb-card">
          <div class="kb-table-wrap">
            <table class="kb-table">
              <thead>
                <tr>
                  <th>Disorder</th>
                  <th>Neural Circuit</th>
                  <th>Key Modality &amp; Maturity</th>
                  <th>Scientific Progress &amp; Limits</th>
                  <th>Primary Papers (DOI)</th>
                </tr>
              </thead>
              <tbody>
                ${list.map((d) => `
                  <tr>
                    <td><strong>${dEsc(d.name)}</strong><br><span class="kb-gloss-cat">${dEsc(d.category)}</span></td>
                    <td>${dEsc(d.circuit)}</td>
                    <td><span class="dis-mat-tag ${maturityBadgeClass(d.maturity)}">${dEsc(d.maturity)}</span><div style="margin-top:0.35rem;font-size:0.78rem;">${dEsc(d.modality)}</div></td>
                    <td>${dEsc(d.achieved)}<div class="dis-prec-inline"><strong>Precaution:</strong> ${dEsc(d.precautions)}</div></td>
                    <td>
                      <div class="dis-paper-stack">
                        ${d.papers.map((p) => `
                          <a class="kb-act-link" href="${dEsc(p.url)}" target="_blank" rel="noopener noreferrer">${dEsc(p.citation)} ↗</a>
                        `).join("")}
                      </div>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="dis-grid">
          ${list.map((d) => `
            <article class="dis-card" id="dis-card-${dEsc(d.id)}">
              <div class="dis-card-head">
                <div>
                  <span class="kb-badge-mini">${dEsc(d.category.toUpperCase())} · ${dEsc(d.modality.toUpperCase())}</span>
                  <h4>${dEsc(d.name)}</h4>
                </div>
                <span class="dis-mat-tag ${maturityBadgeClass(d.maturity)}">${dEsc(d.maturity)}</span>
              </div>

              <p class="dis-overview">${dEsc(d.description)}</p>
              <div class="dis-circuit-row">
                <span><strong>Neural Circuitry:</strong> ${dEsc(d.circuit)}</span>
                ${d.anatomyJump ? `<button type="button" class="kb-act-btn" data-dis-jump-tab="${dEsc(d.anatomyJump.tab)}" data-dis-jump-id="${dEsc(d.anatomyJump.regionId)}">${dEsc(d.anatomyJump.label)} →</button>` : ""}
              </div>

              <div class="dis-columns">
                <div class="dis-box">
                  <span class="dis-box-label">CAUSES &amp; PATHOPHYSIOLOGY</span>
                  <p>${dEsc(d.causes)}</p>
                </div>
                <div class="dis-box dis-box-warn">
                  <span class="dis-box-label">PRECAUTIONS, SAFETY &amp; LIMITS</span>
                  <p>${dEsc(d.precautions)}</p>
                </div>
              </div>

              <div class="dis-box dis-box-achieved">
                <span class="dis-box-label">SCIENTIFIC &amp; CLINICAL PROGRESS ACHIEVED</span>
                <p>${dEsc(d.achieved)}</p>
              </div>

              <div class="dis-papers-block">
                <div class="dis-papers-title">KEY PEER-REVIEWED RESEARCH PAPERS SOLVING THIS CONDITION</div>
                <div class="dis-paper-list">
                  ${d.papers.map((p) => `
                    <div class="dis-paper-row">
                      <div class="dis-paper-meta">
                        <strong>${dEsc(p.title)}</strong>
                        <span>${dEsc(p.citation)} — ${dEsc(p.finding)}</span>
                      </div>
                      <div class="kb-paper-acts">
                        <a class="kb-act-link" href="${dEsc(p.url)}" target="_blank" rel="noopener noreferrer">DOI / Paper ↗</a>
                        <button type="button" class="kb-act-btn" data-dis-bib="${dEsc(p.id)}">⎘ BibTeX</button>
                      </div>
                    </div>
                  `).join("")}
                </div>
              </div>
            </article>
          `).join("")}
        </div>
      `;
    }

    return `
      <div class="kb-ch-head">
        <span class="kb-kicker">TRANSLATIONAL CLINICAL EVIDENCE · DISEASES, CAUSES, PRECAUTIONS &amp; PAPERS</span>
        <h3>Neurological Disorders, Mechanisms &amp; Research Solutions</h3>
        <p>Structured, evidence-grounded dossiers linking neurological, psychiatric, and neuro-oncologic conditions with underlying neural circuitry, biological causes, safety precautions, scientific breakthroughs achieved, and primary peer-reviewed papers. <em>Educational &amp; research reference only — not medical advice.</em></p>
      </div>
      ${kpisHtml}
      ${controlsHtml}
      ${bodyHtml}
    `;
  }

  function findPaperById(pid) {
    for (const d of DISORDERS_CATALOG) {
      const p = d.papers.find((x) => x.id === pid);
      if (p) return p;
    }
    return null;
  }

  function bindContainer(container) {
    if (!container) return;

    const searchInput = container.querySelector("#dis-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        const pos = e.target.selectionStart;
        state.search = e.target.value;
        renderDisordersInto(container, true, pos);
      });
    }

    container.querySelectorAll("[data-dis-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.disCat;
        renderDisordersInto(container);
      });
    });

    container.querySelectorAll("[data-dis-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.disView;
        renderDisordersInto(container);
      });
    });

    container.querySelectorAll("[data-dis-bib]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const p = findPaperById(btn.dataset.disBib);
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

    container.querySelectorAll("[data-dis-export]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const list = getFiltered();
        const kind = btn.dataset.disExport;
        if (kind === "bib") {
          const seen = new Set();
          const bibs = [];
          list.forEach((d) => {
            d.papers.forEach((p) => {
              if (!seen.has(p.id)) {
                seen.add(p.id);
                bibs.push(p.bibtex);
              }
            });
          });
          downloadFile("neurological_disorders_papers.bib", bibs.join("\n\n") + "\n");
        } else {
          const lines = [
            "# Neurological Disorders, Mechanisms & Peer-Reviewed BCI/Neurotech Solutions",
            "",
            "*Educational & research reference only — not intended for clinical diagnosis.*",
            "",
            ...list.flatMap((d) => [
              `## ${d.name} (${d.maturity})`,
              `- **Category:** ${d.category} | **Modality:** ${d.modality}`,
              `- **Circuitry:** ${d.circuit}`,
              `- **Description:** ${d.description}`,
              `- **Causes:** ${d.causes}`,
              `- **Precautions & Limits:** ${d.precautions}`,
              `- **Scientific Progress:** ${d.achieved}`,
              `- **Key Research Papers:**`,
              ...d.papers.map((p) => `  - **${p.citation}** — *${p.title}*: ${p.finding} ([DOI](${p.url}))`),
              ""
            ])
          ];
          downloadFile("neurological_disorders_guide.md", lines.join("\n"), "text/markdown;charset=utf-8");
        }
      });
    });

    container.querySelectorAll("[data-dis-jump-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.disJumpTab;
        const targetId = btn.dataset.disJumpId;
        if (typeof window.switchTab === "function") window.switchTab(tab);
        if (tab === "brain" && targetId && typeof BRAIN_REGIONS !== "undefined") {
          const idx = BRAIN_REGIONS.findIndex((r) => r.id === targetId);
          if (idx >= 0 && typeof selectRegionByIndex === "function") {
            selectRegionByIndex(idx);
          }
        } else if (tab === "eanatomy" && targetId && typeof openPacsViewer === "function") {
          openPacsViewer(targetId);
        }
      });
    });
  }

  function renderDisordersInto(container, restoreFocus = false, selPos = null) {
    if (!container) return;
    container.innerHTML = renderMarkup();
    bindContainer(container);
    // Sync the alternate mount (if both tab & KB Ch.10 exist, keep state consistent on tab switch)
    if (restoreFocus) {
      const inp = container.querySelector("#dis-search-input");
      if (inp) {
        inp.focus();
        if (typeof selPos === "number" && inp.setSelectionRange) {
          inp.setSelectionRange(selPos, selPos);
        }
      }
    }
  }

  window.BioScanDisorders = {
    catalog: DISORDERS_CATALOG,
    renderStandalone: () => {
      const el = document.getElementById("disorders-root");
      if (el) renderDisordersInto(el);
    },
    renderInto: (el) => renderDisordersInto(el),
    focusDisorder: (id) => {
      state.category = "All";
      state.search = "";
      state.view = "cards";
      if (typeof window.switchTab === "function") window.switchTab("disorders");
      const el = document.getElementById("disorders-root");
      if (el) {
        renderDisordersInto(el);
        setTimeout(() => {
          document.getElementById(`dis-card-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 80);
      }
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    window.BioScanDisorders.renderStandalone();
  });
})();
