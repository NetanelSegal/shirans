import type {
  CostCalculatorAnswers,
  CostCalculatorConfig,
} from '../schemas/costCalculator.schema';

/**
 * Starting points, tuned to land a mid-range house in the right ballpark
 * (250 m² in the centre, one level, standard finish ≈ 2.7M–3.2M ₪ pre-VAT).
 * Shiran adjusts all of these from the admin screen; nothing here is load-bearing
 * beyond being a sane day-one default.
 */
export const DEFAULT_COST_CALCULATOR_CONFIG: CostCalculatorConfig = {
  builtAreaSqmRange: { min: 100, max: 500 },
  baseRatePerSqm: 10_000,
  regionMultipliers: {
    north: 1.0,
    center: 1.15,
    south: 0.95,
  },
  levelsMultipliers: {
    one: 1.0,
    two: 1.05,
    three_with_basement: 1.15,
  },
  finishMultipliers: {
    standard: 1.0,
    high: 1.3,
    premium: 1.65,
  },
  // Per built m², from Shiran's figures for a 350 m² house (Dec 2026):
  // carpentry incl. kitchen 200k ready / 350k custom; interior design 120k
  // partial / 240k full; large openings 115k.
  carpentryPerSqm: {
    ready: 571,
    custom: 1_000,
  },
  interiorDesignPerSqm: {
    none: 0,
    partial: 343,
    full: 686,
  },
  largeOpeningsPerSqm: 330,
  componentAddons: {
    pool: 300_000,
    luxury_pool: 500_000,
    elevator: 200_000,
    decorative_pool: 45_000,
    landscaping: 225_000,
    other: 0,
  },
  vatMultiplier: 1.18,
};

/**
 * Round to the nearest 100k (Shiran asked for round figures like 3,500,000).
 *
 * This is the only thing left signalling that the figure is an estimate rather
 * than a quote, now that the result is a single number instead of a range — so
 * it matters more than it looks. A figure like 4,017,350 reads as something
 * that was priced; 4,000,000 reads as something that was assessed.
 */
function roundToNearest(value: number, step = 100_000): number {
  return Math.round(value / step) * step;
}

/**
 * Area × rate, scaled by the multiplier questions, plus the add-ons: some
 * per m² (carpentry, interior design, large openings), the rest flat.
 * Pre-VAT.
 */
export function calculateCost(
  answers: CostCalculatorAnswers,
  config: CostCalculatorConfig,
): number {
  const base = answers.builtAreaSqm * config.baseRatePerSqm;

  const scaled =
    base *
    config.regionMultipliers[answers.region] *
    config.levelsMultipliers[answers.levels] *
    config.finishMultipliers[answers.finishLevel];

  const perSqm =
    config.carpentryPerSqm[answers.carpentry] +
    config.interiorDesignPerSqm[answers.interiorDesign] +
    (answers.components.includes('large_openings')
      ? config.largeOpeningsPerSqm
      : 0);

  const flat = answers.components.reduce(
    (sum, component) =>
      component === 'large_openings'
        ? sum
        : sum + config.componentAddons[component],
    0,
  );

  const addons = answers.builtAreaSqm * perSqm + flat;

  return roundToNearest(scaled + addons);
}

/** e.g. 3200000 -> "3,200,000" */
export function formatShekels(value: number): string {
  return new Intl.NumberFormat('he-IL').format(value);
}
