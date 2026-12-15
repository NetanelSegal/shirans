const answerEnums = {
  projectStage: ['has_plot', 'buying_plot', 'searching_plot', 'exploring'],
  region: ['north', 'center', 'south'],
  levels: ['one', 'two', 'three_with_basement'],
  components: ['pool', 'luxury_pool', 'elevator', 'decorative_pool', 'large_openings', 'landscaping', 'other'],
  finishLevel: ['standard', 'high', 'premium'],
  carpentry: ['ready', 'custom'],
  interiorDesign: ['none', 'partial', 'full'],
  timeline: ['coming_months', '3_6_months', '6_12_months', 'over_year'],
} as const;

/** The nine wizard answers, shared by the request and the response. */
const answerProperties = {
  projectStage: { type: 'string', enum: answerEnums.projectStage },
  region: { type: 'string', enum: answerEnums.region },
  builtAreaSqm: { type: 'integer' },
  levels: { type: 'string', enum: answerEnums.levels },
  components: {
    type: 'array',
    items: { type: 'string', enum: answerEnums.components },
    description: 'May be empty — none of the extras is a valid answer',
  },
  finishLevel: { type: 'string', enum: answerEnums.finishLevel },
  carpentry: { type: 'string', enum: answerEnums.carpentry },
  interiorDesign: { type: 'string', enum: answerEnums.interiorDesign },
  timeline: { type: 'string', enum: answerEnums.timeline },
} as const;

const answerFields = Object.keys(answerProperties);

interface NumberMap {
  type: 'object';
  properties: Record<string, { type: 'number' }>;
}

const multipliers = (keys: readonly string[]): NumberMap => ({
  type: 'object',
  properties: Object.fromEntries(keys.map((k) => [k, { type: 'number' as const }])),
});

export const calculatorSchemas = {
  CalculatorLeadResponse: {
    type: 'object',
    properties: {
      id: { type: 'string', format: 'cuid' },
      name: { type: 'string' },
      email: { type: 'string', format: 'email' },
      phoneNumber: { type: 'string' },
      marketingConsent: { type: 'boolean' },
      ...answerProperties,
      estimate: {
        type: 'integer',
        description: 'Computed server-side and rounded to the nearest 100,000',
      },
      isRead: { type: 'boolean' },
      createdAt: { type: 'string', format: 'date-time' },
    },
  },
  SubmitCalculatorLeadRequest: {
    type: 'object',
    description:
      'No estimate field: the server recomputes it from the stored config, so a lead always records the rates that were actually configured.',
    required: [...answerFields, 'name', 'email', 'phoneNumber', 'marketingConsent'],
    properties: {
      name: { type: 'string', minLength: 2, maxLength: 50 },
      email: { type: 'string', format: 'email', maxLength: 50 },
      phoneNumber: { type: 'string', minLength: 10, maxLength: 10 },
      marketingConsent: { type: 'boolean' },
      ...answerProperties,
    },
  },
  CalculatorConfig: {
    type: 'object',
    description:
      'One number per factor, and one number out. The estimate is rounded to the nearest 100,000 and shown pre-VAT.',
    properties: {
      builtAreaSqmRange: {
        type: 'object',
        properties: { min: { type: 'integer' }, max: { type: 'integer' } },
        description: 'Allowed built area range in sqm (e.g. 100-500)',
      },
      baseRatePerSqm: { type: 'number' },
      regionMultipliers: multipliers(answerEnums.region),
      levelsMultipliers: multipliers(answerEnums.levels),
      finishMultipliers: multipliers(answerEnums.finishLevel),
      carpentryPerSqm: multipliers(answerEnums.carpentry),
      interiorDesignPerSqm: multipliers(answerEnums.interiorDesign),
      largeOpeningsPerSqm: { type: 'number', description: 'Added per built sqm when large openings are chosen' },
      componentAddons: multipliers(
        answerEnums.components.filter((c) => c !== 'large_openings'),
      ),
      vatMultiplier: {
        type: 'number',
        description: 'Kept for reference; the displayed estimate is pre-VAT',
      },
    },
  },
};
