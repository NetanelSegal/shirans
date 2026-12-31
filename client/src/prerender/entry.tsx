/* eslint-disable react-refresh/only-export-components -- build-time module, never hot-reloaded */
import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { aboutHero, aboutServices, aboutStory, aboutVision } from '@/data/about-content';
import { content as processSteps } from '@/data/process-info';
import { SERVICE_PAGES, type ServicePage } from '@/data/service-pages';
import { getServiceGuide } from '@/data/service-guides';
import {
  NOTE_KIND_LABEL,
  PLAN_CHECK_QUESTIONS,
  PLAN_CHECK_EXCLUDED,
  PLAN_CHECK_FAQ,
  PLAN_CHECK_INCLUDED,
  PLAN_CHECK_MOMENTS,
  PLAN_CHECK_ORDER_HREF,
  PLAN_CHECK_PATH,
  PLAN_CHECK_PRICE,
  PLAN_CHECK_STEPS,
  PLAN_NOTES,
  planCheckAbout,
  planCheckHero,
} from '@/data/plan-check';
import type { FaqItem } from '@/components/ui/Faq';
import * as planChecklist from '@/data/plan-checklist';
import {
  PLOT_GUIDE_CHAPTERS,
  PLOT_GUIDE_FAQ,
  PLOT_GUIDE_INCLUDED,
  PLOT_GUIDE_ORDER_HREF,
  PLOT_GUIDE_PATH,
  PLOT_GUIDE_PRICE,
  PLOT_GUIDE_QUESTIONS,
  PLOT_GUIDE_REFUND,
  PLOT_GUIDE_STEPS,
  plotGuideAbout,
  plotGuideHero,
} from '@/data/plot-guide';
import { PRIVACY_INTRO, PRIVACY_SECTIONS, PRIVACY_UPDATED } from '@/data/privacy-policy';
import { fallbackTestimonials } from '@/data/shiran.testimonials';
import { EXPERIENCE_STATS, homeAbout, homeFaq, homeHero } from '@/data/home-content';
import { SERVICES } from '@/constants/services';
import { EMAIL, PHONE_DISPLAY, PHONE_HREF, SERVICE_AREA_LINE } from '@/constants/contact';
import { getPageMeta, type StaticPagePath } from '@/constants/pageMeta';
import { BASE_URL } from '@/constants/urls';
import {
  BUSINESS_ID,
  breadcrumbJsonLd,
  businessJsonLd,
  faqJsonLd,
  serviceJsonLd,
  type JsonLd,
} from '@/lib/structuredData';

/** Articles that live in code; the build writes their pages like the API's. */
export { BUILTIN_ARTICLES } from '@/data/builtin-articles';

/**
 * The project helpers netlify/functions/page-fallback.mjs needs, from this
 * bundle rather than @shirans/shared's own build, whose schemas load jsdom.
 */
export {
  cloudinaryShareImageUrl,
  getMainImageUrl,
  normalizeProjectResponse,
} from '@shirans/shared';

/**
 * Build-time HTML for crawlers.
 *
 * The site is a single-page app: without this, every page's HTML is an empty
 * <div id="root"> until JavaScript runs, and search engines that don't run it
 * (or run it days later) see no text at all. scripts/generate-share-pages.mjs
 * calls these functions after `vite build` and writes the markup into each
 * route's root element, plus the page's JSON-LD into its <head>.
 *
 * This is a plain, readable version of each page built from the same data
 * files the React pages render, not a copy of their layout. The app replaces
 * it with `createRoot().render()` once the page's own code has loaded (see
 * main.tsx), so it shows only until then, and never needs to match the React
 * tree.
 */

export interface PrerenderedPage {
  path: string;
  html: string;
  jsonLd: JsonLd[];
}

const NAV_LINKS: { href: string; label: string }[] = [
  { href: '/', label: 'דף הבית' },
  { href: '/services', label: 'שירותים' },
  { href: '/projects', label: 'פרויקטים' },
  { href: '/process', label: 'התהליך' },
  { href: '/about', label: 'אודות' },
  { href: '/blog', label: 'מגזין' },
  { href: '/calculator', label: 'מחשבון עלות' },
  { href: '/contact', label: 'צור קשר' },
];

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className='mx-auto max-w-3xl px-6 py-10 text-ink'>
      <nav aria-label='ניווט ראשי' className='mb-10'>
        <ul className='flex flex-wrap gap-x-5 gap-y-2 text-small'>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <main className='flex flex-col gap-10'>{children}</main>
      <footer className='mt-16 flex flex-col gap-2 text-small text-ink-muted'>
        <p>שירן גלעד · אדריכלות ועיצוב פנים לבתים פרטיים</p>
        <p>{SERVICE_AREA_LINE}</p>
        <p>
          טלפון: <a href={PHONE_HREF}>{PHONE_DISPLAY}</a> · דוא״ל: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
      </footer>
    </div>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className='flex flex-col gap-4'>
      <h2 className='text-h2'>{title}</h2>
      {children}
    </section>
  );
}

const Paragraphs = ({ items }: { items: string[] }) => (
  <>
    {items.map((text) => (
      <p key={text} className='text-body text-ink-muted'>
        {text}
      </p>
    ))}
  </>
);

/** **bold** markers in process-info are for the React page; plain text here. */
const plain = (text: string) => text.replace(/\*\*/g, '').trim();

function ServiceLinks() {
  return (
    <ul className='flex flex-col gap-3'>
      {SERVICES.map((service) => (
        <li key={service.id}>
          <a href={service.href}>{service.title}</a> — {service.description}
        </li>
      ))}
    </ul>
  );
}

/** '10 שנות ניסיון · +40 לקוחות מרוצים' */
const STATS_LINE = EXPERIENCE_STATS.map((stat) => `${stat.value} ${stat.label}`).join(' · ');

const render = (node: ReactNode) => renderToStaticMarkup(<Shell>{node}</Shell>);

function homePage(): PrerenderedPage {
  return {
    path: '/',
    html: render(
      <>
        <header className='flex flex-col gap-4'>
          <p className='text-small'>{homeHero.eyebrow}</p>
          <h1 className='text-h1'>{homeHero.title}</h1>
          <p className='text-lead text-ink-muted'>{homeHero.subtitle}</p>
          <p className='text-body'>{STATS_LINE}</p>
        </header>
        <Block title={homeAbout.title}>
          <p className='text-body text-ink-muted'>{homeAbout.body}</p>
          <Paragraphs items={aboutStory.paragraphs.slice(0, 2)} />
          <a href='/about'>עוד עליי</a>
        </Block>
        <Block title='השירותים שלי'>
          <ServiceLinks />
        </Block>
        <Block title='התהליך מתחילתו ועד סופו'>
          <ol className='flex flex-col gap-3'>
            {processSteps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>: {plain(step.shortText)}
              </li>
            ))}
          </ol>
          <a href='/process'>לתהליך המלא</a>
        </Block>
        <Block title='מה אומרים עלינו'>
          {fallbackTestimonials.map((testimonial) => (
            <blockquote key={testimonial.name} className='text-body text-ink-muted'>
              <p>{testimonial.message}</p>
              <footer>— {testimonial.name}</footer>
            </blockquote>
          ))}
        </Block>
        <Block title={homeFaq.title}>
          {homeFaq.items.map((item) => (
            <div key={item.question}>
              <h3 className='text-h3'>{item.question}</h3>
              <p className='text-body text-ink-muted'>{item.answer}</p>
              {item.link && <a href={item.link.href}>{item.link.label}</a>}
            </div>
          ))}
        </Block>
        <Block title='מתחילים לתכנן את הבית שלכם?'>
          <p className='text-body text-ink-muted'>
            <a href='/contact'>השאירו פרטים</a> או התקשרו <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>.
          </p>
        </Block>
      </>,
    ),
    jsonLd: [businessJsonLd(), faqJsonLd(homeFaq.items)],
  };
}

function servicePage(page: ServicePage): PrerenderedPage {
  const path = `/${page.slug}`;
  const meta = getPageMeta(path as StaticPagePath);
  const guide = getServiceGuide(page.slug);
  return {
    path,
    html: render(
      <>
        <header className='flex flex-col gap-4'>
          <h1 className='text-h1'>{page.title}</h1>
          <p className='text-lead text-ink-muted'>{page.subtitle}</p>
          <p className='text-body'>{STATS_LINE}</p>
        </header>
        <Block title={page.intro.title}>
          <Paragraphs items={page.intro.body} />
        </Block>
        <Block title={page.includes.title}>
          <ul className='flex flex-col gap-3'>
            {page.includes.items.map((item) => (
              <li key={item.title}>
                <h3 className='text-h3'>{item.title}</h3>
                <p className='text-body text-ink-muted'>{item.description}</p>
              </li>
            ))}
          </ul>
        </Block>
        <Block title={page.steps.title}>
          <p className='text-body text-ink-muted'>{page.steps.subtitle}</p>
          <ol className='flex flex-col gap-3'>
            {page.steps.items.map((step) => (
              <li key={step.title}>
                <h3 className='text-h3'>{step.title}</h3>
                <p className='text-body text-ink-muted'>{step.description}</p>
              </li>
            ))}
          </ol>
        </Block>
        {guide && (
          <Block title={guide.title}>
            {guide.sections.map((section) => (
              <div key={section.heading} className='flex flex-col gap-3'>
                <h3 className='text-h3'>{section.heading}</h3>
                <Paragraphs items={section.paragraphs} />
              </div>
            ))}
          </Block>
        )}
        {page.checklist && (
          <Block title={page.checklist.title}>
            {page.checklist.body && <p className='text-body text-ink-muted'>{page.checklist.body}</p>}
            <ul className='flex flex-col gap-2'>
              {page.checklist.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Block>
        )}
        <Block title='שאלות נפוצות'>
          {page.faq.map((item) => (
            <div key={item.question} className='flex flex-col gap-2'>
              <h3 className='text-h3'>{item.question}</h3>
              <p className='text-body text-ink-muted'>{item.answer}</p>
            </div>
          ))}
        </Block>
        {page.note && (
          <Block title={page.note.title}>
            <p className='text-body text-ink-muted'>{page.note.body}</p>
          </Block>
        )}
        <Block title={page.cta.title}>
          <p className='text-body text-ink-muted'>
            {page.cta.subtitle}: <a href='/contact'>לקביעת שיחת היכרות</a> או{' '}
            <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>.
          </p>
        </Block>
        <Block title='שירותים נוספים'>
          <ServiceLinks />
        </Block>
      </>,
    ),
    jsonLd: [
      businessJsonLd(),
      serviceJsonLd({ name: page.title, description: meta.description, path, faq: page.faq }),
    ],
  };
}

function planCheckPage(): PrerenderedPage {
  const { description } = getPageMeta(PLAN_CHECK_PATH);
  return {
    path: PLAN_CHECK_PATH,
    html: render(
      <>
        <header className='flex flex-col gap-4'>
          <h1 className='text-h1'>
            {planCheckHero.name}: {planCheckHero.questions[0]}
          </h1>
          <p className='text-lead text-ink-muted'>{planCheckHero.subtitle}</p>
          <p className='text-body'>
            {PLAN_CHECK_PRICE} ₪. {planCheckHero.credit}
          </p>
          <p className='text-body'>
            <a href={PLAN_CHECK_ORDER_HREF}>להזמנה בוואטסאפ</a> או <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          </p>
        </header>
        <Block title='לפני שמאשרים, תשאלו את עצמכם'>
          <ul className='flex flex-col gap-2'>
            {PLAN_CHECK_QUESTIONS.map((item) => (
              <li key={item.question}>
                <strong>{item.question}</strong> {item.answer}
              </li>
            ))}
          </ul>
        </Block>
        <Block title='מה מקבלים'>
          <ul className='flex flex-col gap-2'>
            {PLAN_CHECK_INCLUDED.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Block>
        <Block title='הערות לדוגמה על תוכנית'>
          <ol className='flex flex-col gap-2'>
            {PLAN_NOTES.map((note) => (
              <li key={note.title}>
                <strong>{note.title}</strong> ({NOTE_KIND_LABEL[note.kind]}): {note.text}
              </li>
            ))}
          </ol>
        </Block>
        <Block title='למי זה מתאים'>
          <ul className='flex flex-col gap-2'>
            {PLAN_CHECK_MOMENTS.map((moment) => (
              <li key={moment.title}>
                <strong>{moment.title}</strong>: {moment.text}
              </li>
            ))}
          </ul>
        </Block>
        <Block title='מה לא כלול'>
          <ul className='flex flex-col gap-2'>
            {PLAN_CHECK_EXCLUDED.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Block>
        <Block title='איך זה עובד'>
          <ol className='flex flex-col gap-2'>
            {PLAN_CHECK_STEPS.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>: {step.text}
              </li>
            ))}
          </ol>
        </Block>
        <Block title={planCheckAbout.title}>
          <Paragraphs items={planCheckAbout.body} />
        </Block>
        <Block title='שאלות נפוצות'>
          {PLAN_CHECK_FAQ.map((item) => (
            <div key={item.question}>
              <h3 className='text-h3'>{item.question}</h3>
              <p className='text-body text-ink-muted'>{item.answer}</p>
            </div>
          ))}
        </Block>
      </>,
    ),
    jsonLd: [
      businessJsonLd(),
      serviceJsonLd({
        name: planCheckHero.name,
        description,
        path: PLAN_CHECK_PATH,
        faq: PLAN_CHECK_FAQ,
        price: PLAN_CHECK_PRICE,
      }),
    ],
  };
}

/** What a paid guide's or checklist's page says. */
interface Guide {
  path: StaticPagePath;
  hero: { name: string; subtitle: string };
  price: number;
  orderHref: string;
  questionsTitle: string;
  questions: { question: string; answer: string }[];
  /** Shown after the questions: more of the page's own argument. */
  extra?: ReactNode;
  chapters: { title: string; text: string }[];
  included: string[];
  steps: { title: string; text: string }[];
  refund: string;
  about: { title: string; short: string };
  faq: FaqItem[];
}

/** The landing page of a paid guide. */
function guidePage(guide: Guide): PrerenderedPage {
  const { description } = getPageMeta(guide.path);
  return {
    path: guide.path,
    html: render(
      <>
        <header className='flex flex-col gap-4'>
          <h1 className='text-h1'>{guide.hero.name}</h1>
          <p className='text-lead text-ink-muted'>{guide.hero.subtitle}</p>
          <p className='text-body'>
            {guide.price} ₪. <a href={guide.orderHref}>לשאלות בוואטסאפ</a> או{' '}
            <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          </p>
        </header>
        <Block title={guide.questionsTitle}>
          <ul className='flex flex-col gap-2'>
            {guide.questions.map((item) => (
              <li key={item.question}>
                <strong>{item.question}</strong> {item.answer}
              </li>
            ))}
          </ul>
        </Block>
        {guide.extra}
        <Block title='מה יש בפנים'>
          <ol className='flex flex-col gap-2'>
            {guide.chapters.map((chapter) => (
              <li key={chapter.title}>
                <strong>{chapter.title}.</strong> {chapter.text}
              </li>
            ))}
          </ol>
          <ul className='flex flex-col gap-2'>
            {guide.included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Block>
        <Block title='איך מזמינים'>
          <ol className='flex flex-col gap-2'>
            {guide.steps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}.</strong> {step.text}
              </li>
            ))}
          </ol>
          <p>ביטולים והחזרים: {guide.refund}</p>
        </Block>
        <Block title={guide.about.title}>
          <p className='text-body'>שירן גלעד. {guide.about.short}</p>
        </Block>
        <Block title='שאלות נפוצות'>
          {guide.faq.map((item) => (
            <div key={item.question}>
              <h3 className='text-h3'>{item.question}</h3>
              <p className='text-body text-ink-muted'>{item.answer}</p>
            </div>
          ))}
        </Block>
      </>,
    ),
    jsonLd: [
      businessJsonLd(),
      serviceJsonLd({
        name: guide.hero.name,
        description,
        path: guide.path,
        faq: guide.faq,
        price: guide.price,
      }),
    ],
  };
}

function simplePage(path: StaticPagePath, crumb: string, body: ReactNode): PrerenderedPage {
  return {
    path,
    html: render(body),
    jsonLd: [businessJsonLd(), breadcrumbJsonLd([{ name: crumb, path }])],
  };
}

/** Every page whose content lives in the code, not the database. */
export function staticPages(): PrerenderedPage[] {
  return [
    homePage(),
    ...SERVICE_PAGES.map(servicePage),
    planCheckPage(),
    guidePage({
      path: PLOT_GUIDE_PATH,
      hero: plotGuideHero,
      price: PLOT_GUIDE_PRICE,
      orderHref: PLOT_GUIDE_ORDER_HREF,
      questionsTitle: 'רגע לפני שחותמים',
      questions: PLOT_GUIDE_QUESTIONS,
      chapters: PLOT_GUIDE_CHAPTERS,
      included: PLOT_GUIDE_INCLUDED,
      steps: PLOT_GUIDE_STEPS,
      refund: PLOT_GUIDE_REFUND,
      about: plotGuideAbout,
      faq: PLOT_GUIDE_FAQ,
    }),
    guidePage({
      path: planChecklist.PLAN_CHECKLIST_PATH,
      hero: planChecklist.planChecklistHero,
      price: planChecklist.PLAN_CHECKLIST_PRICE,
      orderHref: planChecklist.PLAN_CHECKLIST_ORDER_HREF,
      questionsTitle: 'רגע לפני שמאשרים',
      questions: planChecklist.PLAN_CHECKLIST_QUESTIONS,
      extra: (
        <Block title='שקט בפגישה. רעש בבית.'>
          <ul className='flex flex-col gap-2'>
            {planChecklist.PLAN_CHECKLIST_UNSAID.map((item) => (
              <li key={item.unsaid}>
                <strong>{item.unsaid}</strong> {item.result}
              </li>
            ))}
          </ul>
          <p className='text-body'>{planChecklist.planChecklistCost.text}</p>
        </Block>
      ),
      chapters: planChecklist.PLAN_CHECKLIST_TOPICS,
      included: planChecklist.PLAN_CHECKLIST_INCLUDED,
      steps: planChecklist.PLAN_CHECKLIST_STEPS,
      refund: planChecklist.PLAN_CHECKLIST_REFUND,
      about: planChecklist.planChecklistAbout,
      faq: planChecklist.PLAN_CHECKLIST_FAQ,
    }),
    simplePage(
      '/services',
      'שירותים',
      <>
        <h1 className='text-h1'>שירותי אדריכלות ועיצוב פנים</h1>
        <p className='text-lead text-ink-muted'>{getPageMeta('/services').description}</p>
        <ServiceLinks />
        <a href='/blog/architect-fees'>כמה עולה אדריכל לבית פרטי?</a>
      </>,
    ),
    simplePage(
      '/about',
      'אודות',
      <>
        <h1 className='text-h1'>{aboutHero.title}</h1>
        <p className='text-lead text-ink-muted'>{aboutHero.intro}</p>
        <Block title={aboutVision.title}>
          <p className='text-body text-ink-muted'>{aboutVision.intro}</p>
          <ul className='flex flex-col gap-2'>
            {aboutVision.pillars.map((pillar) => (
              <li key={pillar.id}>
                <strong>{pillar.title}</strong>: {pillar.description}
              </li>
            ))}
          </ul>
        </Block>
        <Block title={aboutStory.title}>
          <Paragraphs items={aboutStory.paragraphs} />
        </Block>
        <Block title={aboutServices.title}>
          <ul className='flex flex-col gap-2'>
            {aboutServices.items.map((item) => (
              <li key={item.id}>{item.title}</li>
            ))}
          </ul>
        </Block>
      </>,
    ),
    simplePage(
      '/process',
      'התהליך',
      <>
        <h1 className='text-h1'>התהליך</h1>
        <p className='text-lead text-ink-muted'>{getPageMeta('/process').description}</p>
        <ol className='flex flex-col gap-8'>
          {processSteps.map((step) => (
            <li key={step.title} className='flex flex-col gap-2'>
              <h2 className='text-h2'>{step.title}</h2>
              <p className='text-body text-ink-muted'>{plain(step.longText)}</p>
            </li>
          ))}
        </ol>
      </>,
    ),
    simplePage(
      '/contact',
      'יצירת קשר',
      <>
        <h1 className='text-h1'>בואו נדבר על הבית שלכם</h1>
        <p className='text-lead text-ink-muted'>{getPageMeta('/contact').description}</p>
        <p className='text-body'>
          טלפון: <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
        </p>
        <p className='text-body'>
          דוא״ל: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
      </>,
    ),
    simplePage(
      '/calculator',
      'מחשבון עלות',
      <>
        <h1 className='text-h1'>מחשבון אומדן עלות לבניית בית פרטי</h1>
        <p className='text-lead text-ink-muted'>{getPageMeta('/calculator').description}</p>
      </>,
    ),
    simplePage(
      '/privacy',
      'מדיניות פרטיות',
      <>
        <h1 className='text-h1'>מדיניות פרטיות</h1>
        <p className='text-small'>עודכן ב-{PRIVACY_UPDATED}</p>
        <p className='text-lead text-ink-muted'>{PRIVACY_INTRO}</p>
        {PRIVACY_SECTIONS.map((section) => (
          <Block key={section.id} title={section.title}>
            {section.paragraphs && <Paragraphs items={section.paragraphs} />}
            {section.items && (
              <ul className='flex flex-col gap-2'>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </Block>
        ))}
      </>,
    ),
  ];
}

export interface ProjectSummary {
  id: string;
  title: string;
  description?: string | null;
  imageUrl?: string;
}

export function projectsIndexPage(projects: ProjectSummary[]): PrerenderedPage {
  return simplePage(
    '/projects',
    'פרויקטים',
    <>
      <h1 className='text-h1'>פרויקטים</h1>
      <p className='text-lead text-ink-muted'>{getPageMeta('/projects').description}</p>
      <ul className='flex flex-col gap-6'>
        {projects.map((project) => (
          <li key={project.id} className='flex flex-col gap-2'>
            <h2 className='text-h2'>
              <a href={`/projects/${project.id}`}>{project.title}</a>
            </h2>
            {project.description && (
              <p className='text-body text-ink-muted'>{project.description.split('\n')[0]}</p>
            )}
          </li>
        ))}
      </ul>
    </>,
  );
}

export function projectPage(project: ProjectSummary): PrerenderedPage {
  const path = `/projects/${project.id}`;
  return {
    path,
    html: render(
      <>
        <h1 className='text-h1'>{project.title}</h1>
        {project.imageUrl && <img src={project.imageUrl} alt={project.title} width={1200} height={630} />}
        <Paragraphs items={String(project.description ?? '').split('\n').filter(Boolean)} />
        <a href='/projects'>לכל הפרויקטים</a>
      </>,
    ),
    jsonLd: [
      businessJsonLd(),
      breadcrumbJsonLd([
        { name: 'פרויקטים', path: '/projects' },
        { name: project.title, path },
      ]),
    ],
  };
}

export interface ArticleSummary {
  slug: string;
  title: string;
  excerpt?: string | null;
  /** HTML from the admin's editor. */
  body?: string | null;
  seoDescription?: string | null;
  coverImage?: string | null;
  publishedAt?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  faq?: { question: string; answer: string }[] | null;
}

export function blogIndexPage(articles: ArticleSummary[]): PrerenderedPage {
  return simplePage(
    '/blog',
    'מגזין',
    <>
      <h1 className='text-h1'>תכנון, בנייה ועיצוב — כל מה שכדאי לדעת</h1>
      <p className='text-lead text-ink-muted'>{getPageMeta('/blog').description}</p>
      <ul className='flex flex-col gap-6'>
        {articles.map((article) => (
          <li key={article.slug} className='flex flex-col gap-2'>
            <h2 className='text-h2'>
              <a href={`/blog/${encodeURIComponent(article.slug)}`}>{article.title}</a>
            </h2>
            {article.excerpt && (
              <p className='text-body text-ink-muted'>{article.excerpt.replace(/<[^>]+>/g, ' ').trim()}</p>
            )}
          </li>
        ))}
      </ul>
    </>,
  );
}

const stripTags = (html: string | null | undefined) =>
  String(html ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * The article body is the admin editor's HTML, the same HTML the React page
 * renders; it is inserted as is. The JSON-LD mirrors pages/Article/Article.tsx
 * (Article, breadcrumb, FAQPage), so crawlers that don't run JavaScript get it
 * too; at runtime the page's own copy replaces it.
 */
export function articlePage(article: ArticleSummary): PrerenderedPage {
  const path = `/blog/${encodeURIComponent(article.slug)}`;
  const url = `${BASE_URL}${path}`;
  const faq = article.faq ?? [];
  const graph: JsonLd[] = [
    {
      '@type': 'Article',
      headline: article.title,
      description: article.seoDescription || stripTags(article.excerpt),
      ...(article.coverImage ? { image: article.coverImage } : {}),
      ...(article.publishedAt || article.createdAt
        ? { datePublished: article.publishedAt ?? article.createdAt }
        : {}),
      ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
      author: { '@type': 'Person', name: 'שירן גלעד', url: `${BASE_URL}/about` },
      publisher: { '@id': BUSINESS_ID },
      mainEntityOfPage: url,
      inLanguage: 'he-IL',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'עמוד הבית', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'מרכז הידע', item: `${BASE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: article.title, item: url },
      ],
    },
  ];
  if (faq.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }
  return {
    path,
    html: render(
      <article className='flex flex-col gap-6'>
        <a href='/blog'>חזרה למרכז הידע</a>
        <h1 className='text-h1'>{article.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: article.body ?? '' }} />
        {faq.length > 0 && (
          <section className='flex flex-col gap-4'>
            <h2 className='text-h2'>שאלות נפוצות</h2>
            {faq.map((item) => (
              <div key={item.question} className='flex flex-col gap-2'>
                <h3 className='text-h3'>{item.question}</h3>
                <p className='text-body text-ink-muted'>{item.answer}</p>
              </div>
            ))}
          </section>
        )}
      </article>,
    ),
    jsonLd: [businessJsonLd(), { '@context': 'https://schema.org', '@graph': graph }],
  };
}
