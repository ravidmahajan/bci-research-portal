/**
 * Shared Bot & Crawler Classifier (Zero-Dependency ES Module)
 * Used by both Netlify Edge Functions (Deno) and Netlify Functions v2 (Node).
 */

const ALLOWED_SEARCH_BOTS = [
  { name: "Googlebot", re: /googlebot|google-inspectiontool|storebot-google/i },
  { name: "Bingbot", re: /bingbot|adidxbot|bingpreview/i },
  { name: "DuckDuckBot", re: /duckduckbot/i },
  { name: "Applebot", re: /applebot(?!-extended)/i },
  { name: "YandexBot", re: /yandexbot/i },
  { name: "Yahoo Slurp", re: /slurp/i },
];

const ALLOWED_SOCIAL_BOTS = [
  { name: "LinkedInBot", re: /linkedinbot/i },
  { name: "Twitterbot", re: /twitterbot/i },
  { name: "Slackbot", re: /slackbot/i },
  { name: "Discordbot", re: /discordbot/i },
  { name: "WhatsApp", re: /whatsapp/i },
  { name: "TelegramBot", re: /telegrambot/i },
  { name: "Facebook/Meta Link Preview", re: /facebookexternalhit|facebot/i },
];

const AI_CRAWLERS = [
  { name: "GPTBot", re: /gptbot/i },
  { name: "ChatGPT-User", re: /chatgpt-user/i },
  { name: "OAI-SearchBot", re: /oai-searchbot/i },
  { name: "ClaudeBot", re: /claudebot|claude-web|anthropic-ai/i },
  { name: "Google-Extended", re: /google-extended/i },
  { name: "PerplexityBot", re: /perplexitybot/i },
  { name: "CCBot", re: /ccbot/i },
  { name: "Bytespider", re: /bytespider/i },
  { name: "Amazonbot", re: /amazonbot/i },
  { name: "Meta-ExternalAgent", re: /meta-externalagent|meta-externalfetcher/i },
  { name: "Applebot-Extended", re: /applebot-extended/i },
  { name: "Cohere-AI", re: /cohere-ai/i },
  { name: "Diffbot", re: /diffbot/i },
  { name: "YouBot", re: /youbot/i },
];

const SCRAPER_AND_AUTOMATION_BOTS = [
  { name: "AhrefsBot", re: /ahrefsbot/i },
  { name: "SemrushBot", re: /semrushbot/i },
  { name: "MJ12bot", re: /mj12bot/i },
  { name: "DotBot", re: /dotbot/i },
  { name: "PetalBot", re: /petalbot/i },
  { name: "BLEXBot", re: /blexbot/i },
  { name: "DataForSeoBot", re: /dataforseobot/i },
  { name: "Scrapy", re: /scrapy/i },
  { name: "HeadlessChrome", re: /headlesschrome/i },
  { name: "Playwright", re: /playwright/i },
  { name: "Puppeteer", re: /puppeteer/i },
  { name: "Selenium", re: /selenium|webdriver/i },
  { name: "PhantomJS", re: /phantomjs/i },
  { name: "Python HTTP Client", re: /python-requests|python-urllib|aiohttp|httpx/i },
  { name: "cURL", re: /\bcurl\//i },
  { name: "Wget", re: /\bwget\//i },
  { name: "Go HTTP Client", re: /go-http-client/i },
  { name: "Java/Apache Client", re: /apache-httpclient|java\/|okhttp/i },
  { name: "Uptime Monitor", re: /uptimerobot|pingdom|statuscake|datadog|betterstack/i },
  { name: "Generic Bot", re: /\b(bot|crawler|spider|scraper|archiver|fetcher|slurp)\b/i },
];

export function classifyAgent(userAgent = "", clientSignals = {}) {
  const ua = String(userAgent || "").trim();

  if (!ua || ua.length < 8) {
    return {
      isBot: true,
      category: "scraper_bot",
      botName: "Empty/Minimal UA",
      allowHomepageCrawl: false,
    };
  }

  for (const rule of AI_CRAWLERS) {
    if (rule.re.test(ua)) {
      return {
        isBot: true,
        category: "ai_bot",
        botName: rule.name,
        allowHomepageCrawl: false,
      };
    }
  }

  for (const rule of ALLOWED_SEARCH_BOTS) {
    if (rule.re.test(ua)) {
      return {
        isBot: true,
        category: "search_bot",
        botName: rule.name,
        allowHomepageCrawl: true,
      };
    }
  }

  for (const rule of ALLOWED_SOCIAL_BOTS) {
    if (rule.re.test(ua)) {
      return {
        isBot: true,
        category: "social_bot",
        botName: rule.name,
        allowHomepageCrawl: true,
      };
    }
  }

  for (const rule of SCRAPER_AND_AUTOMATION_BOTS) {
    if (rule.re.test(ua)) {
      return {
        isBot: true,
        category: "scraper_bot",
        botName: rule.name,
        allowHomepageCrawl: false,
      };
    }
  }

  if (clientSignals && clientSignals.webdriver === true) {
    return {
      isBot: true,
      category: "scraper_bot",
      botName: "Automated Browser (WebDriver)",
      allowHomepageCrawl: false,
    };
  }

  return {
    isBot: false,
    category: "human",
    botName: null,
    allowHomepageCrawl: true,
  };
}

export function invertedTimestampKey(prefix) {
  const inv = String(9999999999999 - Date.now()).padStart(13, "0");
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}/${inv}-${rand}`;
}
