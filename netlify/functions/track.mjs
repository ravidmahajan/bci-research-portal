/**
 * Public Visitor Tracking Function (Netlify Functions v2)
 * Endpoint: GET / POST /api/track
 *
 * PRIVACY GUARANTEE:
 *  - Records IP, Edge GeoIP (context.geo + x-nf-geo Base64 fallback), referrer,
 *    and bot classification into private server-side Netlify Blobs ("bioscan-analytics").
 *  - Public responses NEVER expose IPs, locations, user agents, or bot logs —
 *    ONLY aggregate { uniqueVisitors, totalVisits } counts.
 */
import crypto from "node:crypto";
import { getStore } from "@netlify/blobs";
import { classifyAgent, invertedTimestampKey } from "../lib/bot-classifier.mjs";

const STORE_NAME = "bioscan-analytics";
const DOUBLE_FIRE_GUARD_MS = 3000; // Prevent double-counting duplicate page-load bursts within 3s

const PUBLIC_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store, no-cache, must-revalidate",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
};

function getClientIp(req, context) {
  const fromCtx = context?.ip;
  if (fromCtx) return String(fromCtx).trim();
  const nf = req.headers.get("x-nf-client-connection-ip");
  if (nf) return nf.trim();
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return "unknown";
}

function getGeoData(req, context) {
  const direct = context?.geo;
  if (direct && (direct.city || direct.country?.code || direct.country?.name)) {
    return direct;
  }
  const encoded = req.headers.get("x-nf-geo");
  if (encoded) {
    try {
      const decoded = Buffer.from(encoded, "base64").toString("utf8");
      const parsed = JSON.parse(decoded);
      if (parsed && typeof parsed === "object") return parsed;
    } catch {
      // ignore malformed header
    }
  }
  return direct || {};
}

function hashVisitor(ip, visitorId) {
  const raw = visitorId ? `${ip}|${visitorId}` : String(ip);
  return crypto.createHash("sha256").update(raw).digest("hex").slice(0, 24);
}

async function readCounts(store) {
  const meta = await store.get("meta/counts", { type: "json", consistency: "strong" });
  if (meta && typeof meta.uniqueVisitors === "number" && typeof meta.totalVisits === "number") {
    return { uniqueVisitors: meta.uniqueVisitors, totalVisits: meta.totalVisits };
  }
  return { uniqueVisitors: 0, totalVisits: 0 };
}

export default async function handler(req, context) {
  if (req.method !== "GET" && req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: PUBLIC_HEADERS,
    });
  }

  try {
    const store = getStore({ name: STORE_NAME, consistency: "strong" });

    if (req.method === "GET") {
      const counts = await readCounts(store);
      return new Response(JSON.stringify(counts), { status: 200, headers: PUBLIC_HEADERS });
    }

    let body = {};
    try {
      body = await req.json();
    } catch {
      body = {};
    }

    const ua = String(req.headers.get("user-agent") || "").slice(0, 280);
    const ip = getClientIp(req, context);
    const geo = getGeoData(req, context);
    const nowIso = new Date().toISOString();
    const nowMs = Date.now();

    const path = String(body.path || "/").slice(0, 120);
    const referrer = String(body.referrer || req.headers.get("referer") || "").slice(0, 220);
    const webdriver = Boolean(body.webdriver);
    const visitorId = String(body.visitorId || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);

    const agent = classifyAgent(ua, { webdriver });

    // Bots/headless browsers log strictly into private bot logs without inflating human counts
    if (agent.isBot) {
      const botRecord = {
        timestamp: nowIso,
        ip,
        botName: agent.botName || "Automated Browser",
        botCategory: agent.category,
        blocked: false,
        source: "js_client",
        path,
        city: geo.city || "Unknown",
        region: geo.subdivision?.name || "",
        country: geo.country?.name || "Unknown",
        countryCode: geo.country?.code || "XX",
        timezone: geo.timezone || "",
        userAgent: ua,
      };
      await store.setJSON(invertedTimestampKey("blog"), botRecord);
      const counts = await readCounts(store);
      return new Response(JSON.stringify(counts), { status: 200, headers: PUBLIC_HEADERS });
    }

    // Unique visitor key combines IP + anonymous per-browser ID so shared Wi-Fi devices count distinctly,
    // while repeat reloads in the same browser increment totalVisits without inflating uniqueVisitors.
    const visitorKey = `u/${hashVisitor(ip, visitorId)}`;
    const existing = await store.get(visitorKey, { type: "json", consistency: "strong" });
    const counts = await readCounts(store);

    const isNewUnique = !existing;
    const lastMs = existing?.lastSeen ? Date.parse(existing.lastSeen) : 0;
    const shouldCountVisit = isNewUnique || nowMs - lastMs >= DOUBLE_FIRE_GUARD_MS;

    const visitorRecord = {
      ip,
      visitorId: visitorId || existing?.visitorId || "",
      city: geo.city || existing?.city || "Unknown",
      region: geo.subdivision?.name || existing?.region || "",
      country: geo.country?.name || existing?.country || "Unknown",
      countryCode: geo.country?.code || existing?.countryCode || "XX",
      timezone: geo.timezone || existing?.timezone || "",
      latitude: geo.latitude ?? existing?.latitude ?? null,
      longitude: geo.longitude ?? existing?.longitude ?? null,
      firstSeen: existing?.firstSeen || nowIso,
      lastSeen: nowIso,
      visits: (existing?.visits || 0) + (shouldCountVisit ? 1 : 0),
      lastPath: path,
      referrer: referrer || existing?.referrer || "Direct",
      userAgent: ua,
    };

    const writes = [store.setJSON(visitorKey, visitorRecord)];

    if (shouldCountVisit) {
      counts.totalVisits += 1;
      if (isNewUnique) {
        counts.uniqueVisitors += 1;
      }
      writes.push(store.setJSON("meta/counts", counts));
      writes.push(
        store.setJSON(invertedTimestampKey("hlog"), {
          timestamp: nowIso,
          ip,
          city: visitorRecord.city,
          region: visitorRecord.region,
          country: visitorRecord.country,
          countryCode: visitorRecord.countryCode,
          timezone: visitorRecord.timezone,
          path,
          referrer: referrer || "Direct",
          isNewUnique,
          userAgent: ua,
        })
      );
    }

    await Promise.all(writes);

    return new Response(
      JSON.stringify({
        uniqueVisitors: counts.uniqueVisitors,
        totalVisits: counts.totalVisits,
      }),
      { status: 200, headers: PUBLIC_HEADERS }
    );
  } catch (err) {
    console.error("Track error:", err);
    return new Response(JSON.stringify({ uniqueVisitors: null, totalVisits: null }), {
      status: 200,
      headers: PUBLIC_HEADERS,
    });
  }
}
