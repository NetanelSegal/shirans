import logger from '../middleware/logger';

/**
 * Tells Bing (and the other IndexNow search engines: Yandex, Seznam, Naver)
 * that a page was published, changed or removed, so it is crawled within
 * minutes instead of whenever the crawler next comes by. ChatGPT search and
 * Copilot draw heavily on Bing's index, so this is how a new article reaches
 * them quickly. Google does not use IndexNow; it reads the live sitemap.
 *
 * The key is public by design: the site serves it at /<key>.txt
 * (client/public), which proves to the search engine that the ping is ours.
 *
 * Production only, and fire-and-forget like triggerSiteRebuild: a failed ping
 * must never fail the publish that triggered it.
 */
export const INDEXNOW_KEY = 'a94e46fd3c0c142859fe358cadf77128';
const SITE_HOST = 'shiran-gilad.com';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

export function articleUrl(slug: string): string {
  return `https://${SITE_HOST}/blog/${encodeURIComponent(slug)}`;
}

export function notifyIndexNow(urls: string[]): void {
  if (process.env.NODE_ENV !== 'production' || urls.length === 0) return;

  void fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: SITE_HOST,
      key: INDEXNOW_KEY,
      keyLocation: `https://${SITE_HOST}/${INDEXNOW_KEY}.txt`,
      urlList: [...urls, `https://${SITE_HOST}/blog`],
    }),
  })
    .then((response) => {
      if (response.ok) logger.info('IndexNow notified', { urls });
      else logger.warn('IndexNow returned an error', { urls, status: response.status });
    })
    .catch((error) => logger.warn('IndexNow unreachable', { urls, error }));
}
