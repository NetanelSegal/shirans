import { useState } from 'react';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Photo } from '@/components/ui/Photo';
import { PLAN_CHECK_ORDER_HREF, PLAN_NOTES } from '@/data/plan-check';
import { SITE_IMAGES } from '@/constants/siteImages';
import { cn } from '@/lib/cn';

/** The first five notes are the problems; the sixth is what works, and stays on the plan. */
const PROBLEMS = PLAN_NOTES.filter((note) => note.kind !== 'works');
/** Where each problem sits on the render, in percent (printed by scripts/plan-check-model.py). */
const SPOTS = [
  { x: 45.6, y: 29.1 },
  { x: 59.1, y: 51.9 },
  { x: 86.7, y: 48.5 },
  { x: 51.4, y: 68.3 },
  { x: 69.3, y: 71.8 },
];
const ZOOM = 2.1;

/** Keeps the zoomed picture covering its frame, so no edge shows. */
function shift(percent: number): number {
  const limit = (ZOOM - 1) * 50;
  return Math.max(-limit, Math.min(limit, (50 - percent) * ZOOM));
}

/**
 * The sample house from above, with its five problems to find: a dot zooms
 * into the room and the note opens over it, like one on the client's plan.
 */
export function HouseTour() {
  const [active, setActive] = useState<number | null>(null);
  const [seen, setSeen] = useState<number[]>([]);
  const note = active === null ? null : PROBLEMS[active];
  const spot = active === null ? null : SPOTS[active];

  const open = (index: number) => {
    setActive(index);
    setSeen((current) => (current.includes(index) ? current : [...current, index]));
  };
  const step = (by: number) => open(((active ?? 0) + by + PROBLEMS.length) % PROBLEMS.length);

  return (
    <div className='relative overflow-hidden rounded-tile bg-surface-sunken lg:grid lg:grid-cols-[1.7fr_1fr]'>
      <div className='relative aspect-[1/0.95] overflow-hidden lg:aspect-auto lg:min-h-[40rem]'>
        <div
          className='absolute inset-x-0 top-1/2 aspect-[1/0.86] -translate-y-1/2'
        >
          <div
            className='relative size-full transition-transform duration-1000 ease-in-out motion-reduce:transition-none'
            style={spot ? { transform: `translate(${shift(spot.x)}%, ${shift(spot.y)}%) scale(${ZOOM})` } : undefined}
          >
            <Photo image={SITE_IMAGES.planCheckHouse} sizes='(min-width: 1024px) 120vw, 200vw' className='absolute inset-0 size-full' />
            {SPOTS.map(({ x, y }, index) => (
              <button
                key={PROBLEMS[index].title}
                type='button'
                onClick={() => (active === index ? setActive(null) : open(index))}
                aria-label={`בעיה ${index + 1}: ${PROBLEMS[index].title}`}
                aria-pressed={active === index}
                className='absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center'
                style={{ left: `${x}%`, top: `${y}%`, scale: spot ? String(1 / ZOOM) : undefined }}
              >
                {!seen.includes(index) && (
                  <span aria-hidden className='absolute size-8 animate-ping rounded-full bg-primary/50 motion-reduce:hidden' />
                )}
                <span
                  className={cn(
                    'relative flex size-8 items-center justify-center rounded-full border-2 border-surface-raised text-small font-bold shadow-raised transition-colors duration-300 ease-out',
                    seen.includes(index) ? 'bg-surface-raised text-ink' : 'bg-primary text-on-dark',
                  )}
                >
                  {seen.includes(index) ? index + 1 : <Plus aria-hidden strokeWidth={2.5} className='size-4' />}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className='flex flex-col justify-between gap-6 p-6 md:p-8 lg:p-10'>
        <div aria-live='polite' className='min-h-36'>
          {note ? (
            <>
              <h3 className='text-balance text-h2 font-bold text-ink'>{note.title}</h3>
              <p className='mt-3 max-w-measure text-body text-ink-muted'>{note.text}</p>
            </>
          ) : (
            <>
              <h3 className='text-balance text-h2 font-bold text-ink'>נראה טוב, נכון?</h3>
              <p className='mt-3 max-w-measure text-body text-ink-muted'>לחצו על הנקודות וגלו מה מסתתר בחדרים.</p>
            </>
          )}
        </div>
        <div className='flex items-center justify-between gap-4'>
          <p className='text-small font-semibold text-ink'>
            גיליתם {seen.length} מתוך {PROBLEMS.length}
          </p>
          <div className='flex gap-2'>
            {[
              { by: -1, label: 'לבעיה הקודמת', Icon: ArrowRight },
              { by: 1, label: 'לבעיה הבאה', Icon: ArrowLeft },
            ].map(({ by, label, Icon }) => (
              <button
                key={label}
                type='button'
                aria-label={label}
                onClick={() => (active === null ? open(0) : step(by))}
                className='flex size-12 items-center justify-center rounded-full bg-primary text-on-dark transition-colors duration-200 ease-out hover-capable:hover:bg-primary-deep'
              >
                <Icon aria-hidden strokeWidth={1.75} className='size-5' />
              </button>
            ))}
          </div>
        </div>
        {seen.length === PROBLEMS.length && (
          <div className='border-t border-ink/20 pt-6'>
            <p className='mb-4 text-balance text-h3 text-ink'>ומה מסתתר בתוכנית שלכם?</p>
            <ButtonLink to={PLAN_CHECK_ORDER_HREF} variant='primary'>
              לבדוק את התוכנית שלי
            </ButtonLink>
          </div>
        )}
      </div>
    </div>
  );
}
