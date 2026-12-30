import type { APIRoute } from "astro";

const SITE_URL = "https://zellopos.parzello.my.id";
const TODAY = new Date().toISOString().split("T")[0];

const PAGES = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/download", changefreq: "weekly", priority: "0.9" },
];

export const GET: APIRoute = () => {
  const urls = PAGES.map(
    (page) => `  <url>
    <loc>${SITE_URL}${page.path}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  ).join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
