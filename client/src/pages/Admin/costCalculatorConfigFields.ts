import {
  CARPENTRY_LABELS,
  COMPONENT_LABELS,
  FINISH_LEVEL_LABELS,
  INTERIOR_DESIGN_LABELS,
  LEVELS_LABELS,
  REGION_LABELS,
} from '@shirans/shared';

export interface ConfigField {
  /** Dot path into the config object. */
  path: string;
  label: string;
  /** Multipliers need decimals; shekel amounts do not. */
  step?: number;
  suffix?: string;
}

export interface ConfigGroup {
  title: string;
  description?: string;
  fields: ConfigField[];
}

const multiplier = (path: string, label: string): ConfigField => ({
  path,
  label,
  step: 0.01,
  suffix: '×',
});

const shekels = (path: string, label: string): ConfigField => ({
  path,
  label,
  suffix: '₪',
});

/**
 * The config form as data rather than as markup.
 *
 * There are two dozen numbers here and they all behave identically — a labelled
 * number input bound to a path. Writing each one out by hand makes the screen
 * long, makes adding a question a copy-paste exercise, and makes it easy for one
 * field to quietly disagree with the rest.
 */
export const COST_CALCULATOR_CONFIG_GROUPS: ConfigGroup[] = [
  {
    title: 'בסיס החישוב',
    description: 'נקודת המוצא: מחיר למ״ר מוכפל בשטח הבנוי, לפני כל שאר המקדמים.',
    fields: [
      shekels('baseRatePerSqm', 'מחיר בסיס למ״ר'),
      { path: 'builtAreaSqmRange.min', label: 'שטח בנוי מינימלי', suffix: 'מ״ר' },
      { path: 'builtAreaSqmRange.max', label: 'שטח בנוי מקסימלי', suffix: 'מ״ר' },
    ],
  },
  {
    title: 'מקדם אזור',
    description: '1.00 = מחיר הבסיס. 1.15 = יקר ב-15%.',
    fields: [
      multiplier('regionMultipliers.north', REGION_LABELS.north),
      multiplier('regionMultipliers.center', REGION_LABELS.center),
      multiplier('regionMultipliers.south', REGION_LABELS.south),
    ],
  },
  {
    title: 'מקדם קומות',
    fields: [
      multiplier('levelsMultipliers.one', LEVELS_LABELS.one),
      multiplier('levelsMultipliers.two', LEVELS_LABELS.two),
      multiplier(
        'levelsMultipliers.three_with_basement',
        LEVELS_LABELS.three_with_basement,
      ),
    ],
  },
  {
    title: 'מקדם רמת גימור',
    fields: [
      multiplier('finishMultipliers.standard', FINISH_LEVEL_LABELS.standard),
      multiplier('finishMultipliers.high', FINISH_LEVEL_LABELS.high),
      multiplier('finishMultipliers.premium', FINISH_LEVEL_LABELS.premium),
    ],
  },
  {
    title: 'תוספת נגרות (למ״ר)',
    description: 'מחיר למ״ר בנוי, מוכפל בשטח הבית ומתווסף בסוף החישוב.',
    fields: [
      shekels('carpentryPerSqm.ready', CARPENTRY_LABELS.ready),
      shekels('carpentryPerSqm.custom', CARPENTRY_LABELS.custom),
    ],
  },
  {
    title: 'תוספת עיצוב פנים (למ״ר)',
    fields: [
      shekels('interiorDesignPerSqm.none', INTERIOR_DESIGN_LABELS.none),
      shekels('interiorDesignPerSqm.partial', INTERIOR_DESIGN_LABELS.partial),
      shekels('interiorDesignPerSqm.full', INTERIOR_DESIGN_LABELS.full),
    ],
  },
  {
    title: 'תוספת רכיבים',
    description:
      'נבחרים כמה שרוצים, והסכומים מצטברים. פתחים גדולים מחושבים למ״ר, השאר סכום קבוע.',
    fields: [
      shekels('componentAddons.pool', COMPONENT_LABELS.pool),
      shekels('componentAddons.luxury_pool', COMPONENT_LABELS.luxury_pool),
      shekels('componentAddons.elevator', COMPONENT_LABELS.elevator),
      shekels('componentAddons.decorative_pool', COMPONENT_LABELS.decorative_pool),
      shekels('largeOpeningsPerSqm', `${COMPONENT_LABELS.large_openings} (למ״ר)`),
      shekels('componentAddons.landscaping', COMPONENT_LABELS.landscaping),
    ],
  },
  {
    title: 'הצגת התוצאה',
    description:
      'האומדן מעוגל למאה אלף הקרובים ומוצג לפני מע״מ. אין כאן שדה לעריכה — העיגול קבוע, והוא מה שמבדיל בין אומדן להצעת מחיר.',
    // No fields: `vatMultiplier` is stored for reference and read by nothing,
    // and an editable control invites changing a number that has no effect.
    fields: [],
  },
];
