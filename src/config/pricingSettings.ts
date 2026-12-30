export const currencySettings = {
  currency: 'INR',
  locale: 'en-IN',
  symbol: '₹',
} as const;

export const pricingSettings = {
  /** Text displayed whenever a dish, package, or service price is null/unset */
  quoteFallbackLabel: 'Request Quote',
  /** Never substitute ₹0 for missing pricing */
  allowZeroAsFallback: false,
  /** Explicit notice shown beneath all calculated totals */
  estimateDisclaimer:
    'All displayed amounts are indicative estimates only and remain subject to final confirmation, seasonal availability, guest count, venue logistics, and applicable taxes.',
  /**
   * Course-sharing dilution factor prevents multiplying every single main course by 100%
   * when guests select multiple dishes within the same course.
   */
  courseSharingRetention: {
    starter: { one: 1, two: 0.72, threePlus: 0.56, floor: 0.32 },
    main: { one: 1, two: 0.68, threePlus: 0.5, floor: 0.28 },
    rice: { one: 1, two: 0.62, threePlus: 0.45, floor: 0.3 },
    bread: { one: 1, two: 0.65, threePlus: 0.5, floor: 0.3 },
    'chaat-live': { one: 1, two: 0.72, threePlus: 0.58, floor: 0.35 },
    dessert: { one: 1, two: 0.7, threePlus: 0.55, floor: 0.35 },
    beverage: { one: 1, two: 0.72, threePlus: 0.55, floor: 0.35 },
  },
} as const;
