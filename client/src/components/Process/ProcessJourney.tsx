import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { content as PROCESS_STEPS } from '@/data/process-info';
import { RichText } from '@/components/Process/ProcessTimeline';
import { cn } from '@/lib/cn';

/*
 * The process as a journey. As the reader scrolls, an isometric house is built
 * in front of them, continuously rather than in jumps: the plot is surveyed,
 * the building lines are marked, the info file arrives, the floor plan is
 * drawn on the ground, the walls rise out of it, the committee stamps it, and
 * it is finished in colour as the sun goes down and the windows light up.
 * A month counter runs alongside.
 *
 * One number drives it all: `p`, from 0 (top of the steps) to 5 (the end).
 * Plain SVG and motion values, so it stays light on phones.
 */

// ── Isometric geometry ──────────────────────────────────────────────────────
const U = 22;
const CX = 200;
const CY = 160;
const COS = 0.866;

function iso(x: number, y: number, z = 0): [number, number] {
  return [CX + (x - y) * U * COS, CY + (x + y) * U * 0.5 - z * U];
}
const pts = (...p: [number, number, number?][]) => p.map(([x, y, z]) => iso(x, y, z ?? 0).join(',')).join(' ');

/** The visible faces of a box: top, the +y face (front) and the +x face (side). */
function box(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  return {
    top: pts([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]),
    front: pts([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]),
    side: pts([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]),
  };
}

const PLOT = pts([0, 0], [10, 0], [10, 8], [0, 8]);
const SETBACK = pts([2, 1], [9, 1], [9, 7], [2, 7]);
const FOOTPRINTS = [pts([3, 2], [8, 2], [8, 6], [3, 6]), pts([3, 2], [6.5, 2], [6.5, 6], [3, 6])];
/** Interior walls of the floor plan, drawn on the ground before the walls rise. */
const PLAN_LINES = [pts([5.5, 2], [5.5, 6]), pts([3, 4.2], [5.5, 4.2]), pts([5.5, 3.6], [8, 3.6])];
const POOL = pts([4, 6.6], [8.4, 6.6], [8.4, 7.6], [4, 7.6]);
const PATH = pts([1.2, 6], [3, 6], [3, 6.4], [1.2, 6.4]);
const PERGOLA_TOP = box(8, 9.4, 2.4, 5, 2.2, 2.35).top;
const PERGOLA_POSTS = [
  [9.4, 2.4],
  [9.4, 5],
].map(([x, y]) => [iso(x, y, 0), iso(x, y, 2.2)] as const);

const WINDOWS = [
  pts([3.6, 6, 0.4], [5.6, 6, 0.4], [5.6, 6, 2.5], [3.6, 6, 2.5]),
  pts([6.2, 6, 1.2], [7.5, 6, 1.2], [7.5, 6, 2.5], [6.2, 6, 2.5]),
  pts([3.6, 6, 3.5], [6, 6, 3.5], [6, 6, 5.1], [3.6, 6, 5.1]),
  pts([8, 2.6, 0.4], [8, 5.4, 0.4], [8, 5.4, 2.5], [8, 2.6, 2.5]),
  pts([6.5, 2.6, 3.5], [6.5, 4.2, 3.5], [6.5, 4.2, 5.1], [6.5, 2.6, 5.1]),
];
const DOOR = pts([5.8, 6, 0], [6.1, 6, 0], [6.1, 6, 3], [5.8, 6, 3]);
const TREES: [number, number][] = [
  [1, 6.8],
  [9.2, 1.2],
  [0.4, 5],
];

/** 0 → 1 as `p` goes from a to b, clamped. */
const useRamp = (p: MotionValue<number>, a: number, b: number) => useTransform(p, [a, b], [0, 1], { clamp: true });

const STROKE = { className: 'fill-none stroke-primary', strokeWidth: 1.25, strokeLinejoin: 'round' as const };

/** A box whose top rises with `height`: lines always, fill fading in with `colour`. */
function RisingBox({
  base,
  height,
  colour,
}: {
  base: [number, number, number, number, number];
  height: MotionValue<number>;
  colour: MotionValue<number>;
}) {
  const [x0, x1, y0, y1, z0] = base;
  const front = useTransform(height, (h) => box(x0, x1, y0, y1, z0, h).front);
  const side = useTransform(height, (h) => box(x0, x1, y0, y1, z0, h).side);
  const top = useTransform(height, (h) => box(x0, x1, y0, y1, z0, h).top);
  return (
    <>
      <motion.polygon points={side} className='fill-surface-sunken' style={{ fillOpacity: colour }} />
      <motion.polygon points={front} className='fill-surface-raised' style={{ fillOpacity: colour }} />
      <motion.polygon points={top} className='fill-line' style={{ fillOpacity: colour }} />
      <motion.polygon points={side} {...STROKE} />
      <motion.polygon points={front} {...STROKE} />
      <motion.polygon points={top} {...STROKE} />
    </>
  );
}

// ── The drawing ─────────────────────────────────────────────────────────────
function HouseDrawing({ p }: { p: MotionValue<number> }) {
  // 01 the plot is surveyed
  const plot = useRamp(p, 0, 0.7);
  const trees = useRamp(p, 0.3, 0.9);
  // 02 building lines, then the info-file sheet
  const setback = useTransform(p, [0.9, 1.3, 3.9, 4.3], [0, 1, 1, 0], { clamp: true });
  const setbackLabel = useTransform(p, [1, 1.3, 2.4, 2.6], [0, 1, 1, 0], { clamp: true });
  const sheet = useTransform(p, [1.0, 1.4, 1.8, 2.1], [0, 1, 1, 0], { clamp: true });
  const sheetY = useTransform(p, [1.0, 1.4], [20, 0], { clamp: true });
  // 03 the floor plan on the ground, then the walls rise out of it
  const plan = useRamp(p, 1.9, 2.3);
  const planFade = useTransform(p, [2.3, 2.6], [1, 0], { clamp: true });
  const groundH = useTransform(p, [2.25, 2.75], [0.02, 3], { clamp: true });
  const upperH = useTransform(p, [2.7, 3.05], [3.02, 5.6], { clamp: true });
  const groundOn = useRamp(p, 2.25, 2.3);
  const upperOn = useRamp(p, 2.7, 2.75);
  const windows = useRamp(p, 2.95, 3.2);
  // 04 the committee's stamp
  const stamp = useTransform(p, [3.2, 3.45, 3.9, 4.1], [0, 1, 1, 0], { clamp: true });
  const stampScale = useTransform(p, [3.2, 3.45], [1.8, 1], { clamp: true });
  // 05 built, in colour, as the evening comes
  const colour = useRamp(p, 4.0, 4.5);
  const garden = useRamp(p, 4.3, 4.8);
  const glow = useRamp(p, 4.6, 5);
  // The camera starts close on the plot and pulls back as the house grows.
  const zoom = useTransform(p, [0, 2, 5], [1.25, 1.1, 1]);
  // The sun crosses the sky with the months.
  const sunX = useTransform(p, [0, 5], [70, 330]);
  const sunY = useTransform(p, [0, 2.5, 5], [70, 30, 80]);

  return (
    <svg viewBox='0 0 400 400' className='h-full w-full' role='img' aria-label='איור של בית שנבנה בזמן הגלילה'>
      <motion.circle cx={sunX} cy={sunY} r={14} className='fill-warning/30 stroke-warning' strokeWidth={1} />

      <motion.g style={{ scale: zoom, transformOrigin: '200px 230px' }}>
        {/* 01 the plot */}
        <motion.polygon points={PLOT} className='fill-success/10' style={{ opacity: colour }} />
        <motion.polygon points={PLOT} {...STROKE} strokeWidth={1.5} style={{ pathLength: plot }} />

        {/* 02 building lines */}
        <motion.polygon points={SETBACK} {...STROKE} strokeWidth={1} strokeDasharray='5 5' style={{ opacity: setback }} />
        <motion.text
          x={iso(9, 1)[0] + 6}
          y={iso(9, 1)[1] - 6}
          className='fill-ink-muted text-[10px]'
          style={{ opacity: setbackLabel }}
        >
          קו בניין
        </motion.text>

        {/* 03 the floor plan, drawn on the ground */}
        <motion.g style={{ opacity: planFade }}>
          {FOOTPRINTS.map((f) => (
            <motion.polygon key={f} points={f} {...STROKE} style={{ pathLength: plan }} />
          ))}
          {PLAN_LINES.map((l) => (
            <motion.polyline key={l} points={l} {...STROKE} strokeWidth={1} style={{ pathLength: plan }} />
          ))}
        </motion.g>

        {/* 05 the pool and the path */}
        <motion.polygon points={POOL} className='fill-primary/25 stroke-primary' strokeWidth={1} style={{ opacity: garden }} />
        <motion.polygon points={PATH} className='fill-line' style={{ opacity: garden }} />

        {/* 03 the walls rise */}
        <motion.g style={{ opacity: groundOn }}>
          <RisingBox base={[3, 8, 2, 6, 0]} height={groundH} colour={colour} />
        </motion.g>
        <motion.g style={{ opacity: upperOn }}>
          <RisingBox base={[3, 6.5, 2, 6, 3]} height={upperH} colour={colour} />
        </motion.g>

        {/* Windows and door: outlined, then glazed, then lit at dusk */}
        <motion.g style={{ opacity: windows }}>
          {WINDOWS.map((w) => (
            <g key={w}>
              <motion.polygon points={w} className='fill-primary/80' style={{ opacity: colour }} />
              <motion.polygon points={w} className='fill-warning/70' style={{ opacity: glow }} />
              <polygon points={w} className='fill-none stroke-primary' strokeWidth={1} />
            </g>
          ))}
          <motion.polygon points={DOOR} className='fill-warning/60' style={{ opacity: colour }} />
        </motion.g>

        {/* The pergola over the terrace */}
        <motion.g style={{ opacity: garden }}>
          {PERGOLA_POSTS.map(([a, b], i) => (
            <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className='stroke-primary' strokeWidth={1.5} />
          ))}
          <polygon points={PERGOLA_TOP} className='fill-warning/40 stroke-primary' strokeWidth={1} />
        </motion.g>

        {/* Trees: sketched with the plot, green at the end */}
        {TREES.map(([x, y]) => {
          const [tx, ty] = iso(x, y);
          return (
            <motion.g key={`${x}-${y}`} style={{ opacity: trees }}>
              <line x1={tx} y1={ty} x2={tx} y2={ty - 18} className='stroke-primary' strokeWidth={1.25} />
              <motion.circle cx={tx} cy={ty - 26} r={11} className='fill-success/60' style={{ opacity: colour }} />
              <circle cx={tx} cy={ty - 26} r={11} className='fill-none stroke-primary' strokeWidth={1.25} />
            </motion.g>
          );
        })}
      </motion.g>

      {/* 02 the info file arrives */}
      <motion.g style={{ opacity: sheet, y: sheetY }}>
        <rect x={34} y={260} width={74} height={92} rx={3} className='fill-surface-raised stroke-primary' strokeWidth={1.25} />
        <text x={71} y={280} textAnchor='middle' className='fill-ink text-[11px] font-semibold'>
          תיק מידע
        </text>
        {[294, 306, 318, 330].map((y) => (
          <line key={y} x1={46} x2={96} y1={y} y2={y} className='stroke-line' strokeWidth={2} />
        ))}
      </motion.g>

      {/* 04 the stamp */}
      <motion.g style={{ opacity: stamp, scale: stampScale, rotate: -12, transformOrigin: '320px 80px' }}>
        <circle cx={320} cy={80} r={40} className='fill-surface-raised/85 stroke-success' strokeWidth={3} />
        <circle cx={320} cy={80} r={33} className='fill-none stroke-success' strokeWidth={1} />
        <text x={320} y={76} textAnchor='middle' className='fill-success text-[16px] font-semibold'>
          אושר
        </text>
        <text x={320} y={94} textAnchor='middle' className='fill-success text-[9px]'>
          היתר בנייה
        </text>
      </motion.g>
    </svg>
  );
}

// ── Months ──────────────────────────────────────────────────────────────────
/** Where each step ends, in months from the first meeting (upper bounds). */
const MONTH_MARKS = PROCESS_STEPS.reduce<number[]>(
  (acc, step) => [...acc, acc[acc.length - 1] + (step.time?.max ?? 0.5)],
  [0],
);
const STEP_INDEXES = MONTH_MARKS.map((_, i) => i);
const TOTAL_MONTHS = Math.round(MONTH_MARKS[MONTH_MARKS.length - 1]);

const ABOUT_YEARS: Record<number, string> = { 1: 'שנה', 2: 'שנתיים', 3: 'שלוש שנים', 4: 'ארבע שנים' };
const yearsText = (y: number) => (y === 1 ? 'שנה' : y === 2 ? 'שנתיים' : `${y} שנים`);
const monthsText = (m: number) => (m === 1 ? 'חודש' : m === 2 ? 'חודשיים' : `${m} חודשים`);

/** "8 חודשים", "שנה", "שנה וחודשיים", "שנתיים ו־5 חודשים". */
function formatElapsed(total: number): string {
  if (total <= 0) return 'יוצאים לדרך';
  const years = Math.floor(total / 12);
  const months = total % 12;
  if (years === 0) return monthsText(months);
  if (months === 0) return yearsText(years);
  // A digit after the "ו" takes a maqaf: "ו־5", but "וחודשיים".
  const joiner = months > 2 ? 'ו־' : 'ו';
  return `${yearsText(years)} ${joiner}${monthsText(months)}`;
}

/** How long since the first meeting: a badge over the drawing, hard to miss. */
function MonthCounter({ p }: { p: MotionValue<number> }) {
  const months = useTransform(p, STEP_INDEXES, MONTH_MARKS);
  const [shown, setShown] = useState(0);
  useMotionValueEvent(months, 'change', (v) => setShown(Math.round(v)));
  return (
    <div className='flex items-baseline gap-3 self-start rounded-full bg-primary px-5 py-2 text-on-dark shadow-raised'>
      <span className='text-small text-on-dark/75'>{shown === 0 ? 'מתחילים' : 'עברו'}</span>
      <span className='text-h3 font-semibold tabular-nums' aria-live='polite'>
        {formatElapsed(shown)}
      </span>
      <span className='hidden text-small text-on-dark/75 sm:inline'>מתוך כ{ABOUT_YEARS[Math.round(TOTAL_MONTHS / 12)] ?? yearsText(Math.round(TOTAL_MONTHS / 12))}</span>
    </div>
  );
}

// ── The page section ────────────────────────────────────────────────────────
const pad = (n: number) => String(n).padStart(2, '0');
const duration = (time?: { min: number; max: number }) => (time ? `${time.min}-${time.max} חודשים` : null);

/**
 * The steps scroll by; the drawing stays in view (beside them on desktop,
 * above them on a phone) and builds with the scroll.
 */
export function ProcessJourney() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 60%', 'end 85%'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.0005 });
  const p = useTransform(reduceMotion ? scrollYProgress : smooth, [0, 1], [0, 5]);
  const [stage, setStage] = useState(0);
  useMotionValueEvent(p, 'change', (v) => setStage(Math.min(4, Math.max(0, Math.floor(v)))));

  return (
    <div className='grid gap-x-16 md:grid-cols-2'>
      <div className='sticky top-[var(--nav-height)] z-10 -mx-[var(--gutter)] flex h-[40svh] flex-col self-start bg-surface/95 px-[var(--gutter)] pb-2 pt-1 backdrop-blur-sm md:top-[calc(var(--nav-height)+1rem)] md:mx-0 md:h-[80svh] md:bg-transparent md:p-0 md:backdrop-blur-none'>
        <MonthCounter p={p} />
        <div className='min-h-0 flex-1'>
          <HouseDrawing p={p} />
        </div>
        <div className='flex items-center justify-center gap-4 pb-1'>
          <ol className='flex gap-2' aria-hidden>
            {PROCESS_STEPS.map((s, i) => (
              <li
                key={s.title}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-500 ease-out motion-reduce:transition-none',
                  i === stage ? 'w-6 bg-primary' : i < stage ? 'w-1.5 bg-primary/60' : 'w-1.5 bg-line',
                )}
              />
            ))}
          </ol>
        </div>
      </div>

      <ol ref={listRef} className='md:col-start-1 md:row-start-1'>
        {PROCESS_STEPS.map((step, index) => {
          const time = duration(step.time);
          const current = index === stage;
          return (
            <li key={step.title} className='relative flex min-h-[65svh] flex-col justify-center gap-3 py-10 md:min-h-[80svh]'>
              {/* A big step number behind the words */}
              <span
                aria-hidden
                dir='ltr'
                className={cn(
                  'pointer-events-none absolute top-6 start-0 select-none text-display font-semibold leading-none transition-colors duration-700 motion-reduce:transition-none',
                  current ? 'text-primary/15' : 'text-primary/5',
                )}
              >
                {pad(index + 1)}
              </span>
              <motion.div
                className='relative flex flex-col gap-3'
                initial={false}
                animate={{ opacity: current ? 1 : 0.35 }}
                transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              >
                <p className='text-eyebrow font-semibold tracking-wide text-ink-muted'>
                  שלב <span dir='ltr'>{pad(index + 1)}</span>
                  {time && <> · {time}</>}
                </p>
                <h2 className='text-h2 text-ink'>{step.title}</h2>
                <p className='max-w-xl text-body text-ink-muted'>
                  <RichText text={step.longText} />
                </p>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
