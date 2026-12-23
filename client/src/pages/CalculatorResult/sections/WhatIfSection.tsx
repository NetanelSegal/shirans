import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  FINISH_LEVELS,
  FINISH_LEVEL_LABELS,
  LEVELS,
  LEVELS_LABELS,
  calculateCost,
  type CalculatorComponent,
  type CostCalculatorAnswers,
  type FinishLevel,
  type Levels,
} from '@shirans/shared';
import { useCalculatorConfig } from '@/hooks/useCalculatorConfig';
import { cn } from '@/lib/cn';
import { AnimatedShekels } from '../AnimatedShekels';

type PoolChoice = 'none' | 'pool' | 'luxury_pool';

const POOL_OPTIONS: { value: PoolChoice; label: string }[] = [
  { value: 'none', label: 'בלי' },
  { value: 'pool', label: 'רגילה' },
  { value: 'luxury_pool', label: 'יוקרתית' },
];

const poolOf = (components: CalculatorComponent[]): PoolChoice =>
  components.includes('luxury_pool') ? 'luxury_pool' : components.includes('pool') ? 'pool' : 'none';

function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-small font-semibold text-on-dark/80">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className={cn(
              'rounded-full border px-4 py-2 text-small transition-colors duration-200 ease-out',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-dark',
              value === option.value
                ? 'border-on-dark bg-on-dark font-semibold text-ink'
                : 'border-on-dark/30 text-on-dark hover-capable:hover:border-on-dark/70',
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * "What if…": the visitor's own answers, now as live controls. Moving one
 * reruns the same formula the estimate came from, so the number answers the
 * questions people actually ask next — smaller house? one floor? no pool? —
 * without sending them back through the wizard. Nothing here is saved.
 */
export function WhatIfSection({ answers, estimate }: { answers: CostCalculatorAnswers; estimate: number }) {
  const { config } = useCalculatorConfig();
  const [area, setArea] = useState(answers.builtAreaSqm);
  const [levels, setLevels] = useState<Levels>(answers.levels);
  const [finish, setFinish] = useState<FinishLevel>(answers.finishLevel);
  const [pool, setPool] = useState<PoolChoice>(poolOf(answers.components));

  const changed =
    area !== answers.builtAreaSqm ||
    levels !== answers.levels ||
    finish !== answers.finishLevel ||
    pool !== poolOf(answers.components);

  const value = useMemo(() => {
    if (!config || !changed) return estimate;
    const components: CalculatorComponent[] = answers.components.filter(
      (c) => c !== 'pool' && c !== 'luxury_pool',
    );
    if (pool !== 'none') components.push(pool);
    return calculateCost(
      { ...answers, builtAreaSqm: area, levels, finishLevel: finish, components },
      config,
    );
  }, [config, changed, answers, area, levels, finish, pool, estimate]);

  if (!config) return null;

  const { min, max } = config.builtAreaSqmRange;
  const reset = () => {
    setArea(answers.builtAreaSqm);
    setLevels(answers.levels);
    setFinish(answers.finishLevel);
    setPool(poolOf(answers.components));
  };
  const diff = value - estimate;

  return (
    <section
      aria-labelledby="what-if-title"
      className="-mx-gutter bg-primary-deep px-gutter py-16 text-on-dark md:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-small font-semibold text-on-dark/70">משחקים עם התכנון</p>
          <h2 id="what-if-title" className="mt-3 text-h2 text-balance text-on-dark">
            מה אם…?
          </h2>
          <p className="mt-4 max-w-md text-lead text-on-dark/75">
            שנו את הבית וראו מיד איך ההערכה זזה. בית קטן יותר, קומה אחת פחות, גימור
            אחר?
          </p>

          <div
            className="mt-10 border-t border-on-dark/20 pt-8"
            aria-live="polite"
          >
            <p className="text-small text-on-dark/70">ההערכה המעודכנת</p>
            <AnimatedShekels value={value} className="mt-2 block text-h1 leading-none text-on-dark" />
            <p className="mt-3 h-6 text-small text-on-dark/70">
              {changed && diff !== 0 && (
                <>
                  {diff > 0 ? 'יותר ב-' : 'פחות ב-'}
                  <span className="font-semibold text-on-dark">
                    {new Intl.NumberFormat('he-IL').format(Math.abs(diff))} ₪
                  </span>{' '}
                  מההערכה שלכם
                </>
              )}
              {changed && diff === 0 && 'כמו ההערכה שלכם'}
            </p>
            {changed && (
              <button
                type="button"
                onClick={reset}
                className="mt-4 inline-flex items-center gap-2 text-small font-semibold text-on-dark underline underline-offset-4"
              >
                <RotateCcw className="size-4" aria-hidden />
                חזרה לתשובות שלי
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-8 bg-on-dark/5 p-6 ring-1 ring-on-dark/15 md:p-10">
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="what-if-area" className="text-small font-semibold text-on-dark/80">
                שטח בנוי
              </label>
              <span className="text-h3 tabular-nums text-on-dark">{area} מ״ר</span>
            </div>
            <input
              id="what-if-area"
              type="range"
              min={min}
              max={max}
              step={10}
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="mt-4 w-full accent-on-dark"
            />
            <div className="mt-1 flex justify-between text-small text-on-dark/50">
              <span>{min} מ״ר</span>
              <span>{max} מ״ר</span>
            </div>
          </div>

          <Segmented
            label="קומות"
            value={levels}
            onChange={setLevels}
            options={LEVELS.map((l) => ({ value: l, label: LEVELS_LABELS[l] }))}
          />
          <Segmented
            label="רמת גימור"
            value={finish}
            onChange={setFinish}
            options={FINISH_LEVELS.map((f) => ({ value: f, label: FINISH_LEVEL_LABELS[f] }))}
          />
          <Segmented label="בריכה" value={pool} onChange={setPool} options={POOL_OPTIONS} />
        </div>
      </div>
    </section>
  );
}
