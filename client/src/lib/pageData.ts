import type { QueryClient } from '@tanstack/react-query';
import type { ArticleResponse, ProjectResponse } from '@shirans/shared';
import { queryKeys } from '@/constants/queryKeys';

/** Written into the page's HTML by scripts/page-html.mjs; keep the two in step. */
const PAGE_DATA_ID = 'page-data';

type PageData =
  | { type: 'article'; article: ArticleResponse }
  | { type: 'project'; project: ProjectResponse };

function readPageData(): PageData | null {
  const json = document.getElementById(PAGE_DATA_ID)?.textContent;
  if (!json) return null;
  try {
    return JSON.parse(json) as PageData;
  } catch {
    return null;
  }
}

/**
 * Puts the article or project that came with the page's HTML into the query
 * cache, so the first render already has its text.
 *
 * Without it the app wiped the prerendered text and showed a skeleton until
 * the API answered, so a crawler could find a page with no content. That is the
 * likely cause of Google's "Soft 404" report of 2026-12-30.
 *
 * `updatedAt: 0` marks the copy as stale: it is as old as the last build, so
 * the page still asks the API and shows any later edit.
 */
export function seedPageData(queryClient: QueryClient): void {
  const data = readPageData();
  if (data?.type === 'article') {
    queryClient.setQueryData(queryKeys.article(data.article.slug), data.article, { updatedAt: 0 });
  } else if (data?.type === 'project') {
    queryClient.setQueryData(queryKeys.project(data.project.id), data.project, { updatedAt: 0 });
  }
}
