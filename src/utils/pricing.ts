import { currencySettings, pricingSettings } from '@/config/pricingSettings';
import type { PricingBasis, PricingLineSummary } from '@/types/catering';

const inrFormatter = new Intl.NumberFormat(currencySettings.locale, {
  style: 'currency',
  currency: currencySettings.currency,
  maximumFractionDigits: 0,
});

/**
 * Formats a positive or zero INR number using Indian numbering conventions:
 * e.g., 500 -> ₹500, 1250 -> ₹1,250, 12500 -> ₹12,500, 125000 -> ₹1,25,000.
 * When price is null/undefined/NaN, returns "Request Quote" — never ₹0.
 */
export function formatINR(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) {
    return pricingSettings.quoteFallbackLabel;
  }
  return inrFormatter.format(Math.round(amount));
}

export function formatUnitPrice(
  amount: number | null | undefined,
  basis: PricingBasis
): string {
  if (amount === null || amount === undefined || !Number.isFinite(amount) || basis === 'quote') {
    return pricingSettings.quoteFallbackLabel;
  }
  const formatted = formatINR(amount);
  const labels: Record<PricingBasis, string> = {
    guest: `${formatted} / guest`,
    plate: `${formatted} / plate`,
    dish: `${formatted} / dish`,
    portion: `${formatted} / portion`,
    kg: `${formatted} / kg`,
    litre: `${formatted} / litre`,
    package: `${formatted} / package`,
    counter: `${formatted} / counter`,
    fixed: `${formatted} fixed`,
    quote: pricingSettings.quoteFallbackLabel,
  };
  return labels[basis];
}

export function calculateLineTotal(
  unitPrice: number | null | undefined,
  basis: PricingBasis,
  multiplier: number
): { total: number | null; isQuoteOnly: boolean } {
  if (
    unitPrice === null ||
    unitPrice === undefined ||
    !Number.isFinite(unitPrice) ||
    basis === 'quote'
  ) {
    return { total: null, isQuoteOnly: true };
  }
  const safeMultiplier = Number.isFinite(multiplier) && multiplier > 0 ? multiplier : 1;
  return { total: Math.round(unitPrice * safeMultiplier), isQuoteOnly: false };
}

export interface EstimatedTotalsResult {
  knownSubtotal: number | null;
  hasQuoteOnlyItems: boolean;
  quoteOnlyCount: number;
  pricedCount: number;
  displayTotal: string;
}

/**
 * Aggregates line summaries safely: never substitutes ₹0 for missing pricing.
 */
export function aggregatePricingLines(lines: PricingLineSummary[]): EstimatedTotalsResult {
  let knownSum = 0;
  let pricedCount = 0;
  let quoteOnlyCount = 0;

  for (const line of lines) {
    if (line.isQuoteOnly || line.total === null) {
      quoteOnlyCount += 1;
    } else {
      knownSum += line.total;
      pricedCount += 1;
    }
  }

  const hasQuoteOnlyItems = quoteOnlyCount > 0;
  if (pricedCount === 0) {
    return {
      knownSubtotal: null,
      hasQuoteOnlyItems: quoteOnlyCount > 0,
      quoteOnlyCount,
      pricedCount,
      displayTotal: pricingSettings.quoteFallbackLabel,
    };
  }

  const formatted = formatINR(knownSum);
  return {
    knownSubtotal: knownSum,
    hasQuoteOnlyItems,
    quoteOnlyCount,
    pricedCount,
    displayTotal: hasQuoteOnlyItems ? `${formatted} + Quoted Items` : formatted,
  };
}
