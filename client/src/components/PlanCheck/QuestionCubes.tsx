import { motion, useReducedMotion } from 'motion/react';
import { Photo } from '@/components/ui/Photo';
import { SITE_IMAGES, type SiteImage } from '@/constants/siteImages';
import { PLAN_CHECK_QUESTIONS } from '@/data/plan-check';
import { cn } from '@/lib/cn';

type Cube =
  | { kind: 'question'; question: string; tone: 'navy' | 'white'; wide?: boolean }
  | { kind: 'photo'; image: SiteImage };

const [good, onSite, trust, fine, forgotten] = PLAN_CHECK_QUESTIONS;

/** In reading order. Two across on a phone, four on a desktop; the wide cube takes two. */
const CUBES: Cube[] = [
  { kind: 'question', question: good, tone: 'navy', wide: true },
  { kind: 'question', question: onSite, tone: 'white' },
  { kind: 'photo', image: SITE_IMAGES.serviceLicensing },
  { kind: 'question', question: trust, tone: 'white' },
  { kind: 'question', question: fine, tone: 'navy' },
  { kind: 'photo', image: SITE_IMAGES.kitchenIsland },
  { kind: 'question', question: forgotten, tone: 'navy' },
];

/** The questions people ask themselves about their plan, as a mosaic of big square cubes. */
export function QuestionCubes() {
  const reduceMotion = useReducedMotion();

  return (
    <ul className='grid grid-cols-2 gap-2 md:gap-3 lg:grid-cols-4'>
      {CUBES.map((cube, index) => (
        <motion.li
          key={cube.kind === 'question' ? cube.question : cube.image.alt}
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: [0.23, 1, 0.32, 1] }}
          className={cn(
            // No overflow-hidden: it would stop a cube growing past its square when the text needs it.
            'relative',
            cube.kind === 'question' && cube.wide ? 'col-span-2 aspect-[2/1]' : 'aspect-square',
            cube.kind === 'question' && (cube.tone === 'navy' ? 'bg-primary-deep text-on-dark' : 'bg-surface-raised text-ink'),
          )}
        >
          {cube.kind === 'photo' ? (
            <Photo image={cube.image} sizes='(min-width: 1024px) 25vw, 50vw' className='absolute inset-0 size-full object-cover' />
          ) : (
            <>
              <span
                aria-hidden
                className={cn(
                  'absolute bottom-3 end-5 origin-bottom scale-150 text-display font-light leading-none',
                  // Beside the larger desktop text a square has room for a smaller mark only.
                  cube.wide ? 'md:bottom-5 md:end-8' : 'xl:end-6 xl:scale-100 xl:text-h1 xl:leading-none',
                  cube.tone === 'navy' ? 'text-on-dark/50' : 'text-ink/40',
                )}
              >
                ?
              </span>
              <p
                className={cn(
                  'relative text-balance p-4 font-semibold md:p-6',
                  cube.wide ? 'max-w-[85%] text-h1 leading-tight lg:text-h2 lg:leading-tight xl:text-h1 xl:leading-tight' : 'text-h3 xl:text-h2 xl:leading-tight',
                )}
              >
                {cube.question}
              </p>
            </>
          )}
        </motion.li>
      ))}
    </ul>
  );
}
