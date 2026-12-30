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
import App from './App.tsx';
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

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
