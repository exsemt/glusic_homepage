import type { APIRoute } from 'astro';
import { siteData } from '@/data/siteData';

export const GET: APIRoute = () => {
  const urls = siteData.sitemapPages
    .map((page) => `  <url><loc>${new URL(page, siteData.siteUrl).toString()}</loc></url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
