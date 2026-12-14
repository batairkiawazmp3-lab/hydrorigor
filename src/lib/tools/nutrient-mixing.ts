/** 1 US gallon = 3.785 411 784 L (NIST Handbook 44, Appendix C, liquid volume table). */
export const US_GALLON_LITERS = 3.785411784;
/**
 * 1 US measuring teaspoon = 1/3 tablespoon, 1 tablespoon = 1/2 fluid ounce and
 * 1 gallon = 128 fluid ounces (NIST Handbook 44, Appendix C), so 1 gallon = 768 teaspoons.
 */
export const US_TEASPOONS_PER_GALLON = 768;
export const US_TEASPOON_ML = (US_GALLON_LITERS * 1000) / US_TEASPOONS_PER_GALLON;

export const reservoirUnitValues = ['liters', 'us-gallons'] as const;
export const doseUnitValues = [
  'ml-per-liter',
  'ml-per-us-gallon',
  'tsp-per-us-gallon',
  'g-per-liter',
  'g-per-us-gallon',
] as const;

export type ReservoirUnit = (typeof reservoirUnitValues)[number];
export type DoseUnit = (typeof doseUnitValues)[number];
export type DoseMeasure = 'volume' | 'mass';

export interface NutrientMixingInput {
  reservoirVolume: number;
  reservoirUnit: ReservoirUnit;
  labelDose: number;
  doseUnit: DoseUnit;
  /** Share of the label dose to use, 1–100. Defaults to 100 (full label strength). */
  strengthPercent?: number;
}

export interface NutrientMixingResult {
  reservoirLiters: number;
  measure: DoseMeasure;
  /** Label dose per liter at the chosen strength, in mL (volume) or g (mass). */
  dosePerLiter: number;
  /** Amount to add for the whole reservoir, in mL (volume) or g (mass). */
  total: number;
  /** Set for volume doses only: the same values in mL. */
  doseMlPerLiter?: number;
  totalMl?: number;
  /** Set for teaspoon doses only: the total in US teaspoons. */
  totalTeaspoons?: number;
}

function assertPositiveFinite(value: number, label: string): void {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${label} must be a positive finite number.`);
  }
}

export function convertVolumeToLiters(value: number, unit: ReservoirUnit): number {
  assertPositiveFinite(value, 'Reservoir volume');

  switch (unit) {
    case 'liters':
      return value;
    case 'us-gallons':
      return value * US_GALLON_LITERS;
    default:
      throw new TypeError(`Unsupported reservoir unit: ${String(unit)}`);
  }
}

export function doseMeasure(unit: DoseUnit): DoseMeasure {
  switch (unit) {
    case 'ml-per-liter':
    case 'ml-per-us-gallon':
    case 'tsp-per-us-gallon':
      return 'volume';
    case 'g-per-liter':
    case 'g-per-us-gallon':
      return 'mass';
    default:
      throw new TypeError(`Unsupported dose unit: ${String(unit)}`);
  }
}

/** Converts a label dose to mL per liter (volume units) or g per liter (mass units). */
export function convertDoseToPerLiter(value: number, unit: DoseUnit): number {
  assertPositiveFinite(value, 'Label dose');

  switch (unit) {
    case 'ml-per-liter':
    case 'g-per-liter':
      return value;
    case 'ml-per-us-gallon':
    case 'g-per-us-gallon':
      return value / US_GALLON_LITERS;
    case 'tsp-per-us-gallon':
      return (value * US_TEASPOON_ML) / US_GALLON_LITERS;
    default:
      throw new TypeError(`Unsupported dose unit: ${String(unit)}`);
  }
}

export function convertDoseToMlPerLiter(value: number, unit: DoseUnit): number {
  if (!(doseUnitValues as readonly string[]).includes(unit) || doseMeasure(unit) !== 'volume') {
    throw new TypeError(`Unsupported dose unit: ${String(unit)}`);
  }
  return convertDoseToPerLiter(value, unit);
}

export function validateStrengthPercent(value: number | undefined): number {
  if (value === undefined) return 100;
  if (!Number.isFinite(value) || value < 1 || value > 100) {
    throw new RangeError('Strength must be between 1 and 100 percent of the label dose.');
  }
  return value;
}

export function calculateNutrientMix(input: NutrientMixingInput): NutrientMixingResult {
  const reservoirLiters = convertVolumeToLiters(
    input.reservoirVolume,
    input.reservoirUnit,
  );
  const fullDosePerLiter = convertDoseToPerLiter(input.labelDose, input.doseUnit);
  const strength = validateStrengthPercent(input.strengthPercent);
  const measure = doseMeasure(input.doseUnit);
  const dosePerLiter = fullDosePerLiter * (strength / 100);
  const total = reservoirLiters * dosePerLiter;

  const result: NutrientMixingResult = { reservoirLiters, measure, dosePerLiter, total };
  if (measure === 'volume') {
    result.doseMlPerLiter = dosePerLiter;
    result.totalMl = total;
  }
  if (input.doseUnit === 'tsp-per-us-gallon') {
    result.totalTeaspoons = total / US_TEASPOON_ML;
  }
  return result;
}

export function formatMeasuredAmount(value: number, maximumFractionDigits = 2): string {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError('Amount must be a finite, non-negative number.');
  }

  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits,
    useGrouping: false,
  }).format(value);
}

/** Describes one scaled amount, e.g. "20 mL" or "11.36 g" or "60 mL (12.17 tsp)". */
export function describeAmount(result: NutrientMixingResult): string {
  const unit = result.measure === 'mass' ? 'g' : 'mL';
  let text = `${formatMeasuredAmount(result.total)} ${unit}`;
  if (result.totalTeaspoons !== undefined) {
    text += ` (${formatMeasuredAmount(result.totalTeaspoons)} tsp)`;
  } else if (result.measure === 'volume' && result.total >= 1000) {
    text += ` (${formatMeasuredAmount(result.total / 1000, 3)} L)`;
  } else if (result.measure === 'mass' && result.total >= 1000) {
    text += ` (${formatMeasuredAmount(result.total / 1000, 3)} kg)`;
  }
  return text;
}
