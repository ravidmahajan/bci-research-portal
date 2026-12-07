#!/usr/bin/env python
"""Lightweight zero-dependency HTTP/JSON/Media server for the Unified BCI Research Portal.

Serves:
  - /                       -> Responsive single-page research portal (HTML/CSS/JS)
  - /api/overview           -> Aggregated live metrics from all 4 project artifacts + data provenance
  - /api/artifacts/<proj>/<path> -> Static PNGs, MP4/GIF video (with HTTP Range support), PDFs, CSVs, TeX
"""

from __future__ import annotations

import argparse
import json
import mimetypes
import os
import re
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any, Dict, Optional
from urllib.parse import unquote

PORTAL_DIR = Path(__file__).resolve().parent
STATIC_DIR = PORTAL_DIR / "static"
WORKSPACE_ROOT = PORTAL_DIR.parent

PROJECT_MAP = {
    "p1": WORKSPACE_ROOT / "eeg-mi-robust-bench",
    "p2": WORKSPACE_ROOT / "sloreta-lsl-realtime-bci",
    "p3": WORKSPACE_ROOT / "synergy-grasp-isaaclab",
    "p4": WORKSPACE_ROOT / "trustworthy-multimodal-bci",
}

DATA_PROVENANCE = [
    {
        "project": "1. eeg-mi-robust-bench",
        "project_id": "p1",
        "dataset": "BCI Competition IV 2a (BNCI2014_001)",
        "official_source": "BNCI Horizon 2020 / TU Graz",
        "official_url": "https://bnci-horizon-2020.eu/database/data-sets",
        "kaggle_or_loader": "MOABB (`BNCI2014_001`) · Braindecode · Kaggle ('BCI Competition IV 2a')",
        "specs": "22 EEG + 3 EOG @ 250 Hz · 9 subjects · 4 MI classes",
        "license": "Open Academic Research",
    },
    {
        "project": "1. eeg-mi-robust-bench",
        "project_id": "p1",
        "dataset": "PhysioNet EEGMMIDB (BCI2000)",
        "official_source": "PhysioNet v1.0.0",
        "official_url": "https://physionet.org/content/eegmmidb/1.0.0/",
        "kaggle_or_loader": "MNE (`mne.datasets.eegbci.load_data`) · Kaggle ('EEG Motor Movement/Imagery')",
        "specs": "64 EEG @ 160 Hz (mapped 22-ch 10–20 @ 250 Hz) · 109 subjects",
        "license": "ODC-By 1.0",
    },
    {
        "project": "2. sloreta-lsl-realtime-bci",
        "project_id": "p2",
        "dataset": "BCI IV 2a + FreeSurfer fsaverage Head Model",
        "official_source": "BNCI Horizon 2020 & MNE / FreeSurfer",
        "official_url": "https://mne.tools/stable/generated/mne.datasets.fetch_fsaverage.html",
        "kaggle_or_loader": "`mne.datasets.fetch_fsaverage()` + 3-shell analytical sLORETA kernel",
        "specs": "22 scalp sensors → 12 bilateral motor cortex ROIs (aparc) @ 250 Hz",
        "license": "Open Research / FreeSurfer",
    },
    {
        "project": "3. synergy-grasp-isaaclab",
        "project_id": "p3",
        "dataset": "WAY-EEG-GAL (Grasp-and-Lift)",
        "official_source": "Figshare (DOI: 10.6084/m9.figshare.c.988376)",
        "official_url": "https://doi.org/10.6084/m9.figshare.c.988376",
        "kaggle_or_loader": "Kaggle ('Grasp-and-Lift EEG Detection') · Figshare direct download",
        "specs": "32-ch EEG + 5-ch sEMG + 3D kinematics & forces · 12 subjects",
        "license": "CC BY 4.0",
    },
    {
        "project": "3. synergy-grasp-isaaclab",
        "project_id": "p3",
        "dataset": "NinaPro DB2 / DB5",
        "official_source": "NinaPro Official Portal",
        "official_url": "https://ninapro.hevs.ch/",
        "kaggle_or_loader": "`load_ninapro_mat()` · Kaggle ('NinaPro DB2 / DB5')",
        "specs": "12–16 ch sEMG + 22-DOF CyberGlove II kinematics · 40/10 subjects",
        "license": "Academic Research (Free Reg.)",
    },
    {
        "project": "4. trustworthy-multimodal-bci",
        "project_id": "p4",
        "dataset": "SEED (SJTU Emotion EEG)",
        "official_source": "BCMI Lab Portal",
        "official_url": "https://bcmi.sjtu.edu.cn/home/seed/",
        "kaggle_or_loader": "BCMI Application · Kaggle mirrors ('SEED EEG Emotion Dataset')",
        "specs": "62-ch EEG @ 200 Hz · 15 subjects · 3 emotion classes",
        "license": "Academic Research",
    },
    {
        "project": "4. trustworthy-multimodal-bci",
        "project_id": "p4",
        "dataset": "DEAP (Emotion Physiological Signals)",
        "official_source": "QMUL DEAP Portal",
        "official_url": "https://www.eecs.qmul.ac.uk/mmv/datasets/deap/",
        "kaggle_or_loader": "`load_deap_dat()` · Kaggle mirrors ('DEAP Dataset')",
        "specs": "32-ch EEG + GSR/EDA + PPG plethysmograph @ 128 Hz · 32 subjects",
        "license": "Academic EULA",
    },
    {
        "project": "4. trustworthy-multimodal-bci",
        "project_id": "p4",
        "dataset": "WESAD (Wearable Stress & Affect)",
        "official_source": "UCI ML Repository #465",
        "official_url": "https://archive.ics.uci.edu/dataset/465/wesad+wearable+stress+and+affect+detection",
        "kaggle_or_loader": "UCI Direct · Kaggle ('WESAD Wearable Stress and Affect Detection')",
        "specs": "Wrist Empatica E4 (EDA, BVP/PPG, ACC) + Chest RespiBAN · 15 subjects",
        "license": "CC BY 4.0 / UCI Open",
    },
]


def _read_json(path: Path) -> Optional[Dict[str, Any]]:
    if not path.exists():
        return None
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return None


def collect_portal_payload() -> Dict[str, Any]:
    p1 = _read_json(PROJECT_MAP["p1"] / "artifacts" / "benchmark_summary.json")
    p2 = _read_json(PROJECT_MAP["p2"] / "artifacts" / "realtime_benchmark_summary.json")
    p3 = _read_json(PROJECT_MAP["p3"] / "artifacts" / "synergy_grasp_summary.json")
    p4 = _read_json(PROJECT_MAP["p4"] / "artifacts" / "trustworthy_summary.json")

    return {
        "status": {
            "p1_ready": p1 is not None,
            "p2_ready": p2 is not None,
            "p3_ready": p3 is not None,
            "p4_ready": p4 is not None,
            "ready_count": sum(x is not None for x in (p1, p2, p3, p4)),
        },
        "p1": p1,
        "p2": p2,
        "p3": p3,
        "p4": p4,
        "data_provenance": DATA_PROVENANCE,
    }


class PortalRequestHandler(SimpleHTTPRequestHandler):
    """Serves static UI assets, JSON overview API, and project artifacts with Range support."""

    def log_message(self, format: str, *args) -> None:  # quiet clean console logging
        pass

    def _send_json(self, payload: Dict[str, Any], status: int = 200) -> None:
        raw = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def _serve_file_with_range(self, file_path: Path) -> None:
        if not file_path.exists() or not file_path.is_file():
            self.send_error(HTTPStatus.NOT_FOUND, "Artifact not found")
            return

        size = file_path.stat().st_size
        ctype, _ = mimetypes.guess_type(str(file_path))
        if file_path.suffix == ".jsonl":
            ctype = "text/plain; charset=utf-8"
        elif file_path.suffix == ".tex":
            ctype = "text/plain; charset=utf-8"
        elif ctype is None:
            ctype = "application/octet-stream"

        range_header = self.headers.get("Range")
        if range_header:
            m = re.match(r"bytes=(\d+)-(\d*)", range_header)
            if m:
                start = int(m.group(1))
                end = int(m.group(2)) if m.group(2) else size - 1
                end = min(end, size - 1)
                length = max(0, end - start + 1)
                self.send_response(HTTPStatus.PARTIAL_CONTENT)
                self.send_header("Content-Type", ctype)
                self.send_header("Accept-Ranges", "bytes")
                self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
                self.send_header("Content-Length", str(length))
                self.end_headers()
                with open(file_path, "rb") as f:
                    f.seek(start)
                    self.wfile.write(f.read(length))
                return

        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", ctype)
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Length", str(size))
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        with open(file_path, "rb") as f:
            self.wfile.write(f.read())

    def do_GET(self) -> None:
        path = unquote(self.path.split("?", 1)[0])

        if path == "/api/overview":
            self._send_json(collect_portal_payload())
            return

        if path.startswith("/api/files/"):
            # Format: /api/files/<p1|p2|p3|p4>/<relative_subpath>
            parts = path[len("/api/files/"):].split("/", 1)
            if len(parts) != 2 or parts[0] not in PROJECT_MAP:
                self.send_error(HTTPStatus.BAD_REQUEST, "Invalid project key")
                return
            proj_root = PROJECT_MAP[parts[0]].resolve()
            target = (proj_root / parts[1]).resolve()
            # Prevent path traversal outside project root
            if not str(target).startswith(str(proj_root)):
                self.send_error(HTTPStatus.FORBIDDEN, "Access denied")
                return
            self._serve_file_with_range(target)
            return

        if path == "/" or path == "/index.html":
            self._serve_file_with_range(STATIC_DIR / "index.html")
            return

        static_target = (STATIC_DIR / path.lstrip("/")).resolve()
        if str(static_target).startswith(str(STATIC_DIR.resolve())) and static_target.is_file():
            self._serve_file_with_range(static_target)
            return

        self.send_error(HTTPStatus.NOT_FOUND, "Route not found")


def main() -> None:
    parser = argparse.ArgumentParser(description="Run Unified BCI Research Portal Web Server")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8050)
    args = parser.parse_args()

    os.chdir(str(PORTAL_DIR))
    server = ThreadingHTTPServer((args.host, args.port), PortalRequestHandler)
    print(f"BCI Research Portal running at http://{args.host}:{args.port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down BCI Research Portal.")
        server.server_close()


if __name__ == "__main__":
    main()
