"""Fetch authentic open-license clinical neuroradiology images from Wikimedia Commons and polish to 1024x1024 PACS plates."""

from __future__ import annotations

import json
import time
import urllib.parse
import urllib.request
from pathlib import Path
from PIL import Image, ImageEnhance, ImageOps

UA = "BCIOpenResearchPortal/1.0 (https://localhost; educational neuroscience atlas)"

QUERIES = {
    "case_meningioma.jpg": [
        "Meningioma MRI coronal",
        "MRIMeningioma",
        "Meningioma T1 contrast MRI",
    ],
    "case_ftd_pet_mri.jpg": [
        "Frontotemporal dementia PET",
        "Frontotemporal dementia MRI",
        "Pick disease MRI brain",
    ],
    "case_fazekas_flair.jpg": [
        "Leukoaraiosis MRI FLAIR",
        "Fazekas MRI white matter",
        "White matter hyperintensities FLAIR",
    ],
    "case_brain_hemorrhage.jpg": [
        "Intracerebral hemorrhage CT",
        "Intraparenchymal hemorrhage CT brain",
        "Cerebral hemorrhage CT",
    ],
    "case_orbital_ct.jpg": [
        "Graves ophthalmopathy CT",
        "Thyroid eye disease CT",
        "Orbit CT exophthalmos",
    ],
    "case_artery_dissection.jpg": [
        "Carotid artery dissection MRI",
        "Vertebral artery dissection MRA",
        "Carotid dissection CTA",
    ],
    "case_brainstem_metastasis.jpg": [
        "Brain metastasis MRI ring enhancing",
        "Brainstem metastasis MRI",
        "Cerebral metastasis T1 MRI",
    ],
    "case_iih_icp_mri.jpg": [
        "Empty sella MRI sagittal",
        "Idiopathic intracranial hypertension MRI",
        "Empty sella syndrome MRI",
    ],
}


def api_get(params: dict) -> dict:
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=15) as r:
        return json.loads(r.read().decode("utf-8"))


def find_best_image(search_terms: list[str]) -> tuple[str, str, str] | None:
    for q in search_terms:
        data = api_get({
            "action": "query",
            "list": "search",
            "srnamespace": 6,
            "srlimit": 8,
            "format": "json",
            "srsearch": q,
        })
        titles = [item["title"] for item in data.get("query", {}).get("search", [])]
        if not titles:
            continue
        info = api_get({
            "action": "query",
            "titles": "|".join(titles),
            "prop": "imageinfo",
            "iiprop": "url|size|mime|extmetadata",
            "iiurlwidth": 1200,
            "format": "json",
        })
        pages = list(info.get("query", {}).get("pages", {}).values())
        candidates = []
        for p in pages:
            title = p.get("title", "")
            ii = (p.get("imageinfo") or [None])[0]
            if not ii:
                continue
            mime = ii.get("mime", "")
            if mime not in ("image/jpeg", "image/png"):
                continue
            w, h = ii.get("width", 0), ii.get("height", 0)
            if w < 300 or h < 300:
                continue
            ratio = max(w / h, h / w)
            if ratio > 2.2:
                continue
            # Prefer clean square-ish radiological scans
            low = title.lower()
            if any(bad in low for bad in ("histology", "pathology", "microscop", "diagram", "schema", "chart", "logo", "portrait")):
                continue
            url = ii.get("thumburl") or ii.get("url")
            lic = ii.get("extmetadata", {}).get("LicenseShortName", {}).get("value", "CC/Open")
            score = min(w, h) - abs(w - h) * 0.4
            candidates.append((score, title, url, lic))
        if candidates:
            candidates.sort(reverse=True)
            _, title, url, lic = candidates[0]
            return title, url, lic
    return None


def download_and_frame(url: str, dest: Path) -> None:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    tmp = dest.with_suffix(".dl")
    with urllib.request.urlopen(req, timeout=20) as r:
        tmp.write_bytes(r.read())
    with Image.open(tmp) as im:
        rgb = im.convert("RGB")
        # Pad onto pure #000000 square PACS frame without cropping pathology!
        canvas = Image.new("RGB", (1024, 1024), (0, 0, 0))
        rgb.thumbnail((960, 960), Image.Resampling.LANCZOS)
        ox = (1024 - rgb.width) // 2
        oy = (1024 - rgb.height) // 2
        canvas.paste(rgb, (ox, oy))
        canvas = ImageEnhance.Contrast(canvas).enhance(1.06)
        canvas = ImageEnhance.Sharpness(canvas).enhance(1.12)
        canvas.save(dest, format="JPEG", quality=93, optimize=True, subsampling=0)
    tmp.unlink(missing_ok=True)


def main() -> None:
    out_dir = Path(r"c:\Users\ravid\WorkSpace\BCI projects\bci-research-portal\static\assets\eanatomy")
    out_dir.mkdir(parents=True, exist_ok=True)
    provenance = {}
    for fname, terms in QUERIES.items():
        try:
            res = find_best_image(terms)
            if not res:
                print(f"[MISS] {fname}")
                continue
            title, url, lic = res
            download_and_frame(url, out_dir / fname)
            provenance[fname] = {"wikimedia_title": title, "license": lic, "url": url}
            print(f"[OK] {fname} <- {title} ({lic})")
            time.sleep(0.4)
        except Exception as exc:
            print(f"[ERR] {fname}: {exc}")
    (out_dir / "wikimedia_cases_provenance.json").write_text(json.dumps(provenance, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
