/**
 * The sitemap's pages and XML, shared by two callers:
 * - scripts/generate-sitemap.mjs writes public/sitemap.xml before each build;
 * - netlify/functions/sitemap.mjs serves /sitemap.xml live, so an article
 *   published since the last build is listed the moment it is published.
 *
 * Pure apart from `fetch`, so the Netlify function can bundle it as is.
 */

export const BASE_URL = 'https://shiran-gilad.com';
const API_ORIGIN = 'https://server-production-a5a6.up.railway.app';
export const PROJECTS_API_URL = `${API_ORIGIN}/api/projects`;
export const ARTICLES_API_URL = `${API_ORIGIN}/api/articles/published`;

export const STATIC_PAGES = [
  { path: '/', priority: '1.0' },
  { path: '/services', priority: '0.8' },
  { path: '/private-house-architecture', priority: '0.8' },
  { path: '/interior-design', priority: '0.8' },
  { path: '/architectural-consulting', priority: '0.7' },
  { path: '/online-architecture-consulting', priority: '0.7' },
  { path: '/architecture-permits', priority: '0.7' },
  { path: '/moshav-house-planning', priority: '0.8' },
  { path: '/home-extension', priority: '0.8' },
  // Articles that live in code (src/data/builtin-articles.ts), not the API.
  { path: '/blog/architect-fees', priority: '0.7' },
  { path: '/blog/private-house-build-cost', priority: '0.7' },
  { path: '/blog/building-info-file', priority: '0.7' },
  { path: '/blog/next-generation-house-nachala', priority: '0.7' },
  { path: '/process', priority: '0.8' },
  { path: '/projects', priority: '0.9' },
  { path: '/about', priority: '0.8' },
  { path: '/contact', priority: '0.7' },
  { path: '/calculator', priority: '0.8' },
  { path: '/plan-check', priority: '0.8' },
  { path: '/plot-guide', priority: '0.8' },
  { path: '/planning-mistakes', priority: '0.8' },
  { path: '/blog', priority: '0.8' },
  { path: '/privacy', priority: '0.3' },
];

const day = (value) => {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? date.toISOString().slice(0, 10) : null;
};

async function fetchJsonArray(url) {
  const response = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`API responded with ${response.status}`);
  const payload = await response.json();
  if (!Array.isArray(payload)) throw new Error('API response is not an array');
  return payload;
}

/** `[{ id, updatedAt }]` of every project. Throws if the API can't be read. */
export async function fetchProjects(url = PROJECTS_API_URL) {
  const projects = await fetchJsonArray(url);
  return projects
    .filter((project) => typeof project?.id === 'string' && project.id.length > 0)
    .map((project) => ({ id: project.id, updatedAt: project.updatedAt ?? null }));
}

/** `[{ slug, updatedAt }]` of every published article. Throws if the API can't be read. */
export async function fetchArticles(url = ARTICLES_API_URL) {
  const articles = await fetchJsonArray(url);
  return articles
    .filter((article) => typeof article?.slug === 'string' && article.slug.length > 0)
    .map((article) => ({
      slug: article.slug,
      updatedAt: article.updatedAt ?? article.publishedAt ?? null,
    }));
}

function urlEntry(loc, lastmod, priority, changefreq = 'monthly') {
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

/**
 * `today` dates the static pages (they change with a build). Projects and
 * articles carry their own last edit, so search engines can tell which
 * pages really changed instead of seeing every date move on each build.
 */
export function buildSitemapXml({ projects, articles, today }) {
  const staticEntries = STATIC_PAGES.map(({ path, priority }) =>
    urlEntry(`${BASE_URL}${path}`, today, priority),
  );
  const projectEntries = projects.map(({ id, updatedAt }) =>
    urlEntry(`${BASE_URL}/projects/${id}`, day(updatedAt) ?? today, '0.6'),
  );
  const articleEntries = articles.map(({ slug, updatedAt }) =>
    urlEntry(`${BASE_URL}/blog/${encodeURIComponent(slug)}`, day(updatedAt) ?? today, '0.6', 'weekly'),
  );

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Static Pages -->
${staticEntries.join('\n')}

  <!-- Dynamic Project Pages -->
${projectEntries.join('\n')}

  <!-- Articles -->
${articleEntries.join('\n')}
</urlset>
`;
}

/** Project ids already in a sitemap, for a build that can't reach the API. */
export function projectsFromSitemap(xml) {
  const matches = [...xml.matchAll(/<loc>https:\/\/shiran-gilad\.com\/projects\/([^<]+)<\/loc>/g)];
  return matches.map((match) => ({ id: match[1], updatedAt: null }));
}
