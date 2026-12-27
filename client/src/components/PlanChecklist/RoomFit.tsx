import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { buttonStyles } from '@/components/ui/Button';
import { SAMPLE_ROOM } from '@/data/plan-checklist';
import { cn } from '@/lib/cn';

const { width, depth, bed, wardrobe } = SAMPLE_ROOM;
const WALL_HEIGHT = 190;
const WARDROBE_HEIGHT = 180;
const LEAF = wardrobe.width / wardrobe.doors;
const BED_X = 95;
const BED_Y = depth - bed.depth;
const NIGHTSTAND = 42;
/** Below this many cm people turn sideways to get through. */
const COMFORTABLE = 90;

const PIECES = [
  { key: 'bed', label: 'מיטה' },
  { key: 'wardrobe', label: 'ארון' },
  { key: 'doors', label: 'פותחים את הארון' },
] as const;

type PieceKey = (typeof PIECES)[number]['key'];
type Point = [x: number, y: number, z?: number];

/** Centimetres in the room (x along the wardrobe wall, y towards the viewer, z up) to an isometric drawing. */
const project = ([x, y, z = 0]: Point): [number, number] => [(x - y) * 0.866, (x + y) * 0.5 - z];
const polygon = (...points: Point[]) =>
  points.map((point) => project(point).map((value) => value.toFixed(1)).join(',')).join(' ');

interface BoxProps {
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  /** Height of the bottom above the floor. */
  z?: number;
  className: string;
}

/** The three faces of a box that the viewer sees. */
function Box({ x, y, w, d, h, z = 0, className }: BoxProps) {
  const [x2, y2, top] = [x + w, y + d, z + h];
  return (
    <g className={cn('stroke-primary', className)} strokeWidth={2} strokeLinejoin='round'>
      <polygon points={polygon([x, y, top], [x2, y, top], [x2, y2, top], [x, y2, top])} />
      <polygon points={polygon([x, y2, z], [x2, y2, z], [x2, y2, top], [x, y2, top])} />
      <polygon points={polygon([x2, y, z], [x2, y2, z], [x2, y2, top], [x2, y, top])} />
    </g>
  );
}

function getVerdict(free: number): string {
  if (free === depth) return 'חדר ריק תמיד נראה גדול.';
  if (free >= COMFORTABLE) return 'יופי, עוברים בנוח.';
  if (free > 0) return 'עוברים רק בצד.';
  return 'תקועים. וזה כל בוקר.';
}

/** Someone crossing the room: strolling, squeezing sideways, or stuck in front of the open wardrobe. */
function Walker({ free, y }: { free: number; y: number }) {
  const reduceMotion = useReducedMotion();
  const stuck = free === 0;
  const sideways = !stuck && free < COMFORTABLE;
  const bodyWidth = sideways ? 18 : 34;
  const [startX, startY] = project([325, y]);
  const [endX, endY] = project([stuck ? 312 : 40, y]);
  const still = { x: startX, y: startY };

  return (
    <motion.g
      key={free}
      initial={still}
      animate={reduceMotion ? still : { x: [startX, endX], y: [startY, endY] }}
      transition={{
        duration: stuck ? 0.35 : sideways ? 5 : 2.6,
        ease: 'easeInOut',
        repeat: Infinity,
        repeatType: 'reverse',
      }}
    >
      <ellipse rx={20} ry={9} className='fill-primary/20' />
      <rect x={-bodyWidth / 2} y={-118} width={bodyWidth} height={116} rx={9} className='fill-primary' />
      <circle cy={-137} r={15} className='fill-primary' />
    </motion.g>
  );
}

/** An empty bedroom the visitor furnishes, to see whether anyone can still walk through it. */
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

  const back = placed.wardrobe ? wardrobe.depth + (placed.doors ? LEAF : 0) : 0;
  const front = placed.bed ? BED_Y : depth;
  const free = Math.max(0, front - back);
  const verdict = getVerdict(free);
  const drop = (shown: boolean) => ({
    initial: false,
    animate: { opacity: shown ? 1 : 0, y: shown ? 0 : -90 },
    transition: { type: 'spring', stiffness: 260, damping: 20 } as const,
  });

  return (
    <div className='grid items-center overflow-hidden rounded-tile bg-primary-deep text-on-dark lg:grid-cols-[1fr_1.2fr]'>
      <div className='flex flex-col gap-4 p-5 pb-0 md:p-8 lg:gap-6 lg:p-12'>
        <div className='flex items-end justify-between gap-5 lg:flex-col lg:items-start'>
          <p className='shrink-0'>
            <span className='block text-small'>נשאר לעבור</span>
            <span className='text-h1 font-extrabold leading-none lg:text-mega'>
              {free} <span className='text-h3 font-semibold tracking-normal'>ס״מ</span>
            </span>
          </p>
          <p aria-live='polite' className='text-balance text-h3 font-bold leading-tight'>
            {verdict}
          </p>
        </div>
        <div className='flex flex-wrap gap-2'>
          {PIECES.map(({ key, label }) => (
            <button
              key={key}
              type='button'
              aria-pressed={placed[key]}
              onClick={() => toggle(key)}
              className={cn(buttonStyles({ variant: placed[key] ? 'light' : 'outline' }), 'gap-1.5 px-3.5')}
            >
              {placed[key] ? <Check aria-hidden className='size-4' /> : <Plus aria-hidden className='size-4' />}
              {label}
            </button>
          ))}
        </div>
      </div>
      <svg
        viewBox='-292 -200 610 545'
        role='img'
        aria-label={`חדר שינה לדוגמה, ${width / 100} על ${depth / 100} מטר. נשארו ${free} סנטימטר למעבר.`}
        className='mx-auto h-64 w-full p-3 sm:h-80 lg:h-96'
      >
        <g className='stroke-primary' strokeWidth={2} strokeLinejoin='round'>
          <polygon points={polygon([0, 0], [width, 0], [width, 0, WALL_HEIGHT], [0, 0, WALL_HEIGHT])} className='fill-surface-sunken' />
          <polygon points={polygon([0, 0], [0, depth], [0, depth, WALL_HEIGHT], [0, 0, WALL_HEIGHT])} className='fill-surface' />
          <polygon points={polygon([0, 0], [width, 0], [width, depth], [0, depth])} className='fill-surface-raised' />
          <polygon points={polygon([0, 130, 80], [0, 250, 80], [0, 250, 165], [0, 130, 165])} className='fill-primary/20' />
        </g>
        {free > 0 && (
          <polygon points={polygon([0, back], [width, back], [width, front], [0, front])} className='fill-primary/10' />
        )}
        <motion.g {...drop(placed.wardrobe)}>
          <Box x={0} y={0} w={wardrobe.width} d={wardrobe.depth} h={WARDROBE_HEIGHT} className='fill-surface-sunken' />
          {Array.from({ length: wardrobe.doors - 1 }, (_, index) => (
            <polyline
              key={index}
              points={polygon([(index + 1) * LEAF, wardrobe.depth], [(index + 1) * LEAF, wardrobe.depth, WARDROBE_HEIGHT])}
              className='stroke-primary'
              strokeWidth={2}
            />
          ))}
        </motion.g>
        <motion.g initial={false} animate={{ opacity: placed.doors ? 1 : 0 }} className='fill-surface stroke-primary' strokeWidth={2}>
          {Array.from({ length: wardrobe.doors }, (_, index) => {
            const [x, y] = [(index + 1) * LEAF, wardrobe.depth];
            return <polygon key={index} points={polygon([x, y], [x, y + LEAF], [x, y + LEAF, WARDROBE_HEIGHT], [x, y, WARDROBE_HEIGHT])} />;
          })}
        </motion.g>
        <Walker free={free} y={free > 0 ? (back + front) / 2 : 85} />
        <motion.g {...drop(placed.bed)}>
          <Box x={BED_X - NIGHTSTAND} y={depth - 40} w={NIGHTSTAND} d={40} h={45} className='fill-surface-sunken' />
          <Box x={BED_X} y={BED_Y} w={bed.width} d={bed.depth} h={45} className='fill-surface' />
          <Box x={BED_X + 10} y={depth - 50} w={64} d={36} h={12} z={45} className='fill-surface-raised' />
          <Box x={BED_X + bed.width - 74} y={depth - 50} w={64} d={36} h={12} z={45} className='fill-surface-raised' />
          <Box x={BED_X + bed.width} y={depth - 40} w={NIGHTSTAND} d={40} h={45} className='fill-surface-sunken' />
        </motion.g>
      </svg>
    </div>
  );
}
