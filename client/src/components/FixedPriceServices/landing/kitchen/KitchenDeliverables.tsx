import { useState } from 'react';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/cn';
import { AnnotatedKitchen } from './AnnotatedKitchen';
import { KITCHEN_PLAN_LEGEND, KitchenPlanDrawing } from './KitchenPlanDrawing';
import { KitchenElevationDrawing } from './KitchenElevationDrawing';
import { MaterialBoard } from './MaterialBoard';

type Included = 'both' | 'full';

const TABS: { id: string; label: string; title: string; text: string; included: Included }[] = [
  {
    id: 'plan',
    label: 'תוכנית העמדה',
    title: 'איפה כל דבר עומד, ולמה',
    text: 'כיור, כיריים, מקרר, תנורים ואי, עם המעברים והמרחקים. זה הדף שאיתו הולכים לחברת המטבחים.',
    included: 'both',
  },
  {
    id: 'elevation',
    label: 'חזית עם מידות',
    title: 'כל ארון, כל גובה, כל מודול',
    text: 'החזית של קיר המטבח עם רוחב כל ארון, גובה המשטח, החיפוי והעמודה. הספק מתמחר לפי זה, ואתם משווים הצעות על אותו מטבח.',
    included: 'full',
  },
  {
    id: 'decisions',
    label: 'כל פרט מוחלט',
    title: 'שום דבר לא נשאר לקבלן להחליט',
    text: 'תאורה, ידיות, חיפוי, תנורים וישיבה. כל החלטה מסומנת ומוסברת, כך שמה שתכננו הוא מה שייבנה.',
    included: 'full',
  },
  {
    id: 'materials',
    label: 'לוח חומרים',
    title: 'החומרים, יחד, לפני שקונים',
    text: 'המשטח, החיפוי, החזיתות והריצוף על לוח אחד, כדי לראות שהם עובדים ביחד ולא רק כל אחד לבד באולם התצוגה.',
    included: 'full',
  },
];

const INCLUDED_LABEL: Record<Included, string> = {
  both: 'בפגישת התכנון ובתכנון המלא',
  full: 'בתכנון המלא',
};

/**
 * "מה תקבלו ביד": the deliverables themselves, shown as Shiran hands them over —
 * a plan with numbered callouts, an elevation with dimensions, the finished
 * kitchen with every decision pinned, and the materials board.
 */
export function KitchenDeliverables() {
  const [active, setActive] = useState(TABS[0].id);

  return (
    <Section id='deliverables' tone='soft' aria-labelledby='deliverables-heading' className='relative scroll-mt-[var(--nav-height)] overflow-hidden'>
      <span
        aria-hidden
        className='pointer-events-none absolute -top-[0.12em] end-0 select-none whitespace-nowrap text-[clamp(6rem,18vw,16rem)] font-light leading-none text-ink/[0.04]'
      >
        תכנון
      </span>
      <SectionHeading
        id='deliverables-heading'
        eyebrow='מה תקבלו ביד'
        title='לא עצות בעל פה. תוכניות שאפשר לבנות לפיהן'
        subtitle='כך נראים התוצרים שתקבלו. לחצו כדי לראות כל אחד.'
        className='relative mb-10 md:mb-12'
      />

      <div role='tablist' aria-label='התוצרים' className='relative mb-8 flex gap-2 overflow-x-auto pb-1 md:justify-center'>
        {TABS.map((tab, i) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              type='button'
              role='tab'
              id={`deliverable-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`deliverable-panel-${tab.id}`}
              onClick={() => setActive(tab.id)}
              className={cn(
                'flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-small font-semibold',
                'transition-colors duration-200 ease-out motion-reduce:transition-none',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                selected ? 'border-ink bg-ink text-on-dark' : 'border-line text-ink hover-capable:hover:border-ink',
              )}
            >
              <span dir='ltr' className={selected ? 'text-on-dark/70' : 'text-ink-muted'}>
                0{i + 1}
              </span>
              {tab.label}
            </button>
          );
        })}
      </div>

      {TABS.map((tab) => (
        <div
          key={tab.id}
          role='tabpanel'
          id={`deliverable-panel-${tab.id}`}
          aria-labelledby={`deliverable-tab-${tab.id}`}
          hidden={tab.id !== active}
          className={cn(tab.id === active ? 'relative grid gap-8 bg-surface-raised p-5 shadow-raised md:p-10' : 'hidden')}
        >
          <header className='flex flex-col gap-3 md:flex-row md:items-end md:justify-between'>
            <div className='flex flex-col gap-2'>
              <h3 className='text-h3 text-ink'>{tab.title}</h3>
              <p className='max-w-measure text-body text-ink-muted'>{tab.text}</p>
            </div>
            <span className='self-start rounded-full border border-line px-3 py-1 text-small text-ink-muted md:self-end'>
              כלול {INCLUDED_LABEL[tab.included]}
            </span>
          </header>

          {tab.id === 'plan' && (
            <div className='grid items-center gap-8 lg:grid-cols-[1.6fr_1fr]'>
              <KitchenPlanDrawing />
              <ol className='flex flex-col gap-3'>
                {KITCHEN_PLAN_LEGEND.map((item, i) => (
                  <li key={item} className='flex items-center gap-3 text-body text-ink'>
                    <span className='inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-primary-deep text-small font-semibold text-on-dark'>
                      {i + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          )}
          {tab.id === 'elevation' && <KitchenElevationDrawing />}
          {tab.id === 'decisions' && <AnnotatedKitchen />}
          {tab.id === 'materials' && <MaterialBoard />}

          <p className='text-small text-ink-subtle'>דוגמה מתוך פרויקט. בכל מטבח התוצרים נבנים מחדש לפי הבית שלכם.</p>
        </div>
      ))}
    </Section>
  );
}
