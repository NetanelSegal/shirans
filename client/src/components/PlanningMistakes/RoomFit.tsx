import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { buttonStyles } from '@/components/ui/Button';
import { SAMPLE_ROOM } from '@/data/planning-mistakes';
import { cn } from '@/lib/cn';

const { width, depth, bed, wardrobe } = SAMPLE_ROOM;
const WALL = 14;
const BED_X = (width - bed.width) / 2;
const NIGHTSTAND = 45;
const DOOR = 80;
const DOOR_Y = 225;
const WARDROBE_Y = depth - wardrobe.depth;
const LEAF = wardrobe.width / wardrobe.doors;

const PIECES = [
  { key: 'bed', label: 'מיטה זוגית' },
  { key: 'wardrobe', label: 'ארון' },
  { key: 'doors', label: 'דלתות ארון פתוחות' },
] as const;

type PieceKey = (typeof PIECES)[number]['key'];

function getVerdict(free: number): string {
  if (free === depth) return 'חדר ריק תמיד נראה גדול.';
  if (free >= 90) return 'עוברים בנוח.';
  if (free > 0) return 'עוברים רק בצד.';
  return 'פתחתם את הארון? אף אחד לא עובר.';
}

/** An empty bedroom the visitor furnishes, one piece at a time, to see what is left to walk in. */
export function RoomFit() {
  const [placed, setPlaced] = useState<Record<PieceKey, boolean>>({ bed: false, wardrobe: false, doors: false });

  /** The doors belong to the wardrobe: opening them brings it in, and taking it out closes them. */
  const toggle = (key: PieceKey) =>
    setPlaced((current) => {
      const next = { ...current, [key]: !current[key] };
      if (key === 'doors' && next.doors) next.wardrobe = true;
      if (key === 'wardrobe' && !next.wardrobe) next.doors = false;
      return next;
    });

  const top = placed.bed ? bed.depth : 0;
  const bottom = placed.wardrobe ? WARDROBE_Y - (placed.doors ? LEAF : 0) : depth;
  const free = Math.max(0, Math.round(bottom - top));
  const verdict = getVerdict(free);
  const fade = (shown: boolean) =>
    cn('transition-opacity duration-300 ease-out motion-reduce:transition-none', shown ? 'opacity-100' : 'opacity-0');

  return (
    <div className='grid overflow-hidden rounded-tile bg-surface-sunken lg:grid-cols-[1.5fr_1fr]'>
      <svg
        viewBox={`${-WALL * 2} ${-WALL * 2} ${width + WALL * 4} ${depth + WALL * 4}`}
        role='img'
        aria-label={`תוכנית של חדר שינה, ${width / 100} על ${depth / 100} מטר. נשארו ${free} סנטימטר למעבר.`}
        className='mx-auto h-auto w-full max-w-2xl p-2 md:p-6'
      >
        <rect
          x={-WALL / 2}
          y={-WALL / 2}
          width={width + WALL}
          height={depth + WALL}
          strokeWidth={WALL}
          className='fill-surface-raised stroke-primary'
        />
        {/* The window in the left wall, and the way in through the right one. */}
        <rect x={-WALL} y={70} width={WALL} height={120} strokeWidth={2} className='fill-surface stroke-primary' />
        <rect x={width - 1} y={DOOR_Y} width={WALL + 2} height={DOOR} className='fill-surface-sunken' />
        <g className={cn('fill-surface stroke-primary', fade(placed.bed))} strokeWidth={2}>
          <rect x={BED_X - NIGHTSTAND} y={0} width={NIGHTSTAND} height={40} className='fill-surface-sunken' />
          <rect x={BED_X + bed.width} y={0} width={NIGHTSTAND} height={40} className='fill-surface-sunken' />
          <rect x={BED_X} y={0} width={bed.width} height={bed.depth} />
          <rect x={BED_X + 12} y={12} width={62} height={34} className='fill-surface-sunken' />
          <rect x={BED_X + bed.width - 74} y={12} width={62} height={34} className='fill-surface-sunken' />
          <line x1={BED_X} x2={BED_X + bed.width} y1={62} y2={62} />
        </g>
        <g className={cn('fill-surface-sunken stroke-primary', fade(placed.wardrobe))} strokeWidth={2}>
          <rect x={0} y={WARDROBE_Y} width={wardrobe.width} height={wardrobe.depth} />
          <line x1={0} x2={wardrobe.width} y1={WARDROBE_Y} y2={depth} />
        </g>
        <g className={cn('fill-primary/10 stroke-primary', fade(placed.doors))} strokeWidth={2}>
          {Array.from({ length: wardrobe.doors }, (_, index) => (
            <path
              key={index}
              d={`M${index * LEAF} ${WARDROBE_Y}v${-LEAF}a${LEAF} ${LEAF} 0 0 1 ${LEAF} ${LEAF}z`}
            />
          ))}
        </g>
        {free > 0 && (
          <g className='stroke-primary' strokeWidth={3}>
            <line x1={width / 2} x2={width / 2} y1={top} y2={bottom} />
            <line x1={width / 2 - 10} x2={width / 2 + 10} y1={top + 1} y2={top + 1} />
            <line x1={width / 2 - 10} x2={width / 2 + 10} y1={bottom - 1} y2={bottom - 1} />
          </g>
        )}
      </svg>
      <div className='flex flex-col justify-center gap-6 bg-primary-deep p-6 text-on-dark md:p-8'>
        <p>
          <span className='block text-small'>נשאר לעבור</span>
          <span className='text-mega'>
            {free} <span className='text-h3 font-semibold tracking-normal'>ס״מ</span>
          </span>
        </p>
        <p aria-live='polite' className='min-h-[2.4em] text-balance text-h3 font-bold leading-tight'>
          {verdict}
        </p>
        <div className='flex flex-wrap gap-3'>
          {PIECES.map(({ key, label }) => (
            <button
              key={key}
              type='button'
              aria-pressed={placed[key]}
              onClick={() => toggle(key)}
              className={buttonStyles({ variant: placed[key] ? 'light' : 'outline' })}
            >
              {placed[key] ? <Check aria-hidden className='size-5' /> : <Plus aria-hidden className='size-5' />}
              {label}
            </button>
          ))}
        </div>
        <p className='text-small text-on-dark/85'>
          חדר לדוגמה של {(width / 100).toFixed(2)} על {(depth / 100).toFixed(2)} מטר, מיטה 160 על 200 עם גב, וארון בעומק {wardrobe.depth}.
        </p>
      </div>
    </div>
  );
}
