/**
 * Writes public/sitemap.xml before each build. The page list and XML live in
 * sitemap-core.mjs, shared with netlify/functions/sitemap.mjs, which serves
 * the same sitemap live (with articles published since this build). This
 * file stays the fallback the function serves if the API is down.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ARTICLES_API_URL,
  PROJECTS_API_URL,
  STATIC_PAGES,
  buildSitemapXml,
  fetchArticles,
  fetchProjects,
  projectsFromSitemap,
} from './sitemap-core.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SITEMAP_PATH = join(__dirname, '..', 'public', 'sitemap.xml');

const API_URL = process.env.SITEMAP_API_URL ?? PROJECTS_API_URL;
const ARTICLES_URL = process.env.SITEMAP_ARTICLES_API_URL ?? ARTICLES_API_URL;

async function main() {
  let projects;
  try {
    projects = await fetchProjects(API_URL);
    if (projects.length === 0) throw new Error('API returned no projects');
    console.log(`[sitemap] Fetched ${projects.length} projects from ${API_URL}`);
  } catch (error) {
    console.warn(`[sitemap] API fetch failed: ${error.message}`);
    try {
      projects = projectsFromSitemap(readFileSync(SITEMAP_PATH, 'utf8'));
      console.log(`[sitemap] Using ${projects.length} project IDs from existing sitemap`);
    } catch {
      projects = [];
      console.warn('[sitemap] No fallback project IDs available');
    }
  }

  /*
   * Unlike projects there is no fallback list: an article that can't be
   * fetched is left out of this build's sitemap, which is safer than guessing
   * at URLs that may no longer exist. The live sitemap lists it anyway.
   */
  let articles = [];
  try {
    articles = await fetchArticles(ARTICLES_URL);
    console.log(`[sitemap] Fetched ${articles.length} article slugs`);
  } catch (error) {
    console.warn(`[sitemap] Articles fetch failed: ${error.message}`);
  }

  const today = new Date().toISOString().slice(0, 10);
  writeFileSync(SITEMAP_PATH, buildSitemapXml({ projects, articles, today }), 'utf8');
  console.log(
    `[sitemap] Wrote ${STATIC_PAGES.length + projects.length + articles.length} URLs to ${SITEMAP_PATH}`,
  );
}

main().catch((error) => {
  console.error('[sitemap] Generation failed:', error);
  process.exit(1);
});
