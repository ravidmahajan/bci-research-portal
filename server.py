#!/usr/bin/env python
"""Lightweight zero-dependency HTTP/JSON/Media server for the Unified BCI Research Portal.

Serves:
  - /                       -> Responsive single-page research portal (HTML/CSS/JS)
  - /api/overview           -> Aggregated live metrics from all 4 project artifacts + data provenance
  - /api/artifacts/<proj>/<path> -> Static PNGs, MP4/GIF video (with HTTP Range support), PDFs, CSVs, TeX
"""

from __future__ import annotations

import argparse
import hashlib
import hmac
import json
import mimetypes
import os
import re
import threading
import time
from datetime import datetime, timezone
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple
from urllib.parse import unquote

PORTAL_DIR = Path(__file__).resolve().parent
STATIC_DIR = PORTAL_DIR / "static"
WORKSPACE_ROOT = PORTAL_DIR.parent
LOCAL_ANALYTICS_FILE = PORTAL_DIR / ".local_analytics.json"
_ANALYTICS_LOCK = threading.Lock()
_DOUBLE_FIRE_GUARD_SEC = 3

_ALLOWED_SEARCH_BOTS = [
    ("Googlebot", re.compile(r"googlebot|google-inspectiontool|storebot-google", re.I)),
    ("Bingbot", re.compile(r"bingbot|adidxbot|bingpreview", re.I)),
    ("DuckDuckBot", re.compile(r"duckduckbot", re.I)),
    ("Applebot", re.compile(r"applebot(?!-extended)", re.I)),
    ("YandexBot", re.compile(r"yandexbot", re.I)),
    ("Yahoo Slurp", re.compile(r"slurp", re.I)),
]
_ALLOWED_SOCIAL_BOTS = [
    ("LinkedInBot", re.compile(r"linkedinbot", re.I)),
    ("Twitterbot", re.compile(r"twitterbot", re.I)),
    ("Slackbot", re.compile(r"slackbot", re.I)),
    ("Discordbot", re.compile(r"discordbot", re.I)),
    ("WhatsApp", re.compile(r"whatsapp", re.I)),
    ("TelegramBot", re.compile(r"telegrambot", re.I)),
    ("Facebook/Meta Link Preview", re.compile(r"facebookexternalhit|facebot", re.I)),
]
_AI_CRAWLERS = [
    ("GPTBot", re.compile(r"gptbot", re.I)),
    ("ChatGPT-User", re.compile(r"chatgpt-user", re.I)),
    ("OAI-SearchBot", re.compile(r"oai-searchbot", re.I)),
    ("ClaudeBot", re.compile(r"claudebot|claude-web|anthropic-ai", re.I)),
    ("Google-Extended", re.compile(r"google-extended", re.I)),
    ("PerplexityBot", re.compile(r"perplexitybot", re.I)),
    ("CCBot", re.compile(r"ccbot", re.I)),
    ("Bytespider", re.compile(r"bytespider", re.I)),
    ("Amazonbot", re.compile(r"amazonbot", re.I)),
    ("Meta-ExternalAgent", re.compile(r"meta-externalagent|meta-externalfetcher", re.I)),
    ("Applebot-Extended", re.compile(r"applebot-extended", re.I)),
    ("Cohere-AI", re.compile(r"cohere-ai", re.I)),
    ("Diffbot", re.compile(r"diffbot", re.I)),
    ("YouBot", re.compile(r"youbot", re.I)),
]
_SCRAPER_BOTS = [
    ("AhrefsBot", re.compile(r"ahrefsbot", re.I)),
    ("SemrushBot", re.compile(r"semrushbot", re.I)),
    ("MJ12bot", re.compile(r"mj12bot", re.I)),
    ("DotBot", re.compile(r"dotbot", re.I)),
    ("PetalBot", re.compile(r"petalbot", re.I)),
    ("BLEXBot", re.compile(r"blexbot", re.I)),
    ("DataForSeoBot", re.compile(r"dataforseobot", re.I)),
    ("Scrapy", re.compile(r"scrapy", re.I)),
    ("HeadlessChrome", re.compile(r"headlesschrome", re.I)),
    ("Playwright", re.compile(r"playwright", re.I)),
    ("Puppeteer", re.compile(r"puppeteer", re.I)),
    ("Selenium", re.compile(r"selenium|webdriver", re.I)),
    ("PhantomJS", re.compile(r"phantomjs", re.I)),
    ("Python HTTP Client", re.compile(r"python-requests|python-urllib|aiohttp|httpx", re.I)),
    ("cURL", re.compile(r"\bcurl/", re.I)),
    ("Wget", re.compile(r"\bwget/", re.I)),
    ("Go HTTP Client", re.compile(r"go-http-client", re.I)),
    ("Generic Bot", re.compile(r"\b(bot|crawler|spider|scraper|archiver|fetcher|slurp)\b", re.I)),
]

_GUARDED_PATHS = {
    "/",
    "/index.html",
    "/assets/gallery/gallery_manifest.json",
    "/assets/eanatomy/case_attributions.json",
}


def _classify_agent(ua: str, webdriver: bool = False) -> Dict[str, Any]:
    s = (ua or "").strip()
    if len(s) < 8:
        return {"isBot": True, "category": "scraper_bot", "botName": "Empty/Minimal UA", "allowHomepageCrawl": False}
    for name, rx in _AI_CRAWLERS:
        if rx.search(s):
            return {"isBot": True, "category": "ai_bot", "botName": name, "allowHomepageCrawl": False}
    for name, rx in _ALLOWED_SEARCH_BOTS:
        if rx.search(s):
            return {"isBot": True, "category": "search_bot", "botName": name, "allowHomepageCrawl": True}
    for name, rx in _ALLOWED_SOCIAL_BOTS:
        if rx.search(s):
            return {"isBot": True, "category": "social_bot", "botName": name, "allowHomepageCrawl": True}
    for name, rx in _SCRAPER_BOTS:
        if rx.search(s):
            return {"isBot": True, "category": "scraper_bot", "botName": name, "allowHomepageCrawl": False}
    if webdriver:
        return {"isBot": True, "category": "scraper_bot", "botName": "Automated Browser (WebDriver)", "allowHomepageCrawl": False}
    return {"isBot": False, "category": "human", "botName": None, "allowHomepageCrawl": True}


def _load_local_analytics() -> Dict[str, Any]:
    default = {"counts": {"uniqueVisitors": 0, "totalVisits": 0}, "uniqueIps": {}, "recentHumans": [], "recentBots": []}
    if not LOCAL_ANALYTICS_FILE.exists():
        return default
    try:
        data = json.loads(LOCAL_ANALYTICS_FILE.read_text(encoding="utf-8"))
        for k, v in default.items():
            data.setdefault(k, v)
        return data
    except Exception:
        return default


def _save_local_analytics(data: Dict[str, Any]) -> None:
    LOCAL_ANALYTICS_FILE.write_text(json.dumps(data, indent=2), encoding="utf-8")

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

    def _client_ip(self) -> str:
        xff = self.headers.get("X-Forwarded-For")
        if xff:
            return xff.split(",")[0].strip()
        return self.client_address[0] if self.client_address else "127.0.0.1"

    def _log_local_bot(self, path: str, agent: Dict[str, Any], blocked: bool, source: str) -> None:
        now_iso = datetime.now(timezone.utc).isoformat()
        rec = {
            "timestamp": now_iso,
            "ip": self._client_ip(),
            "botName": agent.get("botName") or "Unknown Bot",
            "botCategory": agent.get("category") or "scraper_bot",
            "blocked": blocked,
            "source": source,
            "path": path,
            "city": "Local Dev",
            "region": "Localhost",
            "country": "Local Preview",
            "countryCode": "XX",
            "timezone": "Local",
            "userAgent": (self.headers.get("User-Agent") or "")[:260],
        }
        with _ANALYTICS_LOCK:
            db = _load_local_analytics()
            db["recentBots"].insert(0, rec)
            db["recentBots"] = db["recentBots"][:200]
            _save_local_analytics(db)

    def do_GET(self) -> None:
        path = unquote(self.path.split("?", 1)[0])

        if path == "/sitemap.xml":
            host = self.headers.get("Host") or "127.0.0.1:8050"
            origin = f"http://{host}"
            today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
            xml = (
                '<?xml version="1.0" encoding="UTF-8"?>\n'
                '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                f"  <url><loc>{origin}/</loc><lastmod>{today}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n"
                "</urlset>\n"
            ).encode("utf-8")
            self.send_response(HTTPStatus.OK)
            self.send_header("Content-Type", "application/xml; charset=utf-8")
            self.send_header("Content-Length", str(len(xml)))
            self.end_headers()
            self.wfile.write(xml)
            return

        if path == "/api/track":
            with _ANALYTICS_LOCK:
                db = _load_local_analytics()
                counts = db["counts"]
            self._send_json({"uniqueVisitors": counts["uniqueVisitors"], "totalVisits": counts["totalVisits"]})
            return

        if path == "/api/overview":
            self._send_json(collect_portal_payload())
            return

        if path in _GUARDED_PATHS:
            ua = self.headers.get("User-Agent") or ""
            agent = _classify_agent(ua, webdriver=False)
            if agent["isBot"]:
                is_home = path in ("/", "/index.html")
                should_allow = bool(agent["allowHomepageCrawl"] and is_home)
                self._log_local_bot(path, agent, blocked=not should_allow, source="edge_guard")
                if not should_allow:
                    msg = b"Access restricted: Automated crawling of this resource is not permitted by site policy."
                    self.send_response(HTTPStatus.FORBIDDEN)
                    self.send_header("Content-Type", "text/plain; charset=utf-8")
                    self.send_header("X-Robots-Tag", "noindex, nofollow, noarchive, noimageindex")
                    self.send_header("Content-Length", str(len(msg)))
                    self.end_headers()
                    self.wfile.write(msg)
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

    def _read_json_body(self) -> Dict[str, Any]:
        try:
            length = int(self.headers.get("Content-Length") or 0)
            raw = self.rfile.read(min(length, 65536)) if length > 0 else b"{}"
            return json.loads(raw.decode("utf-8"))
        except Exception:
            return {}

    def do_POST(self) -> None:
        path = unquote(self.path.split("?", 1)[0])
        body = self._read_json_body()

        if path == "/sitemap.xml":
            host = self.headers.get("Host") or "127.0.0.1:8050"
            origin = f"http://{host}"
            today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
            xml = (
                '<?xml version="1.0" encoding="UTF-8"?>\n'
                '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                f"  <url><loc>{origin}/</loc><lastmod>{today}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n"
                "</urlset>\n"
            ).encode("utf-8")
            self.send_response(HTTPStatus.OK)
            self.send_header("Content-Type", "application/xml; charset=utf-8")
            self.send_header("Content-Length", str(len(xml)))
            self.end_headers()
            self.wfile.write(xml)
            return

        if path == "/api/track":
            ua = (self.headers.get("User-Agent") or "")[:280]
            webdriver = bool(body.get("webdriver"))
            agent = _classify_agent(ua, webdriver=webdriver)
            req_path = str(body.get("path") or "/")[:120]
            referrer = str(body.get("referrer") or self.headers.get("Referer") or "Direct")[:220]

            if agent["isBot"]:
                self._log_local_bot(req_path, agent, blocked=False, source="js_client")
                with _ANALYTICS_LOCK:
                    counts = _load_local_analytics()["counts"]
                self._send_json({"uniqueVisitors": counts["uniqueVisitors"], "totalVisits": counts["totalVisits"]})
                return

            ip = self._client_ip()
            visitor_id = re.sub(r"[^a-zA-Z0-9_-]", "", str(body.get("visitorId") or ""))[:48]
            visitor_key = f"{ip}|{visitor_id}" if visitor_id else ip
            now_iso = datetime.now(timezone.utc).isoformat()
            now_ts = time.time()

            with _ANALYTICS_LOCK:
                db = _load_local_analytics()
                existing = db["uniqueIps"].get(visitor_key)
                is_new_unique = existing is None
                last_ts = existing.get("_lastTs", 0) if existing else 0
                should_count = is_new_unique or (now_ts - last_ts >= _DOUBLE_FIRE_GUARD_SEC)

                rec = {
                    "ip": ip,
                    "visitorId": visitor_id or (existing.get("visitorId", "") if existing else ""),
                    "city": "Local Dev",
                    "region": "Localhost",
                    "country": "Local Preview",
                    "countryCode": "XX",
                    "timezone": "Local",
                    "firstSeen": existing["firstSeen"] if existing else now_iso,
                    "lastSeen": now_iso,
                    "_lastTs": now_ts,
                    "visits": (existing.get("visits", 0) if existing else 0) + (1 if should_count else 0),
                    "lastPath": req_path,
                    "referrer": referrer,
                    "userAgent": ua,
                }
                db["uniqueIps"][visitor_key] = rec

                if should_count:
                    db["counts"]["totalVisits"] += 1
                    if is_new_unique:
                        db["counts"]["uniqueVisitors"] += 1
                    db["recentHumans"].insert(
                        0,
                        {
                            "timestamp": now_iso,
                            "ip": ip,
                            "city": rec["city"],
                            "region": rec["region"],
                            "country": rec["country"],
                            "countryCode": rec["countryCode"],
                            "timezone": rec["timezone"],
                            "path": req_path,
                            "referrer": referrer,
                            "isNewUnique": is_new_unique,
                            "userAgent": ua,
                        },
                    )
                    db["recentHumans"] = db["recentHumans"][:200]

                _save_local_analytics(db)
                counts = db["counts"]

            self._send_json({"uniqueVisitors": counts["uniqueVisitors"], "totalVisits": counts["totalVisits"]})
            return

        if path == "/api/owner-analytics":
            expected = os.environ.get("ANALYTICS_ADMIN_KEY", "").strip()
            if len(expected) < 6:
                self._send_json(
                    {
                        "error": "Owner passkey is not configured. Set ANALYTICS_ADMIN_KEY environment variable.",
                        "code": "NOT_CONFIGURED",
                    },
                    status=503,
                )
                return

            auth = self.headers.get("Authorization") or ""
            token = auth[7:].strip() if auth.startswith("Bearer ") else ""
            h_tok = hashlib.sha256(token.encode("utf-8")).digest()
            h_exp = hashlib.sha256(expected.encode("utf-8")).digest()
            if not token or not hmac.compare_digest(h_tok, h_exp):
                time.sleep(0.35)
                self._send_json({"error": "Invalid owner passkey."}, status=401)
                return

            with _ANALYTICS_LOCK:
                db = _load_local_analytics()
                if body.get("action") == "clear":
                    db = {"counts": {"uniqueVisitors": 0, "totalVisits": 0}, "uniqueIps": {}, "recentHumans": [], "recentBots": []}
                    _save_local_analytics(db)
                    self._send_json({"cleared": True})
                    return

                unique_ips = sorted(
                    [{k: v for k, v in rec.items() if not k.startswith("_")} for rec in db["uniqueIps"].values()],
                    key=lambda x: x.get("lastSeen", ""),
                    reverse=True,
                )
                recent_humans = db["recentHumans"][:150]
                recent_bots = db["recentBots"][:150]

                cmap: Dict[str, Dict[str, Any]] = {}
                for v in unique_ips:
                    cc = v.get("countryCode", "XX")
                    prev = cmap.get(cc) or {"country": v.get("country", "Unknown"), "countryCode": cc, "visitors": 0, "visits": 0}
                    prev["visitors"] += 1
                    prev["visits"] += v.get("visits", 1)
                    cmap[cc] = prev
                countries = sorted(cmap.values(), key=lambda x: (-x["visitors"], -x["visits"]))

                bmap: Dict[str, Dict[str, Any]] = {}
                blocked = ai = search = scraper = 0
                for b in recent_bots:
                    if b.get("blocked"):
                        blocked += 1
                    cat = b.get("botCategory")
                    if cat == "ai_bot":
                        ai += 1
                    elif cat == "search_bot":
                        search += 1
                    else:
                        scraper += 1
                    bn = b.get("botName", "Unknown Bot")
                    prev = bmap.get(bn) or {"botName": bn, "category": cat or "scraper_bot", "hits": 0, "blocked": 0, "lastSeen": b.get("timestamp")}
                    prev["hits"] += 1
                    if b.get("blocked"):
                        prev["blocked"] += 1
                    bmap[bn] = prev

                payload = {
                    "summary": {
                        "uniqueVisitors": max(db["counts"]["uniqueVisitors"], len(unique_ips)),
                        "totalVisits": db["counts"]["totalVisits"],
                        "totalBotHits": len(recent_bots),
                        "blockedBotHits": blocked,
                        "aiBotHits": ai,
                        "searchBotHits": search,
                        "scraperBotHits": scraper,
                        "uniqueCountries": len([c for c in countries if c["countryCode"] != "XX"]),
                        "lastUpdated": datetime.now(timezone.utc).isoformat(),
                    },
                    "countries": countries,
                    "botSummary": sorted(bmap.values(), key=lambda x: -x["hits"]),
                    "uniqueIps": unique_ips,
                    "recentHumans": recent_humans,
                    "recentBots": recent_bots,
                }

            self._send_json(payload)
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
