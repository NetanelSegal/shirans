import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/lib/cn';

const QUESTION_MS = 3400;

/**
 * A campaign hero's H1: the product's name, then questions people ask
 * themselves, one at a time. The questions share one grid cell, so nothing
 * moves as they change; screen readers get the first one only. The pause
 * button sits in the corner of the nearest positioned ancestor, the hero.
 */
export function RotatingHeadline({ id, name, questions }: { id: string; name: string; questions: string[] }) {
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => setCurrent((index) => (index + 1) % questions.length), QUESTION_MS);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, questions.length]);

  return (
    <>
      <h1 id={id}>
        <span className='mb-5 inline-block rounded-full border border-on-dark/40 px-4 py-1.5 text-small font-semibold'>
          {name}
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
      {!reduceMotion && (
        <button
          type='button'
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? 'להמשיך להחליף שאלות' : 'לעצור את החלפת השאלות'}
          className='absolute bottom-2 end-2 z-10 flex size-11 items-center justify-center text-on-dark/70 hover:text-on-dark'
        >
          {paused ? <Play aria-hidden strokeWidth={1.5} className='size-4' /> : <Pause aria-hidden strokeWidth={1.5} className='size-4' />}
        </button>
      )}
    </>
  );
}
