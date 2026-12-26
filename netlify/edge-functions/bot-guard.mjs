/**
 * Netlify Edge Function: Bot Guard & Non-JS Crawler Logger
 * - Allows standard search engines (Googlebot, Bingbot, DuckDuckBot, Applebot) on Homepage (/) only.
 * - Blocks AI crawlers & bulk scrapers (403 Forbidden) on Homepage & JSON manifests.
 * - Blocks ALL bots from scraping protected JSON manifests.
 * - Logs every bot visit (allowed or blocked) with IP & Edge GeoIP asynchronously to Netlify Blobs.
 */
import { getStore } from "npm:@netlify/blobs@^8.1.0";
import { classifyAgent, invertedTimestampKey } from "../lib/bot-classifier.mjs";

const STORE_NAME = "bioscan-analytics";

function getGeoData(request, context) {
  const direct = context?.geo;
  if (direct && (direct.city || direct.country?.code || direct.country?.name)) {
    return direct;
  }
  const encoded = request.headers.get("x-nf-geo");
  if (encoded) {
    try {
      return JSON.parse(atob(encoded));
    } catch {
      return direct || {};
    }
  }
  return direct || {};
}

export default async function handler(request, context) {
  const ua = request.headers.get("user-agent") || "";
  const url = new URL(request.url);
  const pathname = url.pathname || "/";
  const agent = classifyAgent(ua);

  // Fast-path: human visitors pass through with zero added latency
  if (!agent.isBot) {
    return context.next();
  }

  const isHomepage = pathname === "/" || pathname === "/index.html";
  const shouldAllow = agent.allowHomepageCrawl && isHomepage;

  const ip =
    context.ip ||
    request.headers.get("x-nf-client-connection-ip") ||
    (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    "unknown";

  const geo = getGeoData(request, context);
  const record = {
    timestamp: new Date().toISOString(),
    ip,
    botName: agent.botName || "Unknown Bot",
    botCategory: agent.category,
    blocked: !shouldAllow,
    source: "edge_guard",
    path: pathname,
    city: geo.city || "Unknown",
    region: geo.subdivision?.name || "",
    country: geo.country?.name || "Unknown",
    countryCode: geo.country?.code || "XX",
    timezone: geo.timezone || "",
    userAgent: ua.slice(0, 260),
  };

  context.waitUntil(
    (async () => {
      try {
        const store = getStore(STORE_NAME);
        await store.setJSON(invertedTimestampKey("blog"), record);
      } catch (err) {
        console.error("Edge bot log failed:", err);
      }
    })()
  );

  if (!shouldAllow) {
    return new Response(
      "Access restricted: Automated crawling of this resource is not permitted by site policy.",
      {
        status: 403,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "X-Robots-Tag": "noindex, nofollow, noarchive, noimageindex",
          "Cache-Control": "no-store",
        },
      }
    );
  }

  return context.next();
}
