export type DietaryType = 'veg' | 'non-veg';

export type CuisineTag =
  | 'North Indian'
  | 'South Indian'
  | 'Punjabi'
  | 'Gujarati'
  | 'Rajasthani'
  | 'Hyderabadi'
  | 'Maharashtrian'
  | 'Indo-Chinese';

export type DishCategoryId =
  | 'veg-starters'
  | 'non-veg-starters'
  | 'veg-mains'
  | 'non-veg-mains'
  | 'rice-biryani'
  | 'breads'
  | 'chaat-live'
  | 'desserts'
  | 'beverages';

export type CourseGroup =
  | 'starter'
  | 'main'
  | 'rice'
  | 'bread'
  | 'chaat-live'
  | 'dessert'
  | 'beverage';

export type MeasurementUnit =
  | 'pieces'
  | 'portions'
  | 'kg'
  | 'litres'
  | 'trays'
  | 'batches';

export type PricingBasis =
  | 'guest'
  | 'plate'
  | 'dish'
  | 'portion'
  | 'kg'
  | 'litre'
  | 'package'
  | 'counter'
  | 'fixed'
  | 'quote';

export type SpiceLevel = 'Mild' | 'Medium' | 'Rich & Spiced' | 'Fiery';

export type ServiceStyleId =
  | 'buffet'
  | 'plated'
  | 'family-style'
  | 'packed-meals'
  | 'live-counters';

export type EventTypeId =
  | 'wedding'
  | 'engagement'
  | 'birthday'
  | 'anniversary'
  | 'corporate'
  | 'housewarming'
  | 'religious'
  | 'family-gathering'
  | 'other';

export type FoodPreferenceId =
  | 'pure-veg'
  | 'veg-non-veg'
  | 'jain-friendly'
  | 'custom';

export interface DishPortionRule {
  unit: MeasurementUnit;
  /** Default single-dish portion per guest (before course sharing dilution) */
  perGuest: number;
  /** Minimum order quantity regardless of guest count */
  minOrderQty?: number;
  /** Round up to nearest preparation batch size */
  batchSize?: number;
  /** Override buffer percentage (falls back to service style / global buffer) */
  bufferPct?: number;
  /** If true, always show "Quantity to Be Confirmed by Caterer" */
  unreliableEstimate?: boolean;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  category: DishCategoryId;
  courseGroup: CourseGroup;
  dietary: DietaryType;
  jainOptionAvailable: boolean;
  cuisines: CuisineTag[];
  spiceLevel?: SpiceLevel;
  image: string;
  /**
   * Price in INR (₹) per pricingBasis unit.
   * Keep `null` to display "Request Quote" — never substitute 0 for missing prices.
   */
  price: number | null;
  pricingBasis: PricingBasis;
  portionRule: DishPortionRule;
  featured?: boolean;
  allergenNote?: string;
}

export interface DishCategory {
  id: DishCategoryId;
  name: string;
  shortName: string;
  description: string;
  courseGroup: CourseGroup;
  image: string;
  dietaryNote: string;
}

export interface PackageCustomizationRule {
  allowAddDishes: boolean;
  allowRemoveEligible: boolean;
  allowReplaceEligible: boolean;
  maxReplacements: number;
  extraDishNote: string;
}

export interface CateringPackage {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  dietaryBadge: 'Pure Vegetarian' | 'Vegetarian & Non-Vegetarian' | 'South Indian Traditional';
  includedDishIds: string[];
  /** Human-readable course summary when a package includes counters/items */
  highlights: string[];
  minGuests: number;
  maxGuests: number;
  /** Price per guest in INR (₹). Keep `null` to display "Request Quote". */
  pricePerGuest: number | null;
  /** Additional charge per added dish in INR (₹). Keep `null` for quote-based pricing. */
  additionalDishCharge: number | null;
  customizationRules: PackageCustomizationRule;
  optionalServiceIds: string[];
  recommendedFor: EventTypeId[];
  featured?: boolean;
}

export interface OptionalService {
  id: string;
  name: string;
  description: string;
  pricingBasis: PricingBasis;
  /** Price in INR (₹). Keep `null` to display "Request Quote". */
  price: number | null;
  category: 'live-station' | 'staff' | 'presentation' | 'logistics';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Feast' | 'Starters' | 'Mains' | 'Biryani' | 'Breads' | 'Chaat & Live' | 'Desserts' | 'Beverages';
  caption: string;
  image: string;
}

export interface EstimatedQuantityResult {
  dishId: string;
  dishName: string;
  quantity: number | null;
  unit: MeasurementUnit;
  displayText: string;
  note?: string;
}

export interface PricingLineSummary {
  label: string;
  basis: PricingBasis;
  unitPrice: number | null;
  multiplier: number;
  total: number | null;
  isQuoteOnly: boolean;
}

export interface CartPackageCustomization {
  removedDishIds: string[];
  replacedDishes: Array<{ originalDishId: string; replacementDishId: string }>;
  addedDishIds: string[];
}

export interface CartDishItem {
  dishId: string;
  /** Optional user multiplier override (e.g., extra trays or custom servings) */
  quantityMultiplier: number;
}

export interface EventDraft {
  eventType: EventTypeId;
  foodPreference: FoodPreferenceId;
  serviceStyle: ServiceStyleId;
  eventDate: string;
  servingTime: string;
  eventLocation: string;
  dietaryRequirements: string;
  allergyInfo: string;
  specialInstructions: string;
}
