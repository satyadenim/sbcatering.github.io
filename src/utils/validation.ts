import { z } from 'zod';

export const enquiryFormSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.')
    .max(80, 'Name is too long.'),
  whatsappNumber: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{8,17}$/, 'Enter a valid WhatsApp number with country code if outside India.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .or(z.literal('')),
  eventType: z.string().min(1, 'Select an event type.'),
  eventDate: z.string().min(1, 'Select your preferred event date.'),
  servingTime: z.string().min(1, 'Select a serving time.'),
  eventLocation: z
    .string()
    .trim()
    .min(3, 'Enter the venue or city / locality.')
    .max(180, 'Location is too long.'),
  guestCount: z.coerce
    .number()
    .min(10, 'Minimum guest count is 10.')
    .max(2000, 'Maximum online estimate is 2,000 guests.'),
  serviceStyle: z.string().min(1, 'Choose a service style.'),
  foodPreference: z.string().min(1, 'Choose a food preference.'),
  dietaryRequirements: z.string().max(400).optional().default(''),
  allergyInfo: z.string().max(400).optional().default(''),
  specialInstructions: z.string().max(600).optional().default(''),
});

export type EnquiryFormValues = z.infer<typeof enquiryFormSchema>;
