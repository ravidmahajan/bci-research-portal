/**
 * Dynamic XML Sitemap Function (Netlify Functions v2)
 * Mapped to /sitemap.xml in netlify.toml so canonical URLs automatically
 * match whatever subdomain or custom domain serves the portal.
 */
export default async function handler(req) {
  const url = new URL(req.url);
  const proto = req.headers.get("x-forwarded-proto") || "https";
  const host = req.headers.get("host") || url.host;
  const origin = `${proto}://${host}`;
  const today = new Date().toISOString().slice(0, 10);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${origin}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${origin}/og-preview.jpg</image:loc>
      <image:title>Brain / Bio-Scan — Clinical Neuroanatomy, Disorders, Robotics &amp; BCI Portal</image:title>
    </image:image>
  </url>
</urlset>
`;

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
