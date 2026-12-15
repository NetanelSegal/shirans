import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = join(__dirname, '..', 'public');
const SITEMAP_PATH = join(PUBLIC_DIR, 'sitemap.xml');

const BASE_URL = 'https://shiran-gilad.com';
const DEFAULT_API_URL = 'https://server-production-a5a6.up.railway.app/api/projects';
const API_URL = process.env.SITEMAP_API_URL ?? DEFAULT_API_URL;
const ARTICLES_API_URL =
  process.env.SITEMAP_ARTICLES_API_URL ??
  'https://server-production-a5a6.up.railway.app/api/articles/published';

const STATIC_PAGES = [
  { path: '/', priority: '1.0' },
  { path: '/services', priority: '0.8' },
  { path: '/private-house-architecture', priority: '0.8' },
  { path: '/interior-design', priority: '0.8' },
  { path: '/architectural-consulting', priority: '0.7' },
  { path: '/online-architecture-consulting', priority: '0.7' },
  { path: '/architecture-permits', priority: '0.7' },
  { path: '/moshav-house-planning', priority: '0.8' },
  { path: '/home-extension', priority: '0.8' },
  // An article that lives in code (src/data/builtin-articles.ts), not the API.
  { path: '/blog/architect-fees', priority: '0.7' },
  { path: '/blog/private-house-build-cost', priority: '0.7' },
  { path: '/blog/building-info-file', priority: '0.7' },
  { path: '/blog/next-generation-house-nachala', priority: '0.7' },
  { path: '/process', priority: '0.8' },
  { path: '/projects', priority: '0.9' },
  { path: '/about', priority: '0.8' },
  { path: '/contact', priority: '0.7' },
  { path: '/calculator', priority: '0.8' },
  { path: '/consultations', priority: '0.8' },
  ...['consultation', 'plot-check', 'plan-second-opinion', 'kitchen-planning', 'carpentry-planning', 'bathroom-planning', 'lighting-plan', 'facade-materials', 'suppliers-day'].map((slug) => ({ path: `/consultations/${slug}`, priority: '0.7' })),
  { path: '/blog', priority: '0.8' },
  { path: '/privacy', priority: '0.3' },
];

const today = new Date().toISOString().slice(0, 10);

function extractProjectIdsFromSitemap(xml) {
  const matches = [...xml.matchAll(/<loc>https:\/\/shiran-gilad\.com\/projects\/([^<]+)<\/loc>/g)];
  return matches.map((match) => match[1]);
}

async function fetchProjectIds() {
  try {
    const response = await fetch(API_URL, {
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      throw new Error(`API responded with ${response.status}`);
    }

    const projects = await response.json();
    if (!Array.isArray(projects)) {
      throw new Error('API response is not an array');
    }

    const ids = projects
      .map((project) => project?.id)
      .filter((id) => typeof id === 'string' && id.length > 0);

    if (ids.length === 0) {
      throw new Error('API returned no project IDs');
    }

    console.log(`[sitemap] Fetched ${ids.length} project IDs from ${API_URL}`);
    return ids;
  } catch (error) {
    console.warn(`[sitemap] API fetch failed: ${error.message}`);
    return null;
  }
}

/**
 * Published article slugs. Unlike projects there is no fallback list: an
 * article that can't be fetched is simply left out of this build's sitemap,
 * which is safer than guessing at URLs that may no longer exist.
 */
async function fetchArticleSlugs() {
  try {
    const response = await fetch(ARTICLES_API_URL, { headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error(`API responded with ${response.status}`);
    const articles = await response.json();
    if (!Array.isArray(articles)) throw new Error('API response is not an array');
    const slugs = articles
      .map((article) => article?.slug)
      .filter((slug) => typeof slug === 'string' && slug.length > 0);
    console.log(`[sitemap] Fetched ${slugs.length} article slugs`);
    return slugs;
  } catch (error) {
    console.warn(`[sitemap] Articles fetch failed: ${error.message}`);
    return [];
  }
}

function buildUrlEntry(loc, priority, changefreq = 'monthly') {
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

async function main() {
  let projectIds = await fetchProjectIds();
  const articleSlugs = await fetchArticleSlugs();

  if (!projectIds) {
    try {
      const existing = readFileSync(SITEMAP_PATH, 'utf8');
      projectIds = extractProjectIdsFromSitemap(existing);
      console.log(
        `[sitemap] Using ${projectIds.length} project IDs from existing sitemap`,
      );
    } catch {
      projectIds = [];
      console.warn('[sitemap] No fallback project IDs available');
    }
  }

  const staticEntries = STATIC_PAGES.map(({ path, priority }) =>
    buildUrlEntry(`${BASE_URL}${path === '/' ? '/' : path}`, priority),
  );

  const projectEntries = projectIds.map((id) =>
    buildUrlEntry(`${BASE_URL}/projects/${id}`, '0.6'),
  );

  const articleEntries = articleSlugs.map((slug) =>
    buildUrlEntry(`${BASE_URL}/blog/${encodeURIComponent(slug)}`, '0.6', 'weekly'),
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Static Pages -->
${staticEntries.join('\n')}

  <!-- Dynamic Project Pages -->
${projectEntries.join('\n')}

  <!-- Articles -->
${articleEntries.join('\n')}
</urlset>
`;

  writeFileSync(SITEMAP_PATH, xml, 'utf8');
  console.log(
    `[sitemap] Wrote ${STATIC_PAGES.length + projectIds.length + articleSlugs.length} URLs to ${SITEMAP_PATH}`,
  );
}

main().catch((error) => {
  console.error('[sitemap] Generation failed:', error);
  process.exit(1);
});
