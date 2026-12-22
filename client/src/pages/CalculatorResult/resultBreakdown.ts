import {
  CARPENTRY_LABELS,
  COMPONENT_LABELS,
  FINISH_LEVEL_LABELS,
  INTERIOR_DESIGN_LABELS,
  LEVELS_LABELS,
  REGION_LABELS,
  calculateCostBreakdown,
  type CalculatorComponent,
  type CostCalculatorAnswers,
  type CostCalculatorConfig,
} from '@shirans/shared';

export interface BreakdownLine {
  key: string;
  label: string;
  detail?: string;
  amount: number;
  /** Share of the total, 0–1, for the bar under the line. */
  share: number;
}

const STEP = 10_000;

/** "250 מ״ר · שתי קומות · גימור גבוה · מרכז" */
export function describeHouse(answers: CostCalculatorAnswers): string[] {
  return [
    `${answers.builtAreaSqm} מ״ר`,
    LEVELS_LABELS[answers.levels],
    `גימור ${FINISH_LEVEL_LABELS[answers.finishLevel]}`,
    `אזור ${REGION_LABELS[answers.region]}`,
  ];
}

function labelFor(key: string, answers: CostCalculatorAnswers): Pick<BreakdownLine, 'label' | 'detail'> {
  switch (key) {
    case 'construction':
      return { label: 'בניית הבית', detail: 'שלד, מעטפת וגימור, לפי השטח, הקומות, רמת הגימור והאזור' };
    case 'carpentry':
      return { label: CARPENTRY_LABELS[answers.carpentry], detail: 'כולל מטבח' };
    case 'interiorDesign':
      return { label: `עיצוב פנים ${INTERIOR_DESIGN_LABELS[answers.interiorDesign]}` };
    default:
      return { label: COMPONENT_LABELS[key as CalculatorComponent] ?? key };
  }
}

/**
 * The estimate's parts, as shown on the result page.
 *
 * The parts come from the same formula as the estimate, but the estimate is
 * rounded to 100k and the parts are not. Shown raw they would not add up to
 * the number above them, which reads as an error. So each part is scaled by
 * the same small factor so the parts sum to the stored estimate, rounded to
 * 10k, with the rounding remainder absorbed by the largest part.
 */
export function buildBreakdown(
  answers: CostCalculatorAnswers,
  config: CostCalculatorConfig,
  estimate: number,
): BreakdownLine[] {
  const items = calculateCostBreakdown(answers, config);
  const raw = items.reduce((sum, item) => sum + item.amount, 0);
  if (raw <= 0 || estimate <= 0) return [];

  const factor = estimate / raw;
  const amounts = items.map((item) => Math.round((item.amount * factor) / STEP) * STEP);
  const largest = amounts.indexOf(Math.max(...amounts));
  amounts[largest] += estimate - amounts.reduce((sum, a) => sum + a, 0);

  return items.map((item, i) => ({
    key: item.key,
    ...labelFor(item.key, answers),
    amount: amounts[i],
    share: amounts[i] / estimate,
  }));
}

/** Estimate per built m², rounded to the nearest 100 ₪. */
export function perSqm(estimate: number, area: number): number {
  return Math.round(estimate / area / 100) * 100;
}
