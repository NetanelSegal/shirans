import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Photo } from '@/components/ui/Photo';
import { SITE_IMAGES, type SiteImage } from '@/constants/siteImages';
import { PLAN_CHECK_QUESTIONS } from '@/data/plan-check';
import { cn } from '@/lib/cn';

type Question = (typeof PLAN_CHECK_QUESTIONS)[number];
type Cube = { item: Question; tone: 'navy' | 'white'; wide?: boolean } | { image: SiteImage };

const [good, onSite, trust, fine, forgotten] = PLAN_CHECK_QUESTIONS;

/** In reading order. Two across on a phone, four on a desktop; the wide cube takes two. */
const CUBES: Cube[] = [
  { item: good, tone: 'navy', wide: true },
  { item: onSite, tone: 'white' },
  { image: SITE_IMAGES.serviceLicensing },
  { item: trust, tone: 'white' },
  { item: fine, tone: 'navy' },
  { image: SITE_IMAGES.kitchenIsland },
  { item: forgotten, tone: 'navy' },
];

const NAVY = 'bg-primary-deep text-on-dark';
const WHITE = 'bg-surface-raised text-ink';
/** Both faces share one grid cell, so the cube is as tall as the longer of them. */
const FACE = 'relative flex flex-col p-4 [backface-visibility:hidden] [grid-area:1/1] md:p-6';

/** A question that turns over to Shiran's answer. The back takes the other colour. */
function QuestionCube({ item, tone, wide }: { item: Question; tone: 'navy' | 'white'; wide?: boolean }) {
  const [turned, setTurned] = useState(false);
  return (
    <button
      type='button'
      aria-expanded={turned}
      onClick={() => setTurned((value) => !value)}
      className='grid size-full text-start [perspective:1200px]'
    >
      <span
        className={cn(
          'grid size-full transition-transform duration-700 ease-out [transform-style:preserve-3d] motion-reduce:transition-none',
          turned && '[transform:rotateY(180deg)]',
        )}
      >
        <span className={cn(FACE, tone === 'navy' ? NAVY : WHITE)}>
          <span
            className={cn(
              'text-balance font-semibold',
              wide ? 'max-w-[85%] text-h1 leading-tight lg:text-h2 lg:leading-tight xl:text-h1 xl:leading-tight' : 'text-h3 xl:text-h2 xl:leading-tight',
            )}
          >
            {item.question}
          </span>
          <span aria-hidden className='mt-auto flex items-end justify-between pt-3'>
            <span className='border-b border-current text-small'>לתשובה</span>
            <span className={cn('text-h1 font-light leading-none', tone === 'navy' ? 'text-on-dark/60' : 'text-ink/50')}>?</span>
          </span>
        </span>
        <span
          aria-hidden={!turned}
          className={cn(FACE, 'justify-center [transform:rotateY(180deg)]', tone === 'navy' ? WHITE : NAVY)}
        >
          <span className={cn('text-balance', wide ? 'text-h3' : 'text-body xl:text-h3 xl:font-normal')}>{item.answer}</span>
        </span>
      </span>
    </button>
  );
}

/** The questions people ask themselves about their plan, as a mosaic of big square cubes to turn over. */
export function QuestionCubes() {
  const reduceMotion = useReducedMotion();

  return (
    <ul className='grid grid-cols-2 gap-2 md:gap-3 lg:grid-cols-4'>
      {CUBES.map((cube, index) => (
        <motion.li
          key={'image' in cube ? cube.image.alt : cube.item.question}
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: [0.23, 1, 0.32, 1] }}
          // No overflow-hidden: it would stop a cube growing past its square when the text needs it.
          className={cn('relative grid', 'wide' in cube && cube.wide ? 'col-span-2 aspect-[2/1]' : 'aspect-square')}
        >
          {'image' in cube ? (
            <Photo image={cube.image} sizes='(min-width: 1024px) 25vw, 50vw' className='absolute inset-0 size-full object-cover' />
          ) : (
            <QuestionCube {...cube} />
          )}
        </motion.li>
      ))}
    </ul>
  );
}
