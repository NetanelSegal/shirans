import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/lib/cn';

/** The sample plan rising into a furnished house, rendered in Blender (scripts/plan-check-model.py). In order. */
const FRAMES = Object.entries(
  import.meta.glob<string>('@/assets/plan-check/rise-*.webp', { eager: true, query: '?url', import: 'default' }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, url]) => url);
const LAST = FRAMES.length - 1;
const PLAY_MS = 2600;

/**
 * "On paper it's a line, at home it's a wall", to play with: the plan builds
 * itself once, and then a slider takes it back and forth.
 */
export function PlanToHouse({ className }: { className?: string }) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const canvas = useRef<HTMLCanvasElement>(null);
  const images = useRef<HTMLImageElement[]>([]);
  const touched = useRef(false);
  const [ready, setReady] = useState(false);
  const [frame, setFrame] = useState(LAST);

  useEffect(() => {
    let live = true;
    images.current = FRAMES.map((url) => {
      const image = new Image();
      image.src = url;
      return image;
    });
    Promise.all(images.current.map((image) => image.decode()))
      .then(() => live && setReady(true))
      .catch(() => undefined); // The finished house stays, as a plain picture.
    return () => {
      live = false;
    };
  }, []);

  const draw = useCallback((index: number) => {
    const context = canvas.current?.getContext('2d');
    const image = images.current[index];
    if (!canvas.current || !context || !image) return;
    canvas.current.width = image.naturalWidth;
    canvas.current.height = image.naturalHeight;
    context.drawImage(image, 0, 0);
  }, []);

  useEffect(() => {
    if (ready) draw(frame);
  }, [ready, frame, draw]);

  useEffect(() => {
    if (!ready || reduceMotion) return;
    let request = 0;
    let start = 0;
    const step = (now: number) => {
      if (touched.current) return;
      start ||= now;
      const progress = Math.min(1, Math.max(0, (now - start - 500) / PLAY_MS));
      setFrame(Math.round(progress * LAST));
      if (progress < 1) request = requestAnimationFrame(step);
    };
    request = requestAnimationFrame(step);
    return () => cancelAnimationFrame(request);
  }, [ready, reduceMotion]);

  return (
    <div className={className}>
      <div className='relative aspect-[1/0.86]'>
        <img
          src={FRAMES[LAST]}
          alt='דגם של קומת קרקע לדוגמה, עם ריהוט, שנבנה מתוך תוכנית'
          className={cn('absolute inset-0 size-full', ready && 'invisible')}
        />
        <canvas ref={canvas} aria-hidden className='absolute inset-0 size-full' />
      </div>
      <label htmlFor={id} className='relative mx-auto -mt-4 flex max-w-md px-5 sm:px-0 items-center gap-4 text-small font-semibold text-on-dark'>
        <span>תוכנית</span>
        <input
          id={id}
          type='range'
          min={0}
          max={LAST}
          value={frame}
          aria-label='מהתוכנית אל הבית'
          onChange={(event) => {
            touched.current = true;
            setFrame(Number(event.target.value));
          }}
          className='h-11 w-full cursor-ew-resize accent-surface'
        />
        <span>בית</span>
      </label>
    </div>
  );
}
