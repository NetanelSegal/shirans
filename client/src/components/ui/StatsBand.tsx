import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';

export interface Stat {
  /** The number to count up to. */
  value: number;
  /** Shown before / after the number, e.g. "+". */
  prefix?: string;
  suffix?: string;
  label: string;
}

/** A number that counts up from zero the first time it scrolls into view. */
export function CountUp({ value, prefix = '', suffix = '' }: Pick<Stat, 'value' | 'prefix' | 'suffix'>) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(reduceMotion ? value : 0);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref} dir='ltr' className='tabular-nums'>
      {prefix}
      {shown}
      {suffix}
    </span>
  );
}

/** A row of big numbers with short labels, on a dark band. */
export function StatsBand({ stats }: { stats: Stat[] }) {
  const cols = stats.length === 3 ? 'grid-cols-3' : 'grid-cols-2 md:grid-cols-4';
  return (
    <ul className={`grid gap-x-4 gap-y-10 ${cols}`}>
      {stats.map((stat) => (
        <li key={stat.label} className='flex flex-col items-center gap-2 text-center'>
          <span className='text-h1 md:text-display font-semibold leading-none text-on-dark'>
            <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
          </span>
          <span className='text-small text-on-dark/80'>{stat.label}</span>
        </li>
      ))}
    </ul>
  );
}
