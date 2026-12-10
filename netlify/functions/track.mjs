/**
 * Public Visitor Tracking Function (Netlify Functions v2)
 * Endpoint: GET / POST /api/track
 *
 * PRIVACY GUARANTEE:
 *  - Records IP, Edge GeoIP (city/region/country/timezone), referrer, and bot classification
 *    into private server-side Netlify Blobs ("bioscan-analytics").
 *  - Public responses NEVER expose IPs, locations, user agents, or bot logs —
 *    ONLY aggregate { uniqueVisitors, totalVisits } counts.
 */
import crypto from "node:crypto";
import { getStore } from "@netlify/blobs";
import { classifyAgent, invertedTimestampKey } from "../lib/bot-classifier.mjs";

const STORE_NAME = "bioscan-analytics";
const SESSION_WINDOW_MS = 15 * 60 * 1000; // 15-minute visit debounce per IP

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

function hashIp(ip) {
  return crypto.createHash("sha256").update(String(ip)).digest("hex").slice(0, 24);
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

    // Parse optional client payload defensively
    let body = {};
    try {
      body = await req.json();
    } catch {
      body = {};
    }

    const ua = String(req.headers.get("user-agent") || "").slice(0, 280);
    const ip = getClientIp(req, context);
    const geo = context?.geo || {};
    const nowIso = new Date().toISOString();
    const nowMs = Date.now();

    const path = String(body.path || "/").slice(0, 120);
    const referrer = String(body.referrer || req.headers.get("referer") || "").slice(0, 220);
    const webdriver = Boolean(body.webdriver);

    const agent = classifyAgent(ua, { webdriver });

    // If a bot/headless browser executed JS, log it strictly in bot logs and do NOT increment human counts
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

    // Human visitor tracking (atomic per-IP key)
    const ipKey = `u/${hashIp(ip)}`;
    const existing = await store.get(ipKey, { type: "json", consistency: "strong" });
    const counts = await readCounts(store);

    const isNewUnique = !existing;
    const lastMs = existing?.lastSeen ? Date.parse(existing.lastSeen) : 0;
    const isNewSession = isNewUnique || nowMs - lastMs >= SESSION_WINDOW_MS;

    const visitorRecord = {
      ip,
      city: geo.city || existing?.city || "Unknown",
      region: geo.subdivision?.name || existing?.region || "",
      country: geo.country?.name || existing?.country || "Unknown",
      countryCode: geo.country?.code || existing?.countryCode || "XX",
      timezone: geo.timezone || existing?.timezone || "",
      latitude: geo.latitude ?? existing?.latitude ?? null,
      longitude: geo.longitude ?? existing?.longitude ?? null,
      firstSeen: existing?.firstSeen || nowIso,
      lastSeen: nowIso,
      visits: (existing?.visits || 0) + (isNewSession ? 1 : 0),
      lastPath: path,
      referrer: referrer || existing?.referrer || "Direct",
      userAgent: ua,
    };

    const writes = [store.setJSON(ipKey, visitorRecord)];

    if (isNewSession) {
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

    // Return ONLY aggregate public counts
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
