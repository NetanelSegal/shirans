import { useEffect, useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { PageHero } from '@/components/ui/PageHero';
import { SITE_IMAGES } from '@/constants/siteImages';
import { planCheckHero } from '@/data/plan-check';
import { cn } from '@/lib/cn';

const QUESTION_MS = 3000;

/**
 * The page opens with the questions people ask themselves about their plan,
 * one at a time. They are stacked in one grid cell, so the hero keeps its
 * height as they change. Screen readers get the first question only.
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
    <PageHero
      titleId='plan-check-title'
      image={SITE_IMAGES.serviceConsulting}
      size='tall'
      deepWash
      title={
        <>
          <span className='mb-4 block text-lead font-semibold'>{planCheckHero.name}</span>
          <span className='sr-only'>{questions[0]}</span>
          <span aria-hidden className='grid items-end'>
            {questions.map((question, index) => (
              <span
                key={question}
                className={cn(
                  'text-balance transition duration-500 ease-out [grid-area:1/1] motion-reduce:transition-none',
                  index === current ? 'opacity-100 delay-200' : 'translate-y-4 opacity-0',
                )}
              >
                {question}
              </span>
            ))}
          </span>
        </>
      }
      subtitle={planCheckHero.subtitle}
    >
      {children}
      {!reduceMotion && (
        <button
          type='button'
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? 'להמשיך להחליף שאלות' : 'לעצור את החלפת השאלות'}
          className='absolute bottom-3 end-3 flex size-11 items-center justify-center text-on-dark/85 hover:text-on-dark'
        >
          {paused ? <Play aria-hidden strokeWidth={1.5} className='size-5' /> : <Pause aria-hidden strokeWidth={1.5} className='size-5' />}
        </button>
      )}
    </PageHero>
  );
}
