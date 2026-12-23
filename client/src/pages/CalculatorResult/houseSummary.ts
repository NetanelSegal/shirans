import {
  FINISH_LEVEL_LABELS,
  LEVELS_LABELS,
  REGION_LABELS,
  type CostCalculatorAnswers,
} from '@shirans/shared';

/** "250 מ״ר · שתי קומות · גימור גבוה · אזור מרכז", as chips. */
export function describeHouse(answers: CostCalculatorAnswers): string[] {
  return [
    `${answers.builtAreaSqm} מ״ר`,
    LEVELS_LABELS[answers.levels],
    `גימור ${FINISH_LEVEL_LABELS[answers.finishLevel]}`,
    `אזור ${REGION_LABELS[answers.region]}`,
  ];
}

/** Estimate per built m², rounded to the nearest 100 ₪. */
export function perSqm(estimate: number, area: number): number {
  return Math.round(estimate / area / 100) * 100;
}
