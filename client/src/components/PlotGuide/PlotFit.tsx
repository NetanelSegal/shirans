import { useId, useState } from 'react';
import { SAMPLE_PLOT } from '@/data/plot-guide';

const { area, side, front, minWidth, maxWidth, startWidth } = SAMPLE_PLOT;
const HOUSE_HEIGHT = 6.4;
/** Roughly one room's worth of wall, in metres: each gets a window. */
const BAY = 3.2;

type Point = [x: number, y: number, z?: number];

/** Metres on the plot (x along the street, y away from it, z up) to an isometric drawing. */
const project = ([x, y, z = 0]: Point) => `${((x - y) * 0.866).toFixed(2)},${((x + y) * 0.5 - z).toFixed(2)}`;
const polygon = (...points: Point[]) => points.map(project).join(' ');

/** A rectangle on the ground, or at height z, centred on the origin. */
const rect = (width: number, depth: number, z = 0): Point[] => [
  [-width / 2, -depth / 2, z],
  [width / 2, -depth / 2, z],
  [width / 2, depth / 2, z],
  [-width / 2, depth / 2, z],
];

/** Two floors of windows along a wall, as [start, end, bottom, top] in metres along it. */
function windows(length: number): [number, number, number, number][] {
  const count = Math.max(1, Math.floor(length / BAY));
  const bay = length / count;
  return Array.from({ length: count }, (_, index) => index).flatMap((index) => {
    const start = -length / 2 + bay * index + bay * 0.2;
    const end = start + bay * 0.6;
    return [
      [start, end, 0.4, 2.7],
      [start, end, 3.9, 5.6],
    ] as [number, number, number, number][];
  });
}

function getVerdict(houseWidth: number): string {
  if (houseWidth < 7.5) return 'בית צר וארוך. מעט חדרים יפנו לגינה.';
  if (houseWidth < 10.5) return 'נכנס, אבל צריך לתכנן חכם.';
  return 'יש מקום לסלון רחב שפונה לגינה.';
}

/** A 500 m² plot the visitor stretches: the same area, and a very different house between the building lines. */
export function PlotFit() {
  const id = useId();
  const [width, setWidth] = useState(startWidth);
  const depth = area / width;
  const house = { width: width - side * 2, depth: depth - front * 2 };
  const verdict = getVerdict(house.width);
  const [w, d] = [house.width / 2, house.depth / 2];

  return (
    <div className='grid overflow-hidden rounded-tile bg-surface-sunken lg:grid-cols-[1.5fr_1fr]'>
      <svg
        viewBox='-26 -20 52 37'
        role='img'
        aria-label={`מגרש ברוחב ${width} מטר, ובתוכו בית ברוחב ${house.width} מטר לכל היותר`}
        className='h-auto w-full self-center p-2 md:p-6'
      >
        <polygon points={polygon(...rect(width, depth))} className='fill-surface-raised stroke-primary' strokeWidth={0.25} />
        <polygon points={polygon([w, -d], [w, d], [w, d, HOUSE_HEIGHT], [w, -d, HOUSE_HEIGHT])} className='fill-primary-deep' />
        <polygon points={polygon([-w, d], [w, d], [w, d, HOUSE_HEIGHT], [-w, d, HOUSE_HEIGHT])} className='fill-primary' />
        {windows(house.depth).map(([start, end, low, high]) => (
          <polygon
            key={`side-${start}-${low}`}
            points={polygon([w, start, low], [w, end, low], [w, end, high], [w, start, high])}
            className='fill-primary'
          />
        ))}
        {windows(house.width).map(([start, end, low, high]) => (
          <polygon
            key={`garden-${start}-${low}`}
            points={polygon([start, d, low], [end, d, low], [end, d, high], [start, d, high])}
            className='fill-surface'
          />
        ))}
        <polygon
          points={polygon(...rect(house.width, house.depth, HOUSE_HEIGHT))}
          className='fill-surface stroke-primary'
          strokeWidth={0.2}
        />
      </svg>
      <div className='flex flex-col justify-center gap-5 bg-primary-deep p-6 text-on-dark md:p-8'>
        <p>
          <span className='block text-small'>רוחב הבית שנשאר</span>
          <span className='text-mega'>
            {house.width} <span className='text-h3 font-semibold tracking-normal'>מטר</span>
          </span>
        </p>
        <p aria-live='polite' className='min-h-[2.4em] text-balance text-h3 font-bold leading-tight'>
          {verdict}
        </p>
        <div>
          <label htmlFor={id} className='flex justify-between text-body font-semibold'>
            <span>רוחב המגרש</span>
            <span>{width} מטר</span>
          </label>
          <input
            id={id}
            type='range'
            min={minWidth}
            max={maxWidth}
            value={width}
            onChange={(event) => setWidth(Number(event.target.value))}
            aria-valuetext={`${width} מטר. ${verdict}`}
            className='mt-1 h-11 w-full cursor-ew-resize accent-surface'
          />
        </div>
        <p className='text-small text-on-dark/85'>
          לדוגמה בלבד: {area} מ״ר, קו בניין של {side} מטר בצדדים ו־{front} מטר מלפנים ומאחור. המידות שלכם כתובות בתב״ע.
        </p>
      </div>
    </div>
  );
}
