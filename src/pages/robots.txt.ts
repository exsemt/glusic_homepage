import type { APIRoute } from 'astro';
import { siteData } from '@/data/siteData';

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', siteData.siteUrl).toString()}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
