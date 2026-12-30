import { describe, expect, it } from 'vitest';
import { aggregatePricingLines, calculateLineTotal, formatINR, formatUnitPrice } from '@/utils/pricing';
import {
  estimateDishQuantity,
  estimateMenuQuantities,
  formatPerPersonExample,
  getCourseSharingFactor,
  UNRELIABLE_QUANTITY_TEXT,
} from '@/utils/portions';
import { buildWhatsAppMessage, createWhatsAppUrl } from '@/utils/whatsapp';
import { enquiryFormSchema } from '@/utils/validation';
import { dishById, dishes } from '@/data/dishes';
import { cateringPackages } from '@/data/packages';

describe('INR Pricing Engine', () => {
  it('formats Indian Rupee numbers using en-IN grouping', () => {
    expect(formatINR(500)).toBe('₹500');
    expect(formatINR(1250)).toBe('₹1,250');
    expect(formatINR(12500)).toBe('₹12,500');
    expect(formatINR(125000)).toBe('₹1,25,000');
  });

  it('never substitutes ₹0 for missing prices and shows Request Quote', () => {
    expect(formatINR(null)).toBe('Request Quote');
    expect(formatINR(undefined)).toBe('Request Quote');
    expect(formatUnitPrice(null, 'guest')).toBe('Request Quote');
    expect(formatUnitPrice(650, 'guest')).toBe('₹650 / guest');
    expect(formatUnitPrice(400, 'quote')).toBe('Request Quote');
  });

  it('aggregates mixed priced and quote-only lines safely', () => {
    const quoteOnly = aggregatePricingLines([
      { label: 'Pkg', basis: 'guest', unitPrice: null, multiplier: 100, total: null, isQuoteOnly: true },
    ]);
    expect(quoteOnly.knownSubtotal).toBeNull();
    expect(quoteOnly.displayTotal).toBe('Request Quote');

    const mixed = aggregatePricingLines([
      { label: 'Pkg', basis: 'guest', unitPrice: 500, multiplier: 100, total: 50000, isQuoteOnly: false },
      { label: 'Live Chaat', basis: 'counter', unitPrice: null, multiplier: 1, total: null, isQuoteOnly: true },
    ]);
    expect(mixed.knownSubtotal).toBe(50000);
    expect(mixed.hasQuoteOnlyItems).toBe(true);
    expect(mixed.displayTotal).toBe('₹50,000 + Quoted Items');
  });

  it('keeps default catalogue prices null (no invented commercial prices)', () => {
    expect(dishes.every((d) => d.price === null)).toBe(true);
    expect(cateringPackages.every((p) => p.pricePerGuest === null)).toBe(true);
  });

  it('calculates line totals safely', () => {
    expect(calculateLineTotal(null, 'kg', 10)).toEqual({ total: null, isQuoteOnly: true });
    expect(calculateLineTotal(250, 'plate', 40)).toEqual({ total: 10000, isQuoteOnly: false });
  });
});

describe('Catering Portion Calculator (Kg / Litre mode)', () => {
  it('uses kg or litres for all dishes (no massive piece estimates)', () => {
    expect(dishes.every((d) => d.portionRule.unit !== 'pieces')).toBe(true);
    const paneerTikka = dishById.get('paneer-tikka')!;
    expect(formatPerPersonExample(paneerTikka)).toBe('80 g / person (0.08 kg)');
    const est250 = estimateDishQuantity(paneerTikka, 250, 'buffet', 1);
    expect(est250.unit).toBe('kg');
    expect(est250.displayText).toContain('kg');
  });

  it('applies course-sharing dilution when multiple mains are selected', () => {
    expect(getCourseSharingFactor('main', 1)).toBe(1);
    expect(getCourseSharingFactor('main', 2)).toBeLessThan(1);
    expect(getCourseSharingFactor('main', 4)).toBeLessThan(getCourseSharingFactor('main', 2));
  });

  it('does not multiply every main course at 100% per guest when 3 mains share a course', () => {
    const paneer = dishById.get('paneer-butter-masala')!;
    const dal = dishById.get('dal-makhani')!;
    const chole = dishById.get('chole-masala')!;

    const single = estimateDishQuantity(paneer, 100, 'buffet', 1);
    const shared = estimateMenuQuantities([paneer, dal, chole], 100, 'buffet');
    const paneerShared = shared.find((r) => r.dishId === 'paneer-butter-masala')!;

    expect(single.quantity).not.toBeNull();
    expect(paneerShared.quantity).not.toBeNull();
    expect(paneerShared.quantity!).toBeLessThan(single.quantity!);
  });

  it('returns confirmation text for unreliable live counter estimates', () => {
    const dosa = dishById.get('dosa-counter')!;
    const res = estimateDishQuantity(dosa, 100, 'live-counters', 1);
    expect(res.quantity).toBeNull();
    expect(res.displayText).toBe(UNRELIABLE_QUANTITY_TEXT);
  });
});

describe('WhatsApp Message & URL Builder', () => {
  it('generates structured English message with Kg estimates and safe encoding', () => {
    const msg = buildWhatsAppMessage({
      customerName: 'Aarav',
      contactNumber: '+91 9876543210',
      eventTypeLabel: 'Wedding',
      eventDate: '2027-02-14',
      servingTime: '19:30',
      location: 'Jaipur Palace Lawn',
      guestCount: 250,
      serviceStyleLabel: 'Buffet',
      foodPreferenceLabel: 'Pure Vegetarian',
      selectedPackageName: 'Premium Vegetarian',
      aLaCarteItems: ['Pani Puri'],
      estimatedQuantities: [
        { dishId: 'pani-puri', dishName: 'Pani Puri', quantity: 14.5, unit: 'kg', displayText: '~14.5 kg' },
      ],
      additionalServices: ['Styled Live Chaat Station'],
      estimatedTotalDisplay: 'Request Quote',
      specialInstructions: 'Separate Jain counter requested',
    });

    expect(msg).toContain('NEW INDIAN CATERING ENQUIRY');
    expect(msg).toContain('~14.5 kg');
    expect(msg).toContain('Premium Vegetarian');
    expect(msg).toContain('Pani Puri');
    expect(msg).toContain('Request Quote');
    expect(msg).toContain('Please confirm availability');

    const { url, wasTruncated } = createWhatsAppUrl(msg, '+91 90000 00000');
    expect(url.startsWith('https://wa.me/919000000000?text=')).toBe(true);
    expect(wasTruncated).toBe(false);
  });
});

describe('Enquiry Form Validation', () => {
  it('accepts valid enquiry data and rejects invalid WhatsApp numbers', () => {
    const valid = enquiryFormSchema.safeParse({
      customerName: 'Priya Nair',
      whatsappNumber: '+91 98765 43210',
      email: 'priya@example.com',
      eventType: 'wedding',
      eventDate: '2027-03-10',
      servingTime: '19:00',
      eventLocation: 'Grand Lawn, Bengaluru',
      guestCount: 180,
      serviceStyle: 'buffet',
      foodPreference: 'pure-veg',
    });
    expect(valid.success).toBe(true);

    const invalid = enquiryFormSchema.safeParse({
      customerName: 'P',
      whatsappNumber: '123',
      email: 'not-an-email',
      eventType: 'wedding',
      eventDate: '',
      servingTime: '',
      eventLocation: '',
      guestCount: 3,
      serviceStyle: 'buffet',
      foodPreference: 'pure-veg',
    });
    expect(invalid.success).toBe(false);
  });
});
