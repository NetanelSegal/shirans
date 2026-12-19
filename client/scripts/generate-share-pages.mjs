/**
 * Writes a static HTML file per route with its link-preview tags baked in.
 *
 * Why this exists: WhatsApp, Facebook, Telegram, LinkedIn and X build a link
 * preview from the HTML the server returns, and none of them run JavaScript.
 * This is a single-page app, so every route used to return the same bare
 * index.html — no title, no description, no image — and the tags the pages set
 * at runtime never reached a crawler. Every shared link showed as a plain URL.
 *
 * Runs after `vite build`. For each route it copies dist/index.html to
 * dist/<route>.html with that route's tags in <head>. Netlify serves an
 * existing file before applying the rules in public/_redirects, so a crawler
 * gets the right tags and a browser gets the same app as before.
 *
 * Search engines get more than tags: each file also carries the page's text
 * inside <div id="root"> and its schema.org JSON-LD in <head>, both from
 * src/prerender/entry.tsx (see there). It also writes 404.html, served with a
 * 404 status for any URL that isn't a page.
 *
 * Tags carry `data-rh="true"`, the marker react-helmet-async uses for tags it
 * owns, so at runtime it replaces them instead of adding duplicates.
 *
 * The page copy comes from src/constants/pageMeta.json — the same file the
 * pages read — so a preview can't disagree with the page it links to.
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import {
  articleRoute,
  NOT_FOUND_ROUTE,
  projectRoute,
  renderPageHtml,
} from './page-html.mjs';

const require = createRequire(import.meta.url);
// @shirans/shared is built to CommonJS; load it the way Node expects.
const {
  cloudinaryShareImageUrl,
  getMainImageUrl,
  normalizeProjectResponse,
  SHARE_IMAGE_WIDTH,
  SHARE_IMAGE_HEIGHT,
} = require('@shirans/shared');

const __dirname = dirname(fileURLToPath(import.meta.url));
const CLIENT_DIR = join(__dirname, '..');
const DIST_DIR = join(CLIENT_DIR, 'dist');
const META = JSON.parse(
  readFileSync(join(CLIENT_DIR, 'src', 'constants', 'pageMeta.json'), 'utf8'),
);

const API_ORIGIN =
  process.env.SHARE_PAGES_API_ORIGIN ??
  'https://server-production-a5a6.up.railway.app';
const PROJECTS_API_URL = process.env.SHARE_PAGES_API_URL ?? `${API_ORIGIN}/api/projects`;
const ARTICLES_API_URL = `${API_ORIGIN}/api/articles/published`;
const IMAGE_SIZE = { width: SHARE_IMAGE_WIDTH, height: SHARE_IMAGE_HEIGHT };

const log = (message) => console.log(`[share-pages] ${message}`);

/**
 * The page text for crawlers, rendered from src/prerender/entry.tsx (built by
 * `vite build --ssr` into dist-prerender). Without it the pages still build,
 * with the link-preview tags only.
 */
const PRERENDER_DIR = join(CLIENT_DIR, 'dist-prerender');
const PRERENDER_ENTRY = join(PRERENDER_DIR, 'entry.js');
async function loadPrerender() {
  if (!existsSync(PRERENDER_ENTRY)) {
    console.warn('[share-pages] dist-prerender/entry.js not found; pages get preview tags only.');
    return null;
  }
  return import(pathToFileURL(PRERENDER_ENTRY).href);
}

/**
 * `/calculator` is written as `calculator.html`, not `calculator/index.html`.
 * Netlify serves `/calculator` straight from `calculator.html`, but a folder
 * with an index makes it 301 to `/calculator/` — an extra round trip for every
 * visitor and a changed URL on every existing link, including the lead links
 * in Shiran's alerts. Found on the deploy preview; `vite preview` hid it.
 */
function writeRoute(template, page) {
  const html = renderPageHtml(template, META, page, IMAGE_SIZE);
  /*
   * `filePath` exists for Hebrew slugs. A canonical URL has to be
   * percent-encoded, but the server decodes the request path before it looks
   * for a file — so a file named "%D7%9B….html" is never found and the route
   * falls back to index.html carrying the home page's preview tags. The file is
   * therefore written under the raw characters while the tags keep the encoded
   * URL. Caught on `vite preview`, which serves the same way Netlify does.
   */
  const diskPath = page.filePath ?? page.path;
  const file =
    diskPath === '/'
      ? join(DIST_DIR, 'index.html')
      : join(DIST_DIR, `${diskPath.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html, 'utf8');
}

/**
 * Project pages get their own title, description and photo. If the API can't
 * be reached the build still succeeds: those routes fall back to index.html,
 * which carries the site-wide preview — a generic card, not a blank one.
 */
async function fetchProjectPages() {
  try {
    const response = await fetch(PROJECTS_API_URL, {
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error(`API responded with ${response.status}`);
    const payload = await response.json();
    if (!Array.isArray(payload)) throw new Error('API response is not an array');

    return payload
      .map(normalizeProjectResponse)
      .filter((project) => project?.id && project?.title)
      .map((project) =>
        projectRoute(project, cloudinaryShareImageUrl(getMainImageUrl(project.media))),
      );
  } catch (error) {
    console.warn(`[share-pages] Projects API unavailable (${error.message}); project routes use the site-wide preview.`);
    return [];
  }
}

/**
 * Each published article gets its own HTML file, so a link shared in WhatsApp
 * shows that article's title, excerpt and cover rather than the site-wide card.
 * This is why publishing from the admin triggers a rebuild — see
 * server/src/services/siteRebuild.service.ts.
 */
async function fetchArticlePages() {
  try {
    const response = await fetch(ARTICLES_API_URL, { headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error(`API responded with ${response.status}`);
    const payload = await response.json();
    if (!Array.isArray(payload)) throw new Error('API response is not an array');

    return payload
      .filter((article) => article?.slug && article?.title)
      .map((article) => articleRoute(META, article));
  } catch (error) {
    console.warn(`[share-pages] Articles API unavailable (${error.message}); article routes use the site-wide preview.`);
    return [];
  }
}

/**
 * The list endpoint has no bodies (nor dates and FAQ, which the Article and
 * FAQPage JSON-LD need), so each published article is fetched by slug.
 */
async function attachArticleBodies(articlePages) {
  await Promise.all(
    articlePages.map(async (page) => {
      try {
        const url = `${API_ORIGIN}/api/articles/slug/${encodeURIComponent(page.summary.slug)}`;
        const response = await fetch(url, { headers: { Accept: 'application/json' } });
        if (!response.ok) throw new Error(`API responded with ${response.status}`);
        const article = await response.json();
        Object.assign(page, articleRoute(META, article));
      } catch (error) {
        console.warn(`[share-pages] Body of "${page.summary.slug}" unavailable (${error.message}).`);
      }
    }),
  );
}

async function main() {
  const template = readFileSync(join(DIST_DIR, 'index.html'), 'utf8');
  if (template.includes('property="og:title"')) {
    throw new Error('dist/index.html already has preview tags — was this run twice?');
  }

  const [projectPages, articlePages] = await Promise.all([
    fetchProjectPages(),
    fetchArticlePages(),
  ]);

  const staticPages = Object.entries(META.pages).map(([path, page]) => ({
    path,
    ...page,
  }));

  const prerender = await loadPrerender();
  if (prerender) {
    // Articles kept in code (src/data/builtin-articles.ts) get a page like the
    // API's, unless the admin already published one under the same slug.
    const apiSlugs = new Set(articlePages.map((p) => p.summary.slug));
    for (const article of prerender.BUILTIN_ARTICLES.filter((a) => !apiSlugs.has(a.slug))) {
      articlePages.push({ ...articleRoute(META, article), builtin: true });
    }
    await attachArticleBodies(articlePages.filter((p) => !p.builtin));
    const byPath = new Map(prerender.staticPages().map((p) => [p.path, p]));
    byPath.set('/projects', prerender.projectsIndexPage(projectPages.map((p) => p.summary)));
    byPath.set('/blog', prerender.blogIndexPage(articlePages.map((p) => p.summary)));
    for (const page of staticPages) page.prerendered = byPath.get(page.path);
    for (const page of projectPages) page.prerendered = prerender.projectPage(page.summary);
    for (const page of articlePages) page.prerendered = prerender.articlePage(page.summary);
    const missing = staticPages.filter((p) => !p.prerendered).map((p) => p.path);
    log(`Prerendered page text${missing.length ? `; none for ${missing.join(', ')}` : ' for every page'}.`);
  }

  // The projects index leads with its first project's photo at runtime
  // (pages/Projects/Projects.tsx); the preview should show the same one.
  const projectsIndex = staticPages.find((page) => page.path === '/projects');
  if (projectsIndex && projectPages[0]?.image) {
    projectsIndex.image = projectPages[0].image;
    projectsIndex.imageAlt = projectPages[0].imageAlt;
  }

  // A shared result link can't show the sender's estimate — it lives in their
  // browser session — so the recipient lands on the calculator. The preview
  // should say so, and stay out of search results.
  const calculator = META.pages['/calculator'];
  const resultPage = { path: '/calculator/result', ...calculator, noIndex: true };

  // Written last: dist/index.html is also the fallback for every route without
  // its own file, so the template must stay untouched until the others exist.
  const home = staticPages.find((page) => page.path === '/');
  const others = [
    ...staticPages.filter((page) => page.path !== '/'),
    resultPage,
    ...projectPages,
    ...articlePages,
  ];

  // Served with a real 404 status for any URL that is not a page (see public/_redirects),
  // so search engines drop dead links instead of indexing them as copies of the home page.
  writeRoute(template, NOT_FOUND_ROUTE);

  for (const page of others) writeRoute(template, page);
  writeRoute(template, home);
  writeFunctionData(template);

  log(
    `Wrote ${others.length + 1} pages: ${staticPages.length} static, 1 result, ${projectPages.length} projects, ${articlePages.length} articles.`,
  );
}

/**
 * What netlify/functions needs from this build, as a module it can bundle:
 * the untouched app template (an article published after this build is
 * rendered into it on request), the site-wide copy, and this build's sitemap,
 * served if the API is down when the live sitemap is asked for.
 */
function writeFunctionData(template) {
  const sitemapPath = join(DIST_DIR, 'sitemap.xml');
  const sitemapXml = existsSync(sitemapPath) ? readFileSync(sitemapPath, 'utf8') : '';
  mkdirSync(PRERENDER_DIR, { recursive: true });
  writeFileSync(
    join(PRERENDER_DIR, 'build-data.mjs'),
    [
      '// Written by scripts/generate-share-pages.mjs. Do not edit.',
      `export const template = ${JSON.stringify(template)};`,
      `export const meta = ${JSON.stringify(META)};`,
      `export const imageSize = ${JSON.stringify(IMAGE_SIZE)};`,
      `export const buildSitemapXml = ${JSON.stringify(sitemapXml)};`,
      '',
    ].join('\n'),
    'utf8',
  );
}

main().catch((error) => {
  console.error('[share-pages] Failed:', error);
  process.exit(1);
});
