import { useState } from 'react';
import { Plus } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Photo } from '@/components/ui/Photo';
import { SITE_IMAGES, type SiteImage } from '@/constants/siteImages';
import { PLAN_CHECK_QUESTIONS } from '@/data/plan-check';
import { cn } from '@/lib/cn';

type Question = (typeof PLAN_CHECK_QUESTIONS)[number];

interface Tile {
  item: Question;
  /** A photo fills the tile, under a navy wash; without one the tile is a flat colour. */
  image?: SiteImage;
  tone?: string;
  big?: boolean;
}

const [good, onSite, trust, fine, forgotten] = PLAN_CHECK_QUESTIONS;

const TILES: Tile[] = [
  { item: good, image: SITE_IMAGES.openPlanLiving, big: true },
  { item: onSite, tone: 'bg-primary text-on-dark' },
  { item: trust, tone: 'bg-surface-raised text-ink' },
  { item: fine, tone: 'bg-surface-sunken text-ink' },
  { item: forgotten, image: SITE_IMAGES.kitchenIsland },
];

/** One question. Pressing it swaps the question for Shiran's answer, in place. */
function QuestionTile({ item, image, tone, big }: Tile) {
  const [open, setOpen] = useState(false);
  return (
    <button
      type='button'
      aria-expanded={open}
      onClick={() => setOpen((value) => !value)}
      className={cn(
        'group relative isolate flex size-full flex-col justify-between gap-6 overflow-hidden rounded-tile p-5 text-start md:p-7',
        image ? 'text-on-dark' : tone,
      )}
    >
      {image && (
        <>
          <Photo
            image={image}
            alt=''
            sizes={big ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
            className='absolute inset-0 -z-20 size-full transition-transform duration-1000 ease-out motion-reduce:transition-none hover-capable:group-hover:scale-105'
          />
          <span
            aria-hidden
            className={cn(
              'absolute inset-0 -z-10 bg-gradient-to-t from-primary-deep/90 via-primary-deep/55 to-primary-deep/20 transition-colors duration-500 ease-out',
              open && 'bg-primary-deep/60',
            )}
          />
        </>
      )}
      <span
        aria-hidden
        className='flex size-10 shrink-0 items-center justify-center self-end rounded-full border border-current'
      >
        <Plus strokeWidth={1.75} className={cn('size-5 transition-transform duration-500 ease-out', open && 'rotate-45')} />
      </span>
      <span className='grid items-end'>
        <span
          className={cn(
            'text-balance transition duration-500 ease-out [grid-area:1/1] motion-reduce:transition-none',
            big ? 'text-mega' : 'text-h3 font-bold leading-tight sm:text-h2 sm:font-extrabold sm:leading-none lg:text-h3 lg:font-extrabold lg:leading-tight 2xl:text-h2 2xl:leading-none',
            open && '-translate-y-3 opacity-0',
          )}
        >
          {item.question}
        </span>
        <span
          aria-hidden={!open}
          className={cn(
            'text-balance transition duration-500 ease-out [grid-area:1/1] motion-reduce:transition-none',
            big ? 'max-w-measure text-h2' : 'text-small sm:text-lead',
            !open && 'translate-y-3 opacity-0',
          )}
        >
          {item.answer}
        </span>
      </span>
    </button>
  );
}

/** The questions people ask themselves about their plan, as big tiles that open to an answer. */
export function QuestionCubes() {
  const reduceMotion = useReducedMotion();
  return (
    <ul className='grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4 lg:grid-rows-2'>
      {TILES.map((tile, index) => (
        <motion.li
          key={tile.item.question}
          initial={reduceMotion ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: index * 0.06, ease: [0.23, 1, 0.32, 1] }}
          className={tile.big ? 'col-span-2 min-h-96 lg:row-span-2' : 'aspect-[1/1.15] lg:aspect-auto lg:min-h-80'}
        >
          <QuestionTile {...tile} />
        </motion.li>
      ))}
    </ul>
  );
}
