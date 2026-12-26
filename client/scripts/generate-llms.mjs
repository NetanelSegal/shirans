import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Writes public/llms.txt (https://llmstxt.org): a short, plain-text map of the
 * site for AI assistants (ChatGPT, Claude, Perplexity, Gemini), so when someone
 * asks them about an architect for a private home they get who Shiran is, what
 * she does and which page answers what, from her own words.
 *
 * Page titles and descriptions come from src/constants/pageMeta.json, the same
 * file the pages and share previews read, so the three never drift apart.
 * Articles published from the admin come from the API; if it can't be reached
 * the file is still written, without them.
 */

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = join(__dirname, '..', 'public');
const OUTPUT_PATH = join(PUBLIC_DIR, 'llms.txt');
const PAGE_META_PATH = join(__dirname, '..', 'src', 'constants', 'pageMeta.json');

const BASE_URL = 'https://shiran-gilad.com';
const ARTICLES_API_URL =
  process.env.SITEMAP_ARTICLES_API_URL ??
  'https://server-production-a5a6.up.railway.app/api/articles/published';

const SERVICE_PATHS = [
  '/private-house-architecture',
  '/moshav-house-planning',
  '/home-extension',
  '/architecture-permits',
  '/interior-design',
  '/architectural-consulting',
  '/online-architecture-consulting',
  '/plan-check',
  '/plot-guide',
];

const MAIN_PATHS = ['/', '/process', '/services', '/projects', '/about', '/calculator', '/blog', '/contact'];

/** Articles that live in code (src/data/builtin-articles.ts, guide-articles.ts), not the API. */
const BUILTIN_ARTICLES = [
  {
    slug: 'architect-fees',
    title: 'כמה עולה אדריכל לבית פרטי?',
    excerpt: 'ממה מורכב שכר אדריכל לבית פרטי, מה משפיע על המחיר, ואיך משווים בין הצעות בצורה נכונה.',
  },
  {
    slug: 'private-house-build-cost',
    title: 'כמה עולה לבנות בית פרטי? כל מה שמשפיע על העלות',
    excerpt: 'ממה מורכבת עלות בניית בית פרטי, מה הכי משפיע על המחיר, ואיך שומרים על התקציב מהתכנון ועד המפתח.',
  },
  {
    slug: 'building-info-file',
    title: 'מה זה תיק מידע, ולמה הוא הצעד הראשון בבניית בית',
    excerpt: 'מה כולל תיק מידע מהוועדה המקומית, איך מבקשים אותו, כמה זמן זה לוקח ומה עושים איתו.',
  },
  {
    slug: 'next-generation-house-nachala',
    title: 'בית לדור המשך בנחלה: מה מותר ואיך מתחילים',
    excerpt: 'כמה בתים מותר לבנות בנחלה, מה זה בן ממשיך, מי צריך לאשר, ואיך מתכננים בית שני ליד בית ההורים.',
  },
];

/** One line, no markdown, at most `max` characters. */
function oneLine(text, max = 200) {
  const flat = String(text ?? '')
    .replace(/[#*_>`[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return flat.length > max ? `${flat.slice(0, max - 1).trimEnd()}…` : flat;
}

async function fetchArticles() {
  try {
    const response = await fetch(ARTICLES_API_URL, { headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error(`API responded with ${response.status}`);
    const articles = await response.json();
    if (!Array.isArray(articles)) throw new Error('API response is not an array');
    return articles
      .filter((article) => typeof article?.slug === 'string' && typeof article?.title === 'string')
      .map((article) => ({
        slug: article.slug,
        title: article.title,
        excerpt: article.seoDescription || article.excerpt || '',
      }));
  } catch (error) {
    console.warn(`[llms] Articles fetch failed: ${error.message}`);
    return [];
  }
}

function pageLine(pages, path) {
  const meta = pages[path];
  if (!meta) throw new Error(`[llms] No pageMeta.json entry for ${path}`);
  const url = `${BASE_URL}${path === '/' ? '/' : path}`;
  return `- [${meta.title}](${url}): ${oneLine(meta.description)}`;
}

function articleLine({ slug, title, excerpt }) {
  const url = `${BASE_URL}/blog/${encodeURIComponent(slug)}`;
  const summary = oneLine(excerpt);
  return summary ? `- [${oneLine(title, 120)}](${url}): ${summary}` : `- [${oneLine(title, 120)}](${url})`;
}

async function main() {
  const { pages } = JSON.parse(readFileSync(PAGE_META_PATH, 'utf8'));
  const apiArticles = await fetchArticles();
  const builtinSlugs = new Set(BUILTIN_ARTICLES.map((article) => article.slug));
  const articles = [...BUILTIN_ARTICLES, ...apiArticles.filter((a) => !builtinSlugs.has(a.slug))];

  const text = `# שירן גלעד – אדריכלות ועיצוב פנים לבתים פרטיים

> שירן גלעד היא אדריכלית ומעצבת פנים שמתמחה בבתים פרטיים: תכנון בית פרטי ובית בנחלה או בהרחבה במושב, תוספות בנייה וממ"ד, רישוי והיתרי בנייה, עיצוב פנים וייעוץ אדריכלי. עובדת בכל הארץ, עם 10 שנות ניסיון ויותר מ-40 לקוחות מרוצים, וליווי אישי מהמגרש ועד המפתח.

Shiran Gilad is an Israeli architect and interior designer specialising in private homes: planning a private house (including on a moshav plot or nachala), home extensions and safe rooms (mamad), building permits, interior design and architectural consulting, nationwide across Israel. The site is in Hebrew.

## פרטי קשר

- טלפון ו-וואטסאפ: 052-5174443
- דוא"ל: Studioimpact.shiran@gmail.com
- אינסטגרם: https://www.instagram.com/shiran_gilad/
- טופס יצירת קשר: ${BASE_URL}/contact
- אזור שירות: כל הארץ. המשרד בחריש, עם שירות צמוד באזור השרון ועמק חפר.

## שירותים

${SERVICE_PATHS.map((path) => pageLine(pages, path)).join('\n')}

## עמודים מרכזיים

${MAIN_PATHS.map((path) => pageLine(pages, path)).join('\n')}

## מדריכים ומאמרים

${articles.map(articleLine).join('\n')}

## Optional

- [מפת האתר](${BASE_URL}/sitemap.xml)
- [מדיניות פרטיות](${BASE_URL}/privacy)
`;

  writeFileSync(OUTPUT_PATH, text, 'utf8');
  console.log(`[llms] Wrote ${OUTPUT_PATH} with ${articles.length} articles`);
}

main().catch((error) => {
  console.error('[llms] Generation failed:', error);
  process.exit(1);
});
