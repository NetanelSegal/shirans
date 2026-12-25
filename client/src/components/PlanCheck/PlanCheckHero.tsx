import { useEffect, useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { Container } from '@/components/ui/Section';
import { ShekelAmount } from '@/components/ui/ShekelAmount';
import { PLAN_CHECK_PRICE, planCheckHero } from '@/data/plan-check';
import { cn } from '@/lib/cn';
import { PlanToHouse } from './PlanToHouse';

const QUESTION_MS = 3400;

/**
 * The first screen: a question people ask themselves, big, over the sample
 * plan as it rises into a house, with the price and the order button beside
 * it. The questions share one grid cell, so nothing moves as they change;
 * screen readers get the first one only.
 */
export function PlanCheckHero({ children }: { children: ReactNode }) {
  const { questions } = planCheckHero;
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => setCurrent((index) => (index + 1) % questions.length), QUESTION_MS);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, questions.length]);

  return (
    <section
      aria-labelledby='plan-check-title'
      className='relative isolate overflow-hidden rounded-b-tile bg-primary-deep text-on-dark'
    >
      <Container className='grid items-center gap-x-10 pb-8 pt-[calc(var(--nav-height)+1.25rem)] lg:min-h-svh lg:grid-cols-[1fr_1.15fr] lg:pb-10'>
        <div className='lg:self-end'>
          <h1 id='plan-check-title'>
            <span className='mb-5 inline-block rounded-full border border-on-dark/40 px-4 py-1.5 text-small font-semibold'>
              {planCheckHero.name}
            </span>
            <span className='sr-only'>{questions[0]}</span>
            <span aria-hidden className='grid text-mega'>
              {questions.map((question, index) => (
                <span
                  key={question}
                  className={cn(
                    'text-balance transition duration-500 ease-out [grid-area:1/1] motion-reduce:transition-none',
                    index === current ? 'opacity-100 delay-200' : 'translate-y-6 opacity-0',
                  )}
                >
                  {question}
                </span>
              ))}
            </span>
          </h1>
        </div>

        <PlanToHouse className='-mx-4 -mt-2 sm:mx-0 lg:row-span-2 lg:-me-10' />

        <div className='mt-5 flex flex-col gap-5 lg:mt-8 lg:self-start'>
          <p className='max-w-measure text-lead text-on-dark/85'>{planCheckHero.subtitle}</p>
          <div className='flex flex-wrap items-center gap-x-6 gap-y-4'>
            <ShekelAmount value={PLAN_CHECK_PRICE} className='text-h1 font-bold' />
            {children}
          </div>
          <p className='text-small text-on-dark/85'>{planCheckHero.credit}</p>
        </div>
      </Container>

      {!reduceMotion && (
        <button
          type='button'
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? 'להמשיך להחליף שאלות' : 'לעצור את החלפת השאלות'}
          className='absolute bottom-2 end-2 flex size-11 items-center justify-center text-on-dark/70 hover:text-on-dark'
        >
          {paused ? <Play aria-hidden strokeWidth={1.5} className='size-4' /> : <Pause aria-hidden strokeWidth={1.5} className='size-4' />}
        </button>
      )}
    </section>
  );
}
