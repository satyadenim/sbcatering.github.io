import { serviceStyles } from '@/config/guestSettings';
import { pricingSettings } from '@/config/pricingSettings';
import type {
  CourseGroup,
  Dish,
  EstimatedQuantityResult,
  MeasurementUnit,
  ServiceStyleId,
} from '@/types/catering';

export const UNRELIABLE_QUANTITY_TEXT = 'Quantity to Be Confirmed by Caterer';

/**
 * Computes the course-sharing dilution factor so selecting 4 main courses
 * does NOT assume every guest consumes 1 full serving of all 4 dishes.
 */
export function getCourseSharingFactor(courseGroup: CourseGroup, dishCountInCourse: number): number {
  const rule = pricingSettings.courseSharingRetention[courseGroup];
  if (!rule || dishCountInCourse <= 1) return 1;
  if (dishCountInCourse === 2) return rule.two;
  const decayed = rule.threePlus * Math.pow(0.88, Math.max(0, dishCountInCourse - 3));
  return Math.max(rule.floor, Number(decayed.toFixed(2)));
}

function formatUnitLabel(qty: number, unit: MeasurementUnit): string {
  const singular: Record<MeasurementUnit, string> = {
    pieces: 'piece',
    portions: 'portion',
    kg: 'kg',
    litres: 'litre',
    trays: 'tray',
    batches: 'batch',
  };
  const plural: Record<MeasurementUnit, string> = {
    pieces: 'pieces',
    portions: 'portions',
    kg: 'kg',
    litres: 'litres',
    trays: 'trays',
    batches: 'batches',
  };
  return `${qty} ${qty === 1 ? singular[unit] : plural[unit]}`;
}

function roundToPrecision(value: number, unit: MeasurementUnit, batchSize?: number): number {
  if (batchSize && batchSize > 0) {
    return Math.ceil(value / batchSize) * batchSize;
  }
  if (unit === 'kg' || unit === 'litres') {
    return Math.ceil(value * 2) / 2; // round up cleanly to nearest 0.5 kg / litre
  }
  return Math.ceil(value);
}

/**
 * Returns a practical, human-readable per-person example string for the menu page.
 * Example: "100 g / person (0.10 kg)" or "150 ml / person (0.15 L)".
 */
export function formatPerPersonExample(dish: Dish): string {
  const { perGuest, unit, unreliableEstimate } = dish.portionRule;
  if (unreliableEstimate) {
    return 'Live counter — confirm qty';
  }
  if (unit === 'kg') {
    const grams = Math.round(perGuest * 1000);
    return `${grams} g / person (${perGuest.toFixed(2)} kg)`;
  }
  if (unit === 'litres') {
    const ml = Math.round(perGuest * 1000);
    return `${ml} ml / person (${perGuest.toFixed(2)} L)`;
  }
  if (unit === 'pieces') {
    return `~${perGuest} pcs / person`;
  }
  return `${perGuest} ${unit} / person`;
}

export function estimateDishQuantity(
  dish: Dish,
  guestCount: number,
  serviceStyleId: ServiceStyleId,
  dishCountInCourse: number,
  userMultiplier = 1
): EstimatedQuantityResult {
  const { portionRule } = dish;
  if (portionRule.unreliableEstimate || guestCount <= 0 || !Number.isFinite(guestCount)) {
    return {
      dishId: dish.id,
      dishName: dish.name,
      quantity: null,
      unit: portionRule.unit,
      displayText: UNRELIABLE_QUANTITY_TEXT,
      note: 'Final batching depends on live service pacing and guest preferences.',
    };
  }

  const serviceStyle =
    serviceStyles.find((s) => s.id === serviceStyleId) ?? serviceStyles[0];
  const sharingFactor = getCourseSharingFactor(dish.courseGroup, dishCountInCourse);
  const bufferPct = portionRule.bufferPct ?? serviceStyle.bufferPct;
  const safeMultiplier = Number.isFinite(userMultiplier) && userMultiplier > 0 ? userMultiplier : 1;

  const raw =
    guestCount *
    portionRule.perGuest *
    serviceStyle.portionMultiplier *
    sharingFactor *
    (1 + bufferPct / 100) *
    safeMultiplier;

  let rounded = roundToPrecision(raw, portionRule.unit, portionRule.batchSize);
  if (portionRule.minOrderQty && rounded < portionRule.minOrderQty) {
    rounded = portionRule.minOrderQty;
  }

  const notes: string[] = [];
  if (dishCountInCourse > 1) {
    notes.push(`Shared across ${dishCountInCourse} ${dish.courseGroup} selections`);
  }
  notes.push(`${serviceStyle.label} +${bufferPct}% buffer`);

  return {
    dishId: dish.id,
    dishName: dish.name,
    quantity: rounded,
    unit: portionRule.unit,
    displayText: `~${formatUnitLabel(rounded, portionRule.unit)}`,
    note: notes.join(' • '),
  };
}

export function estimateMenuQuantities(
  dishes: Dish[],
  guestCount: number,
  serviceStyleId: ServiceStyleId,
  multipliersByDishId: Record<string, number> = {}
): EstimatedQuantityResult[] {
  const courseCounts = dishes.reduce<Record<string, number>>((acc, dish) => {
    acc[dish.courseGroup] = (acc[dish.courseGroup] ?? 0) + 1;
    return acc;
  }, {});

  return dishes.map((dish) =>
    estimateDishQuantity(
      dish,
      guestCount,
      serviceStyleId,
      courseCounts[dish.courseGroup] ?? 1,
      multipliersByDishId[dish.id] ?? 1
    )
  );
}
