/**
 * Serves /sitemap.xml live from the API, so an article published since the
 * last build is listed the moment it is published. The build used to be the
 * only thing that rewrote the sitemap, and with no rebuild for three weeks
 * none of December's articles were in it.
 *
 * Same pages and format as the build's file (client/scripts/sitemap-core.mjs).
 * If the API can't be read, the build's own sitemap is served instead.
 */
import { buildSitemapXml, fetchArticles, fetchProjects } from '../../client/scripts/sitemap-core.mjs';
import { buildSitemapXml as buildTimeSitemap } from '../../client/dist-prerender/build-data.mjs';

const xml = (body) =>
  new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=UTF-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
      'Netlify-CDN-Cache-Control': 'public, durable, s-maxage=900, stale-while-revalidate=86400',
    },
  });

export default async function sitemap() {
  try {
    const [projects, articles] = await Promise.all([fetchProjects(), fetchArticles()]);
    const today = new Date().toISOString().slice(0, 10);
    return xml(buildSitemapXml({ projects, articles, today }));
  } catch (error) {
    console.error(`[sitemap] API unavailable, serving the build's sitemap: ${error.message}`);
    if (buildTimeSitemap) return xml(buildTimeSitemap);
    return new Response('Sitemap temporarily unavailable', { status: 503, headers: { 'Retry-After': '600' } });
  }
}

export const config = { path: '/sitemap.xml' };
