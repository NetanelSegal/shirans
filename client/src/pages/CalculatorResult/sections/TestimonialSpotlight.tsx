import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useTestimonials } from '@/hooks/useTestimonials';
import { cn } from '@/lib/cn';

const INTERVAL_MS = 8000;

/**
 * One client's words at a time, large, on their own — read like a pull quote
 * rather than skimmed as a row of cards. Advances by itself (paused on hover
 * and focus, and never with reduced motion); arrows and dots to choose.
 */
export function TestimonialSpotlight() {
  const { data } = useTestimonials();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const count = data?.length ?? 0;

  useEffect(() => {
    if (count < 2 || paused || reduceMotion) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [index, count, paused, reduceMotion]);

  if (!data || count === 0) return null;
  const current = data[index % count];
  const go = (step: number) => setIndex((i) => (i + step + count) % count);

  return (
    <section
      aria-labelledby="result-testimonials-heading"
      aria-roledescription="carousel"
      className="-mx-gutter bg-surface-sunken px-gutter py-16 md:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <h2 id="result-testimonials-heading" className="text-small font-semibold text-accent-strong">
          מה מספרים הלקוחות
        </h2>
        <Quote className="mt-8 size-14 -scale-x-100 text-accent/40" strokeWidth={1} aria-hidden />

        <div className="relative mt-4 grid min-h-[14rem] w-full place-items-center md:min-h-[12rem]" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            >
              <blockquote className="text-lead text-balance text-ink md:text-h3 md:font-normal md:leading-relaxed">
                {current.message}
              </blockquote>
              <figcaption className="mt-8 flex items-center justify-center gap-3 font-semibold text-ink">
                <span aria-hidden className="h-px w-8 bg-accent" />
                {current.name}
                <span aria-hidden className="h-px w-8 bg-accent" />
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        {count > 1 && (
          <div className="mt-10 flex items-center gap-6">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="ההמלצה הקודמת"
              className="flex size-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover-capable:hover:bg-surface-raised"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
            <div className="flex gap-2">
              {data.map((t, i) => (
                <button
                  key={`${t.name}-${i}`}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`המלצה ${i + 1} מתוך ${count}`}
                  aria-current={i === index % count}
                  className={cn(
                    'h-1.5 rounded-full transition-[width,background-color] duration-300 ease-out',
                    i === index % count ? 'w-8 bg-primary' : 'w-1.5 bg-ink/25',
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="ההמלצה הבאה"
              className="flex size-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover-capable:hover:bg-surface-raised"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
