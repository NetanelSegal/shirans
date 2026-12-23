import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { formatShekels } from '@shirans/shared';

interface AnimatedShekelsProps {
  value: number;
  className?: string;
  /** Count up from zero the first time it is seen, rather than start at the value. */
  fromZero?: boolean;
}

/**
 * A shekel figure that rolls to its value: up from zero when it first appears,
 * then from the old figure to the new one whenever the value changes. Screen
 * readers get the final figure only, never the frames in between.
 */
export function AnimatedShekels({ value, className = '', fromZero = false }: AnimatedShekelsProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(fromZero && !reduceMotion ? 0 : value);
  const shownRef = useRef(shown);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setShown(value);
      return;
    }
    const controls = animate(shownRef.current, value, {
      duration: shownRef.current === 0 ? 1.8 : 0.7,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (v) => {
        // Rolls in whole ten-thousands, so the digits settle rather than flicker.
        const rounded = Math.round(v / 10_000) * 10_000;
        shownRef.current = v;
        setShown(rounded);
      },
      onComplete: () => {
        shownRef.current = value;
        setShown(value);
      },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref} className={className} aria-label={`${formatShekels(value)} שקלים`}>
      <span className="whitespace-nowrap tabular-nums" aria-hidden>
        {formatShekels(shown)} ₪
      </span>
    </span>
  );
}
