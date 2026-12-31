import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionGlobalConfig } from 'motion/react';
import '@fontsource/assistant/300.css';
import '@fontsource/assistant/400.css';
import '@fontsource/assistant/500.css';
import '@fontsource/assistant/600.css';
import '@fontsource/assistant/700.css';
import '@fontsource/assistant/800.css';
import './index.css';
import App, { preloadPage } from './App.tsx';
import { envConfig } from '@/config/env';
import { initAnalytics } from '@/lib/analytics';
import { seedPageData } from '@/lib/pageData';
import { queryClient } from '@/lib/queryClient';

/**
 * Search engines and AI crawlers that run JavaScript (Googlebot, Bingbot…)
 * take their snapshot of the page once, often before a scroll-triggered
 * entrance animation has run, so content still at opacity 0 can be read as
 * hidden. They get the page already in place; people see no difference.
 */
const isCrawler =
  /bot\b|crawl|spider|slurp|googlebot|bingbot|google-inspectiontool|oai-searchbot|chatgpt-user|gptbot|perplexity|claudebot|claude-user|claude-searchbot/i.test(
    navigator.userAgent,
  );

MotionGlobalConfig.skipAnimations =
  envConfig.skipAnimations ||
  isCrawler ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

initAnalytics();
seedPageData(queryClient);

const root = document.getElementById('root')!;

const render = () =>
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );

/**
 * The first render replaces the text that came with the HTML, so it waits for
 * the page's own code. Rendering sooner left an empty page with a loader, and a
 * crawler that looked at that moment found no content ("Soft 404", 2026-12-30).
 * If the code can't be loaded even on a second try, the text stays: more use to
 * a reader than an error screen.
 */
async function start() {
  if (root.hasChildNodes()) {
    try {
      await preloadPage(location.pathname).catch(() => preloadPage(location.pathname));
    } catch (error) {
      console.error('Could not load the page code', error);
      return;
    }
  }
  render();
}

void start();
