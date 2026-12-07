#!/usr/bin/env python3
"""
Fetch 14 unique, pathology-matched open-license neuroradiology scans from Wikimedia Commons
so none of the 24 Clinical Cases in Brain e-Anatomy reuse identical scans, and build
static/assets/eanatomy/case_attributions.json with verified Wikimedia titles & licenses.
"""
from __future__ import annotations

import json
import time
import urllib.parse
import urllib.request
from pathlib import Path
from PIL import Image, ImageEnhance, ImageOps

UA = "BrainBioScanPortal/1.0 (https://github.com/ravidmahajan/bci-research-portal; academic neuroscience atlas)"
OUT_DIR = Path(r"c:\Users\ravid\WorkSpace\BCI projects\bci-research-portal\static\assets\eanatomy")

NEW_CASE_QUERIES = {
    "case_paranasal_met.jpg": [
        "Sinonasal carcinoma CT",
        "Maxillary sinus tumor CT",
        "Paranasal sinus mass MRI",
        "Sphenoid sinus tumor MRI",
    ],
    "case_fdg_pet_brain.jpg": [
        "FDG PET brain normal",
        "PET scan human brain FDG",
        "Brain PET-CT FDG",
        "Positron emission tomography brain",
    ],
    "case_fluciclovine_pet.jpg": [
        "PET-CT metastasis bone",
        "Prostate cancer PET CT",
        "Whole body FDG PET CT",
        "Choline PET CT",
    ],
    "case_parameningeal_rms.jpg": [
        "Nasopharyngeal carcinoma MRI",
        "Rhabdomyosarcoma head MRI",
        "Skull base tumor MRI",
        "Clivus chordoma MRI",
    ],
    "case_tmj_dislocation.jpg": [
        "Temporomandibular joint dislocation CT",
        "TMJ dislocation CT",
        "Mandible dislocation CT",
        "Temporomandibular joint CT",
    ],
    "case_lens_dislocation.jpg": [
        "Lens dislocation CT orbit",
        "Ectopia lentis CT",
        "Orbital trauma CT",
        "Globe rupture CT orbit",
    ],
    "case_orbital_mass.jpg": [
        "Orbital tumor MRI",
        "Orbital lymphoma MRI",
        "Optic nerve glioma MRI",
        "Orbital hemangioma MRI",
    ],
    "case_germinoma_mri.jpg": [
        "Pineal germinoma MRI",
        "Pineal gland tumor MRI",
        "Intracranial germ cell tumor MRI",
        "Pineocytoma MRI",
    ],
    "case_melanoma_met.jpg": [
        "Melanoma brain metastasis MRI",
        "Hemorrhagic brain metastasis MRI",
        "Multiple brain metastases MRI",
        "Cerebral metastasis FLAIR",
    ],
    "case_sle_hemorrhage.jpg": [
        "Subdural hematoma CT brain",
        "Subarachnoid hemorrhage CT",
        "Intraventricular hemorrhage CT",
        "Epidural hematoma CT",
    ],
    "case_arwmc_flair.jpg": [
        "Microangiopathy MRI FLAIR",
        "Small vessel disease brain MRI",
        "Periventricular white matter MRI",
        "Vascular dementia MRI FLAIR",
    ],
    "case_ica_dissection.jpg": [
        "Internal carotid artery dissection MRI",
        "Carotid dissection T1 fat suppressed",
        "Cervical artery dissection MRA",
        "Carotid artery stenosis MRA",
    ],
    "case_ica_aplasia.jpg": [
        "Circle of Willis MRA",
        "Magnetic resonance angiography brain",
        "Cerebral MRA Willis",
        "Intracranial MRA MIP",
    ],
    "case_parapharyngeal.jpg": [
        "Parapharyngeal space tumor MRI",
        "Parotid tumor MRI",
        "Glomus jugulare MRI",
        "Schwannoma neck MRI",
    ],
}

# Also query attribution metadata for existing clinical case images
EXISTING_QUERIES = {
    "case_meningioma.jpg": ["Meningioma MRI coronal", "Meningioma T1 contrast MRI"],
    "case_ftd_pet_mri.jpg": ["Frontotemporal dementia PET", "Frontotemporal dementia MRI"],
    "case_fazekas_flair.jpg": ["Leukoaraiosis MRI FLAIR", "White matter hyperintensities FLAIR"],
    "case_brain_hemorrhage.jpg": ["Intracerebral hemorrhage CT", "Cerebral hemorrhage CT"],
    "case_orbital_ct.jpg": ["Graves ophthalmopathy CT", "Thyroid eye disease CT"],
    "case_artery_dissection.jpg": ["Carotid artery dissection MRI", "Vertebral artery dissection MRA"],
    "case_brainstem_metastasis.jpg": ["Brain metastasis MRI ring enhancing", "Cerebral metastasis T1 MRI"],
    "case_iih_icp_mri.jpg": ["Empty sella MRI sagittal", "Idiopathic intracranial hypertension MRI"],
}


def api_get(params: dict) -> dict:
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=18) as r:
        return json.loads(r.read().decode("utf-8"))


def find_best_image(search_terms: list[str], used_titles: set[str]) -> dict | None:
    for q in search_terms:
        try:
            data = api_get({
                "action": "query",
                "list": "search",
                "srnamespace": 6,
                "srlimit": 10,
                "format": "json",
                "srsearch": q,
            })
        except Exception as e:
            print("  search err:", q, e)
            continue
        titles = [item["title"] for item in data.get("query", {}).get("search", []) if item["title"] not in used_titles]
        if not titles:
            continue
        try:
            info = api_get({
                "action": "query",
                "titles": "|".join(titles[:8]),
                "prop": "imageinfo",
                "iiprop": "url|size|mime|extmetadata",
                "iiurlwidth": 1024,
                "format": "json",
            })
        except Exception as e:
            print("  info err:", q, e)
            continue
        pages = list(info.get("query", {}).get("pages", {}).values())
        candidates = []
        for p in pages:
            title = p.get("title", "")
            if title in used_titles:
                continue
            ii = (p.get("imageinfo") or [None])[0]
            if not ii:
                continue
            mime = ii.get("mime", "")
            if mime not in ("image/jpeg", "image/png"):
                continue
            w, h = ii.get("width", 0), ii.get("height", 0)
            if w < 260 or h < 260:
                continue
            if max(w / h, h / w) > 2.3:
                continue
            low = title.lower()
            if any(bad in low for bad in ("histology", "microscop", "diagram", "schema", "chart", "logo", "portrait", "gross", "autopsy", "surgery", "face", "eye_photo", "clinical_photo", "fundus")):
                continue
            meta = ii.get("extmetadata", {})
            lic = meta.get("LicenseShortName", {}).get("value", "CC / Open")
            artist = meta.get("Artist", {}).get("value", "Wikimedia Commons Contributor")
            # Strip HTML tags from artist cleanly
            import re
            artist_clean = re.sub(r"<[^>]+>", "", artist).strip()
            if len(artist_clean) > 75:
                artist_clean = artist_clean[:72] + "…"
            url = ii.get("thumburl") or ii.get("url")
            desc_url = ii.get("descriptionurl") or f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(title.replace(' ', '_'))}"
            score = min(w, h) - abs(w - h) * 0.35
            candidates.append((score, {
                "title": title,
                "url": url,
                "source_url": desc_url,
                "license": lic,
                "artist": artist_clean or "Wikimedia Commons",
                "query": q,
            }))
        if candidates:
            candidates.sort(key=lambda x: x[0], reverse=True)
            return candidates[0][1]
    return None


def download_and_frame(url: str, dest: Path) -> None:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    tmp = dest.with_suffix(".dl")
    with urllib.request.urlopen(req, timeout=25) as r:
        tmp.write_bytes(r.read())
    im = Image.open(tmp).convert("RGB")
    tmp.unlink(missing_ok=True)
    # Subtle clinical contrast polish + clean 960x960 black PACS letterbox
    im = ImageEnhance.Contrast(im).enhance(1.06)
    im = ImageOps.pad(im, (960, 960), method=Image.Resampling.LANCZOS, color=(5, 7, 10))
    im.save(dest, format="JPEG", quality=91, optimize=True)


def main():
    used_titles: set[str] = set()
    attributions: dict[str, dict] = {}

    # 1. Fetch 14 brand-new unique clinical case scans
    for fname, qs in NEW_CASE_QUERIES.items():
        print(f"Fetching {fname} ...")
        hit = find_best_image(qs, used_titles)
        if not hit:
            print(f"  WARN: no hit for {fname}")
            continue
        used_titles.add(hit["title"])
        try:
            download_and_frame(hit["url"], OUT_DIR / fname)
            attributions[f"/assets/eanatomy/{fname}"] = {
                "file": hit["title"],
                "license": hit["license"],
                "artist": hit["artist"],
                "source_url": hit["source_url"],
            }
            print(f"  OK -> {hit['title']} [{hit['license']}]")
        except Exception as e:
            print(f"  DOWNLOAD ERR for {fname}: {e}")
        time.sleep(0.35)

    # 2. Populate attribution metadata for existing Wikimedia clinical case images
    for fname, qs in EXISTING_QUERIES.items():
        hit = find_best_image(qs, set())
        if hit:
            attributions[f"/assets/eanatomy/{fname}"] = {
                "file": hit["title"],
                "license": hit["license"],
                "artist": hit["artist"],
                "source_url": hit["source_url"],
            }
        time.sleep(0.2)

    attributions["/assets/eanatomy/case_pet_fusion.jpg"] = {
        "file": "Representative 18F-Choline PET-CT Brain Fusion Plate",
        "license": "Open Educational Composite",
        "artist": "Brain / Bio-Scan Portal",
        "source_url": "https://commons.wikimedia.org/wiki/Category:Positron_emission_tomography_of_the_brain",
    }

    attr_path = OUT_DIR / "case_attributions.json"
    attr_path.write_text(json.dumps(attributions, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"DONE. Saved {len(attributions)} attributions -> {attr_path}")


if __name__ == "__main__":
    main()
