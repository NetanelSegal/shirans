import { useId, useState } from 'react';
import { cn } from '@/lib/cn';

/** The sample kitchen, rendered once per aisle width (scripts/plan-check-model.py). */
const RENDERS = Object.entries(
  import.meta.glob<string>('@/assets/plan-check/aisle-*.webp', { eager: true, query: '?url', import: 'default' }),
)
  .map(([path, url]) => ({ aisle: Number(path.match(/aisle-(\d+)/)?.[1]), url }))
  .sort((a, b) => a.aisle - b.aisle);

/** 90 cm is the usual minimum beside an island and about 110 is comfortable; the open dishwasher takes 60 of it. */
function getVerdict(aisle: number): string {
  if (aisle < 90) return 'המדיח פתוח? אף אחד לא עובר.';
  if (aisle < 110) return 'עוברים, אבל רק בצד.';
  return 'המדיח פתוח, ועדיין עוברים.';
}

/** A kitchen whose island the visitor moves, to see what a few centimetres on a plan do in the room. */
export function AisleSlider() {
  const id = useId();
  const [index, setIndex] = useState(0);
  const { aisle } = RENDERS[index];
  const verdict = getVerdict(aisle);

  return (
    <div className='relative overflow-hidden rounded-tile bg-surface-sunken'>
      <div className='relative aspect-[1/0.95] sm:aspect-[1.6/1]'>
        {RENDERS.map(({ aisle: width, url }, position) => (
          <img
            key={width}
            src={url}
            alt={position === index ? `מטבח עם מעבר של ${width} ס"מ בין הארונות לאי, והמדיח פתוח` : ''}
            loading='lazy'
            className={cn(
              'absolute inset-0 size-full object-cover transition-opacity duration-300 ease-out',
              position === index ? 'opacity-100' : 'opacity-0',
            )}
          />
        ))}
      </div>
      <div className='relative mx-3 -mt-16 mb-3 rounded-tile bg-primary-deep p-6 text-on-dark md:absolute md:bottom-6 md:start-6 md:m-0 md:w-[26rem] md:p-8'>
        <div className='flex items-end justify-between gap-4'>
          <p aria-live='polite' className='min-h-[2.3em] text-balance text-h3 font-bold leading-tight'>
            {verdict}
          </p>
          <p className='shrink-0 text-h1 font-extrabold leading-none'>
            {aisle} <span className='text-small font-semibold'>ס"מ</span>
          </p>
        </div>
        <label htmlFor={id} className='sr-only'>
          רוחב המעבר בין הארונות לאי
        </label>
        <input
          id={id}
          type='range'
          min={0}
          max={RENDERS.length - 1}
          value={index}
          onChange={(event) => setIndex(Number(event.target.value))}
          aria-valuetext={`${aisle} סנטימטר. ${verdict}`}
          className='mt-3 h-11 w-full cursor-ew-resize accent-surface'
        />
        <p className='text-small text-on-dark/85'>בתוכנית של 1:100, ההבדל בין 70 ל־110 הוא ארבעה מילימטרים.</p>
      </div>
    </div>
  );
}
