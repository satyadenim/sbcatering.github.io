import type { EventTypeId, FoodPreferenceId, ServiceStyleId } from '@/types/catering';

export const guestSettings = {
  minimumGuests: 10,
  maximumGuests: 2000,
  defaultGuests: 100,
  step: 10,
} as const;

export const serviceStyles: Array<{
  id: ServiceStyleId;
  label: string;
  description: string;
  portionMultiplier: number;
  bufferPct: number;
}> = [
  {
    id: 'buffet',
    label: 'Buffet',
    description: 'Grand chafing stations styled for effortless guest movement and abundance.',
    portionMultiplier: 1.05,
    bufferPct: 10,
  },
  {
    id: 'plated',
    label: 'Plated Dining',
    description: 'Composed multi-course service delivered to seated tables with precision.',
    portionMultiplier: 0.92,
    bufferPct: 5,
  },
  {
    id: 'family-style',
    label: 'Family Style',
    description: 'Generous handis and shared platters presented warmly at each table.',
    portionMultiplier: 1.08,
    bufferPct: 8,
  },
  {
    id: 'packed-meals',
    label: 'Packed Meals',
    description: 'Hygienically portioned feast boxes ideal for offices, travel, and rituals.',
    portionMultiplier: 1.0,
    bufferPct: 5,
  },
  {
    id: 'live-counters',
    label: 'Live Food Counters',
    description: 'Interactive tandoor, chaat, dosa, or jalebi stations cooked fresh to order.',
    portionMultiplier: 1.1,
    bufferPct: 12,
  },
];

export const eventTypes: Array<{
  id: EventTypeId;
  label: string;
  subtitle: string;
}> = [
  { id: 'wedding', label: 'Wedding', subtitle: 'Multi-event royal feasts & receptions' },
  { id: 'engagement', label: 'Engagement', subtitle: 'Elegant spreads for joyful beginnings' },
  { id: 'birthday', label: 'Birthday', subtitle: 'Vibrant menus for every milestone age' },
  { id: 'anniversary', label: 'Anniversary', subtitle: 'Intimate dinners to grand toasts' },
  { id: 'corporate', label: 'Corporate Event', subtitle: 'Refined lunches, conferences & galas' },
  { id: 'housewarming', label: 'Housewarming', subtitle: 'Auspicious traditional menus at home' },
  { id: 'religious', label: 'Religious Function', subtitle: 'Pure vegetarian & ceremonial sattvik options' },
  { id: 'family-gathering', label: 'Family Gathering', subtitle: 'Comforting classics shared together' },
  { id: 'other', label: 'Other', subtitle: 'Custom occasions & private celebrations' },
];

export const foodPreferences: Array<{
  id: FoodPreferenceId;
  label: string;
  description: string;
}> = [
  {
    id: 'pure-veg',
    label: 'Pure Vegetarian',
    description: 'Curated exclusively from vegetarian starters, mains, rice, breads, and sweets.',
  },
  {
    id: 'veg-non-veg',
    label: 'Vegetarian + Non-Vegetarian',
    description: 'Balanced royal spread featuring both vegetarian and non-vegetarian signature dishes.',
  },
  {
    id: 'jain-friendly',
    label: 'Jain-Friendly Requirements',
    description: 'Filter dishes with Jain preparation options — confirm exact rules with our kitchen.',
  },
  {
    id: 'custom',
    label: 'Custom Selection',
    description: 'Build freely across the entire catalogue with no preset filter.',
  },
];
