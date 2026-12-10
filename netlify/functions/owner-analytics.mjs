/**
 * Private Owner-Only Analytics Function (Netlify Functions v2)
 * Endpoint: POST /api/owner-analytics
 *
 * SECURITY:
 *  - Requires `Authorization: Bearer <ANALYTICS_ADMIN_KEY>` matching the server-side
 *    Netlify Environment Variable `ANALYTICS_ADMIN_KEY` via timing-safe SHA-256 comparison.
 *  - Zero hardcoded fallback secrets in production.
 *  - Returns full IP, GeoIP location, country breakdown, and bot/crawler logs ONLY to authenticated owner.
 */
import crypto from "node:crypto";
import { getStore } from "@netlify/blobs";

const STORE_NAME = "bioscan-analytics";

const PRIVATE_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store, no-cache, must-revalidate, private",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
};

function timingSafeMatch(provided, expected) {
  const a = crypto.createHash("sha256").update(String(provided || "")).digest();
  const b = crypto.createHash("sha256").update(String(expected || "")).digest();
  return crypto.timingSafeEqual(a, b);
}

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchBlobsInChunks(store, keys, chunkSize = 25) {
  const results = [];
  for (let i = 0; i < keys.length; i += chunkSize) {
    const batch = keys.slice(i, i + chunkSize);
    const items = await Promise.all(
      batch.map((k) => store.get(k, { type: "json" }).catch(() => null))
    );
    for (const item of items) {
      if (item) results.push(item);
    }
  }
  return results;
}

async function deleteAllWithPrefix(store, prefix) {
  const listed = await store.list({ prefix });
  const keys = (listed?.blobs || []).map((b) => b.key);
  for (let i = 0; i < keys.length; i += 25) {
    await Promise.all(keys.slice(i, i + 25).map((k) => store.delete(k).catch(() => {})));
  }
  return keys.length;
}

export default async function handler(req) {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "POST required" }), {
      status: 405,
      headers: PRIVATE_HEADERS,
    });
  }

  const configuredKey = process.env.ANALYTICS_ADMIN_KEY;
  if (!configuredKey || configuredKey.trim().length < 6) {
    return new Response(
      JSON.stringify({
        error:
          "Owner passkey is not configured yet. Add ANALYTICS_ADMIN_KEY in Netlify Site Configuration -> Environment Variables and redeploy.",
        code: "NOT_CONFIGURED",
      }),
      { status: 503, headers: PRIVATE_HEADERS }
    );
  }

  const auth = req.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";

  if (!token || !timingSafeMatch(token, configuredKey.trim())) {
    await sleep(350);
    return new Response(JSON.stringify({ error: "Invalid owner passkey." }), {
      status: 401,
      headers: PRIVATE_HEADERS,
    });
  }

  let body = {};
  try {
    body = await req.json();
  } catch {
    body = {};
  }

  try {
    const store = getStore({ name: STORE_NAME, consistency: "strong" });

    if (body.action === "clear") {
      await Promise.all([
        deleteAllWithPrefix(store, "u/"),
        deleteAllWithPrefix(store, "hlog/"),
        deleteAllWithPrefix(store, "blog/"),
        store.setJSON("meta/counts", { uniqueVisitors: 0, totalVisits: 0 }),
      ]);
      return new Response(JSON.stringify({ cleared: true }), {
        status: 200,
        headers: PRIVATE_HEADERS,
      });
    }

    const [uList, hList, bList, countsMeta] = await Promise.all([
      store.list({ prefix: "u/" }),
      store.list({ prefix: "hlog/" }),
      store.list({ prefix: "blog/" }),
      store.get("meta/counts", { type: "json", consistency: "strong" }),
    ]);

    const uKeys = (uList?.blobs || []).map((b) => b.key);
    const hKeys = (hList?.blobs || []).map((b) => b.key).slice(0, 150);
    const bKeys = (bList?.blobs || []).map((b) => b.key).slice(0, 150);

    const [uniqueIpsRaw, recentHumans, recentBots] = await Promise.all([
      fetchBlobsInChunks(store, uKeys.slice(0, 250)),
      fetchBlobsInChunks(store, hKeys),
      fetchBlobsInChunks(store, bKeys),
    ]);

    uniqueIpsRaw.sort((a, b) => Date.parse(b.lastSeen || 0) - Date.parse(a.lastSeen || 0));

    // Reconcile accurate counts if unique blobs > cached counter
    const uniqueVisitors = Math.max(countsMeta?.uniqueVisitors || 0, uKeys.length);
    const totalVisitsFromBlobs = uniqueIpsRaw.reduce((acc, v) => acc + (v.visits || 1), 0);
    const totalVisits = Math.max(countsMeta?.totalVisits || 0, totalVisitsFromBlobs);

    // Country aggregation across unique human visitors
    const countryMap = new Map();
    for (const v of uniqueIpsRaw) {
      const code = v.countryCode || "XX";
      const name = v.country || "Unknown";
      const prev = countryMap.get(code) || { country: name, countryCode: code, visitors: 0, visits: 0 };
      prev.visitors += 1;
      prev.visits += v.visits || 1;
      countryMap.set(code, prev);
    }
    const countries = [...countryMap.values()].sort((a, b) => b.visitors - a.visitors || b.visits - a.visits);

    // Bot stats
    let blockedBotHits = 0;
    let aiBotHits = 0;
    let searchBotHits = 0;
    let scraperBotHits = 0;
    const botNames = new Map();

    for (const b of recentBots) {
      if (b.blocked) blockedBotHits += 1;
      if (b.botCategory === "ai_bot") aiBotHits += 1;
      else if (b.botCategory === "search_bot") searchBotHits += 1;
      else scraperBotHits += 1;

      const key = b.botName || "Unknown Bot";
      const prev = botNames.get(key) || {
        botName: key,
        category: b.botCategory || "scraper_bot",
        hits: 0,
        blocked: 0,
        lastSeen: b.timestamp,
      };
      prev.hits += 1;
      if (b.blocked) prev.blocked += 1;
      botNames.set(key, prev);
    }

    const botSummary = [...botNames.values()].sort((a, b) => b.hits - a.hits);

    return new Response(
      JSON.stringify({
        summary: {
          uniqueVisitors,
          totalVisits,
          totalBotHits: (bList?.blobs || []).length,
          blockedBotHits,
          aiBotHits,
          searchBotHits,
          scraperBotHits,
          uniqueCountries: countries.filter((c) => c.countryCode !== "XX").length,
          lastUpdated: new Date().toISOString(),
        },
        countries,
        botSummary,
        uniqueIps: uniqueIpsRaw,
        recentHumans,
        recentBots,
      }),
      { status: 200, headers: PRIVATE_HEADERS }
    );
  } catch (err) {
    console.error("Owner analytics error:", err);
    return new Response(JSON.stringify({ error: "Failed to load analytics store." }), {
      status: 500,
      headers: PRIVATE_HEADERS,
    });
  }
}
