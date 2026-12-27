import { useState } from 'react';
import { Plus } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Carousel } from '@/components/ui/Carousel';
import { Photo } from '@/components/ui/Photo';
import type { SiteImage } from '@/constants/siteImages';
import { cn } from '@/lib/cn';

export interface QuestionTile {
  item: { question: string; answer: string };
  /** A photo fills the tile, under a navy wash; without one the tile is a flat colour. */
  image?: SiteImage;
  tone?: string;
  big?: boolean;
}

/** One question. Pressing it swaps the question for Shiran's answer, in place. */
function Cube({ item, image, tone, big, compact }: QuestionTile & { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      type='button'
      aria-expanded={open}
      onClick={() => setOpen((value) => !value)}
      className={cn(
        'group relative isolate flex size-full flex-col justify-between gap-6 overflow-hidden rounded-tile p-5 text-start',
        !compact && 'md:p-7',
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
              open && (compact ? 'bg-primary-deep/80' : 'bg-primary-deep/60'),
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
            compact && 'text-h3 font-extrabold leading-tight',
            !compact &&
              (big
                ? 'text-mega'
                : 'text-h3 font-bold leading-tight sm:text-h2 sm:font-extrabold sm:leading-none lg:text-h3 lg:font-extrabold lg:leading-tight 2xl:text-h2 2xl:leading-none'),
            open && '-translate-y-3 opacity-0',
          )}
        >
          {item.question}
        </span>
        <span
          aria-hidden={!open}
          className={cn(
            'text-balance transition duration-500 ease-out [grid-area:1/1] motion-reduce:transition-none',
            compact && 'text-body leading-snug',
            !compact && (big ? 'max-w-measure text-h2' : 'text-small sm:text-lead'),
            !open && 'translate-y-3 opacity-0',
          )}
        >
          {item.answer}
        </span>
      </span>
    </button>
  );
}

/** The questions people ask themselves, as big tiles that open to an answer. Five tiles fill the grid, one of them big. */
export function QuestionCubes({ tiles }: { tiles: QuestionTile[] }) {
  const reduceMotion = useReducedMotion();
  return (
    <ul className='grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4 lg:grid-rows-2'>
      {tiles.map((tile, index) => (
        <motion.li
          key={tile.item.question}
          initial={reduceMotion ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: index * 0.06, ease: [0.23, 1, 0.32, 1] }}
          className={tile.big ? 'col-span-2 min-h-96 lg:row-span-2' : 'min-h-52 sm:min-h-80'}
        >
          <Cube {...tile} />
        </motion.li>
      ))}
    </ul>
  );
}

/** The same cubes in one short row: swiped on a phone, all five side by side on a desktop. */
export function QuestionRow({ tiles, label }: { tiles: QuestionTile[]; label: string }) {
  return (
    <Carousel
      label={label}
      items={tiles}
      getKey={(tile) => tile.item.question}
      itemClassName='h-56 basis-[62%] sm:basis-[38%] lg:h-64 lg:basis-[calc((100%-6rem)/5)]'
      renderItem={(tile) => <Cube {...tile} compact />}
    />
  );
}
