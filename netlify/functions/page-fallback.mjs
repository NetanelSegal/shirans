/**
 * Renders an article or project page that has no HTML file of its own.
 *
 * Every page gets a file at build time (client/scripts/generate-share-pages.mjs),
 * with its text, title, canonical URL and JSON-LD, so crawlers that don't run
 * JavaScript can read it. An article published after the last build had no
 * file, so it fell back to the home page's HTML: search engines and AI search
 * tools saw the home page's text and a canonical tag pointing at the home
 * page, and left the article out of their index. Found 2026-12-19, when four
 * articles published since the last deploy were all served that way.
 *
 * This function closes the gap: Netlify serves the build's file when there is
 * one (`preferStatic`), and otherwise calls this, which fetches the article or
 * project from the API and renders it with the same code the build uses. A
 * slug the API doesn't know gets the real 404 page and status, so made-up
 * URLs stop being indexed as copies of the home page.
 */
import { articlePage, projectPage } from '../../client/dist-prerender/entry.js';
import { imageSize, meta, template } from '../../client/dist-prerender/build-data.mjs';
import {
  articleRoute,
  NOT_FOUND_ROUTE,
  projectRoute,
  renderPageHtml,
} from '../../client/scripts/page-html.mjs';
import shared from '@shirans/shared';

const { cloudinaryShareImageUrl, getMainImageUrl, normalizeProjectResponse } = shared;

const API_ORIGIN = 'https://server-production-a5a6.up.railway.app';

const html = (body, status, cacheSeconds) =>
  new Response(body, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=UTF-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
      // Says which pages came from here rather than from the build, for checking with curl.
      'X-Rendered-By': 'page-fallback',
      // Cached at Netlify's edge, so the API is asked at most once per page every few minutes.
      'Netlify-CDN-Cache-Control': `public, durable, s-maxage=${cacheSeconds}, stale-while-revalidate=86400`,
    },
  });

const notFound = () => html(renderPageHtml(template, meta, NOT_FOUND_ROUTE, imageSize), 404, 300);

async function fetchJson(url) {
  const response = await fetch(url, { headers: { Accept: 'application/json' } });
  if (response.status === 404 || response.status === 400) return null;
  if (!response.ok) throw new Error(`API responded with ${response.status}`);
  return response.json();
}

async function articleHtml(slug) {
  const article = await fetchJson(`${API_ORIGIN}/api/articles/slug/${encodeURIComponent(slug)}`);
  if (!article?.slug || !article.title || article.published === false) return null;
  const route = articleRoute(meta, article);
  return renderPageHtml(template, meta, { ...route, prerendered: articlePage(route.summary) }, imageSize);
}

async function projectHtml(id) {
  const raw = await fetchJson(`${API_ORIGIN}/api/projects/single?id=${encodeURIComponent(id)}`);
  const project = raw ? normalizeProjectResponse(raw) : null;
  if (!project?.id || !project.title) return null;
  const route = projectRoute(project, cloudinaryShareImageUrl(getMainImageUrl(project.media)));
  return renderPageHtml(template, meta, { ...route, prerendered: projectPage(route.summary) }, imageSize);
}

export default async function pageFallback(request) {
  const { pathname } = new URL(request.url);
  const match = pathname.match(/^\/(blog|projects)\/([^/]+)\/?$/);
  if (!match) return notFound();

  let key;
  try {
    key = decodeURIComponent(match[2]);
  } catch {
    return notFound();
  }

  try {
    const page = match[1] === 'blog' ? await articleHtml(key) : await projectHtml(key);
    return page ? html(page, 200, 600) : notFound();
  } catch (error) {
    // The API is down: give people the app (it loads the page itself), and
    // tell crawlers to come back later rather than index an empty page.
    console.error(`[page-fallback] ${pathname}: ${error.message}`);
    return new Response(template, {
      status: 503,
      headers: { 'Content-Type': 'text/html; charset=UTF-8', 'Retry-After': '600', 'Cache-Control': 'no-store' },
    });
  }
}

export const config = {
  path: ['/blog/*', '/projects/*'],
  // The build's own file for a page always wins; this only runs for pages without one.
  preferStatic: true,
};
