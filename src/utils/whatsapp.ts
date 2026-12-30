import { businessConfig } from '@/config/business';
import { formatINR } from '@/utils/pricing';
import type { EstimatedQuantityResult } from '@/types/catering';

export interface WhatsAppEnquiryPayload {
  customerName: string;
  contactNumber: string;
  email?: string;
  eventTypeLabel: string;
  eventDate: string;
  servingTime: string;
  location: string;
  guestCount: number;
  serviceStyleLabel: string;
  foodPreferenceLabel: string;
  selectedPackageName?: string;
  packageCustomizations?: string[];
  aLaCarteItems: string[];
  estimatedQuantities: EstimatedQuantityResult[];
  additionalServices: string[];
  estimatedTotalDisplay: string;
  estimatedTotalNumeric?: number | null;
  dietaryRequirements?: string;
  allergyInfo?: string;
  specialInstructions?: string;
}

const MAX_SAFE_WHATSAPP_URL_LENGTH = 3600;

export function buildWhatsAppMessage(payload: WhatsAppEnquiryPayload, compact = false): string {
  const sections: string[] = [
    'NEW INDIAN CATERING ENQUIRY',
    '',
    'CUSTOMER DETAILS',
    `Name: ${payload.customerName}`,
    `Contact: ${payload.contactNumber}`,
  ];

  if (payload.email) {
    sections.push(`Email: ${payload.email}`);
  }

  sections.push(
    '',
    'EVENT DETAILS',
    `Event: ${payload.eventTypeLabel}`,
    `Date: ${payload.eventDate}`,
    `Time: ${payload.servingTime}`,
    `Location: ${payload.location}`,
    `Guests: ${payload.guestCount}`,
    `Service: ${payload.serviceStyleLabel}`,
    `Preference: ${payload.foodPreferenceLabel}`
  );

  if (payload.selectedPackageName) {
    sections.push('', 'SELECTED CATERING PACKAGE', payload.selectedPackageName);
    if (payload.packageCustomizations?.length && !compact) {
      for (const note of payload.packageCustomizations) {
        sections.push(`- ${note}`);
      }
    }
  }

  sections.push('', 'À LA CARTE ITEMS');
  if (payload.aLaCarteItems.length === 0) {
    sections.push('None selected');
  } else if (compact && payload.aLaCarteItems.length > 18) {
    sections.push(...payload.aLaCarteItems.slice(0, 18).map((item) => `- ${item}`));
    sections.push(`...and ${payload.aLaCarteItems.length - 18} more selected dishes`);
  } else {
    sections.push(...payload.aLaCarteItems.map((item) => `- ${item}`));
  }

  sections.push('', 'ESTIMATED QUANTITIES');
  if (payload.estimatedQuantities.length === 0) {
    sections.push('To be confirmed based on final menu');
  } else if (compact && payload.estimatedQuantities.length > 12) {
    sections.push(
      ...payload.estimatedQuantities
        .slice(0, 12)
        .map((q) => `- ${q.dishName}: ${q.displayText}`)
    );
    sections.push('...full quantity sheet available upon copying message');
  } else {
    sections.push(
      ...payload.estimatedQuantities.map((q) => `- ${q.dishName}: ${q.displayText}`)
    );
  }

  sections.push('', 'ADDITIONAL SERVICES');
  if (payload.additionalServices.length === 0) {
    sections.push('None selected');
  } else {
    sections.push(...payload.additionalServices.map((s) => `- ${s}`));
  }

  const totalText =
    payload.estimatedTotalNumeric !== undefined && payload.estimatedTotalNumeric !== null
      ? formatINR(payload.estimatedTotalNumeric)
      : payload.estimatedTotalDisplay;

  sections.push('', 'ESTIMATED TOTAL', totalText);

  const notes: string[] = [];
  if (payload.dietaryRequirements?.trim()) {
    notes.push(`Dietary: ${payload.dietaryRequirements.trim()}`);
  }
  if (payload.allergyInfo?.trim()) {
    notes.push(`Allergies: ${payload.allergyInfo.trim()}`);
  }
  if (payload.specialInstructions?.trim()) {
    notes.push(payload.specialInstructions.trim());
  }

  sections.push(
    '',
    'SPECIAL REQUIREMENTS',
    notes.length ? notes.join('\n') : 'None noted',
    '',
    'Please confirm availability,',
    'menu quantities, and final quotation.'
  );

  return sections.join('\n');
}

export function createWhatsAppUrl(
  message: string,
  phone: string = businessConfig.whatsappNumber
): { url: string; wasTruncated: boolean } {
  const sanitizedPhone = phone.replace(/[^\d]/g, '');
  let finalMessage = message;
  let url = `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(finalMessage)}`;
  let wasTruncated = false;

  if (url.length > MAX_SAFE_WHATSAPP_URL_LENGTH) {
    const notice =
      '\n\n[Note: Message shortened for WhatsApp link length. Full list can be pasted from Copy Message.]';
    finalMessage = `${message.slice(0, 1800)}${notice}`;
    url = `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(finalMessage)}`;
    wasTruncated = true;
  }

  return { url, wasTruncated };
}

export function openWhatsAppChat(
  message: string,
  phone: string = businessConfig.whatsappNumber
): { url: string; wasTruncated: boolean } {
  const result = createWhatsAppUrl(message, phone);
  window.open(result.url, '_blank', 'noopener,noreferrer');
  return result;
}
