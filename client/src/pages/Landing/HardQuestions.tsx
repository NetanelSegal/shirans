import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/cn';
import { LANDING_HARD_QUESTIONS } from '@/data/landing-private-house';

/**
 * "The questions that really worry you": the hard ones a family asks itself
 * before calling, answered straight (Shiran's request, 29.11.2026).
 *
 * Desktop: the questions as a list on one side, the chosen answer large on the
 * other, swapping with a short fade. Phones: each answer opens under its own
 * question. Every answer is in the DOM either way, so nothing is hidden from
 * screen readers or search engines that render the page.
 */
export function HardQuestions() {
  const { title, subtitle, items } = LANDING_HARD_QUESTIONS;
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className='flex flex-col gap-10'>
      <SectionHeading id='hard-questions-heading' title={title} subtitle={subtitle} />

      <div className='grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12'>
        <ol className='flex flex-col gap-2' role='tablist' aria-orientation='vertical' aria-label={title}>
          {items.map((item, i) => {
            const selected = i === active;
            return (
              <li key={item.question}>
                <button
                  type='button'
                  role='tab'
                  id={`hq-tab-${i}`}
                  aria-selected={selected}
                  aria-controls={`hq-panel-${i}`}
                  onClick={() => setActive(i)}
                  className={cn(
                    'flex w-full items-center gap-4 rounded-card px-5 py-4 text-start transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    selected
                      ? 'bg-primary-deep text-on-dark shadow-raised'
                      : 'bg-surface-raised text-ink shadow-card hover-capable:hover:bg-surface-sunken',
                  )}
                >
                  <span
                    dir='ltr'
                    aria-hidden
                    className={cn('text-h3 leading-none', selected ? 'text-on-dark/60' : 'text-ink-subtle')}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className='flex-1 text-h3'>{item.question}</span>
                  <ChevronLeft
                    aria-hidden
                    className={cn('size-5 shrink-0 transition-transform duration-200', selected ? 'opacity-100' : 'opacity-40', selected && 'max-lg:-rotate-90')}
                  />
                </button>

                {/* Phones: the answer opens right under its question. */}
                {selected && (
                  <div className='px-5 pt-4 pb-2 lg:hidden'>
                    {item.answer.map((paragraph) => (
                      <p key={paragraph} className='mt-3 text-body text-ink first:mt-0'>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {/* Desktop: the chosen answer, large, beside the list. */}
        <div className='relative hidden lg:block'>
          <div className='sticky top-8 rounded-card bg-surface-raised p-10 shadow-raised'>
            <AnimatePresence mode='wait'>
              <motion.div
                key={active}
                id={`hq-panel-${active}`}
                role='tabpanel'
                aria-labelledby={`hq-tab-${active}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className='flex flex-col gap-5'
              >
                <p className='text-h2 text-balance text-ink'>{current.question}</p>
                <span aria-hidden className='h-px w-16 bg-primary' />
                {current.answer.map((paragraph, i) => (
                  <p key={paragraph} className={cn('text-ink', i === 0 ? 'text-lead font-semibold' : 'text-lead text-ink-muted')}>
                    {paragraph}
                  </p>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
