/**
 * Builds the HTML a crawler gets for one route: the app's index.html with the
 * route's <title>, description, canonical, link-preview tags and JSON-LD in
 * <head>, and its readable text inside <div id="root">.
 *
 * Shared by two callers that must produce the same page:
 * - scripts/generate-share-pages.mjs, which writes one file per route at build time;
 * - netlify/functions/page-fallback.mjs, which renders an article or project that
 *   was published after the last build, on request, instead of letting that URL
 *   fall back to the home page's HTML (and its canonical tag).
 *
 * Pure functions with no file or network access, so the Netlify function can
 * bundle this file as is. The site-wide copy (`meta`) is passed in.
 */

export const BASE_URL = 'https://shiran-gilad.com';
const OG_LOCALE = 'he_IL';

/** The element src/lib/pageData.ts reads; keep the two in step. */
const PAGE_DATA_ID = 'page-data';

/** `<` escaped so article text can never close the script tag early. */
export const jsonForScript = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

export function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function absoluteUrl(pathOrUrl) {
  if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
  return `${BASE_URL}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

export function canonicalUrl(path) {
  return path === '/' ? `${BASE_URL}/` : `${BASE_URL}${path}`;
}

/** Mirrors components/Seo/PageSeo.tsx — keep the two tag sets matching. */
export function buildHead(meta, { path, title, description, image, imageAlt, noIndex }, imageSize) {
  const url = canonicalUrl(path);
  const imageUrl = absoluteUrl(image ?? meta.defaultImage);
  const alt = imageAlt ?? meta.defaultImageAlt;
  const tag = (html) => `    ${html}`;
  const metaTag = (attr, key, content) =>
    tag(`<meta ${attr}="${key}" content="${escapeAttr(content)}" data-rh="true" />`);

  return [
    tag(`<title>${escapeAttr(title)}</title>`),
    metaTag('name', 'description', description),
    tag(`<link rel="canonical" href="${escapeAttr(url)}" data-rh="true" />`),
    ...(noIndex ? [metaTag('name', 'robots', 'noindex, nofollow')] : []),
    metaTag('property', 'og:site_name', meta.siteName),
    metaTag('property', 'og:title', title),
    metaTag('property', 'og:description', description),
    metaTag('property', 'og:type', 'website'),
    metaTag('property', 'og:url', url),
    metaTag('property', 'og:image', imageUrl),
    metaTag('property', 'og:image:width', imageSize.width),
    metaTag('property', 'og:image:height', imageSize.height),
    metaTag('property', 'og:image:alt', alt),
    metaTag('property', 'og:locale', OG_LOCALE),
    metaTag('name', 'twitter:card', 'summary_large_image'),
    metaTag('name', 'twitter:title', title),
    metaTag('name', 'twitter:description', description),
    metaTag('name', 'twitter:image', imageUrl),
    metaTag('name', 'twitter:image:alt', alt),
  ].join('\n');
}

/**
 * The full HTML of one route. `template` is the untouched dist/index.html;
 * `page.prerendered` (from src/prerender/entry.tsx) adds the text and JSON-LD.
 * `page.data` is the article or project itself, for the app's first render: the
 * app replaces the text above as soon as it starts, and without the data it had
 * only a loading skeleton to show until the API answered: an empty page, which
 * is the likely cause of Google's "Soft 404" report of 2026-12-30.
 */
export function renderPageHtml(template, meta, page, imageSize) {
  const { prerendered } = page;
  // Marked like the meta tags, so react-helmet-async replaces them at runtime
  // instead of adding its own copies beside them.
  const jsonLd = (prerendered?.jsonLd ?? []).map(
    (data) => `    <script type="application/ld+json" data-rh="true">${jsonForScript(data)}</script>`,
  );
  let html = template.replace(
    '</head>',
    () => `${[buildHead(meta, page, imageSize), ...jsonLd].join('\n')}\n  </head>`,
  );
  if (prerendered?.html) {
    if (!html.includes('<div id="root"></div>')) {
      throw new Error('dist/index.html has no empty <div id="root"></div> to fill.');
    }
    html = html.replace('<div id="root"></div>', () => `<div id="root">${prerendered.html}</div>`);
  }
  if (page.data) {
    html = html.replace(
      '</body>',
      () => `  <script type="application/json" id="${PAGE_DATA_ID}">${jsonForScript(page.data)}</script>\n</body>`,
    );
  }
  return html;
}

const plainText = (html) =>
  String(html ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Route data for one article, from the API's article object (or a built-in
 * one). `summary` is what src/prerender/entry.tsx's articlePage() renders.
 */
export function articleRoute(meta, article) {
  return {
    // Encoded for the canonical and og:url tags…
    path: `/blog/${encodeURIComponent(article.slug)}`,
    // …but written to disk under the raw slug the server will look up.
    filePath: `/blog/${article.slug}`,
    title: article.seoTitle || `${article.title} | ${meta.siteName}`,
    description: (article.seoDescription || plainText(article.excerpt)).slice(0, 160),
    image: article.coverImage || undefined,
    imageAlt: article.coverImageAlt || article.title,
    summary: {
      slug: article.slug,
      title: article.title,
      excerpt: article.excerpt,
      body: article.body,
      seoDescription: article.seoDescription,
      coverImage: article.coverImage,
      publishedAt: article.publishedAt,
      createdAt: article.createdAt,
      updatedAt: article.updatedAt,
      faq: article.faq,
    },
    // The list endpoint has no body or FAQ, and the page can't render without them.
    data:
      typeof article.body === 'string' && Array.isArray(article.faq)
        ? { type: 'article', article }
        : undefined,
  };
}

/**
 * Route data for one project. `project` is already normalized
 * (normalizeProjectResponse) and `imageUrl` is its share-sized photo.
 */
export function projectRoute(project, imageUrl) {
  const firstParagraph = String(project.description ?? '').split('\n')[0];
  return {
    path: `/projects/${project.id}`,
    // Same wording as pages/Project/Project.tsx.
    title: `${project.title} - שירן גלעד אדריכלות ועיצוב פנים`,
    description:
      firstParagraph.length > 160 ? `${firstParagraph.substring(0, 160)}...` : firstParagraph,
    image: imageUrl || undefined,
    imageAlt: project.title,
    summary: {
      id: project.id,
      title: project.title,
      description: project.description,
      imageUrl: imageUrl || undefined,
    },
    data: { type: 'project', project },
  };
}

/** Served with a 404 status for any URL that is not a page. */
export const NOT_FOUND_ROUTE = {
  path: '/404',
  title: '404 - דף לא נמצא | שירן גלעד אדריכלות ועיצוב פנים',
  description: 'הדף שביקשת לא נמצא. חזור לעמוד הבית או עיין בפרויקטים שלנו.',
  noIndex: true,
};
