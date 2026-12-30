/**
 * Central business configuration for Shree Balaji Caterers.
 * Replace placeholder contact details below with your verified business information before publishing.
 * Do not invent customer testimonials, company history, certifications, or completed event counts.
 */
export const businessConfig = {
  brandName: 'Shree Balaji Caterers',
  brandShortName: 'SBC',
  brandTagline: 'Shuddh & Royal Indian Catering',
  heroHeadline: 'A Royal Feast for Every Celebration',
  heroSubheadline:
    'Experience authentic Indian flavours & warm hospitality — weddings, pooja, birthday, aur corporate events ke liye tayar. Apna menu choose karein, kg mein quantity calculate karein, aur WhatsApp par seedha quote lein.',
  primaryCtaLabel: 'Explore Menu (Dish Dekhein)',
  secondaryCtaLabel: 'Build Your Menu (Banayein)',
  /** International format WITHOUT '+' or spaces, e.g. 9198XXXXXXXX */
  whatsappNumber: '919000000000',
  displayPhone: '+91 90000 00000 (Placeholder)',
  phoneHref: '+919000000000',
  email: 'enquiries@shreebalajicaterers.in',
  serviceArea: 'Your City & Surrounding Regions (Editable in src/config/business.ts)',
  addressLine: 'Shop / Kitchen Address Placeholder, City, State, India (Edit in src/config/business.ts)',
  operatingHours: 'Mon–Sun: By Appointment & Event Schedule (Editable)',
  /**
   * Optional override for the hero circular thali image.
   * Leave empty to use the bundled copyright-free public/images/royal-thali.webp.
   */
  customThaliImage: '',
  googleMap: {
    label: 'Shree Balaji Caterers Kitchen Location',
    /**
     * Short share link (maps.app.goo.gl/...) → used by the "Get Directions" button.
     */
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=India',
    /**
     * FULL EMBED url → used by the footer mini-map & Contact Us <iframe>.
     * Get it from: Google Maps → Share → "Embed a map" → copy ONLY the src="..." value.
     * NOTE: short maps.app.goo.gl links will NOT load inside an <iframe>.
     */
    embedUrl:
      'https://maps.google.com/maps?q=India&t=&z=5&ie=UTF8&iwloc=&output=embed',
    note: 'Placeholder map — replace directionsUrl & embedUrl in src/config/business.ts with your exact kitchen pin.',
  },
  socialLinks: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
  siteUrl: 'https://satyadenim.github.io/sbcatering.github.io/',
  notice:
    'Demonstration configuration: brand contact details and menu entries are editable placeholders until replaced with confirmed business information.',
  dietaryDisclaimer:
    'Dietary classifications (Vegetarian, Non-Vegetarian, and Jain Option on Request) are indicative placeholders. Strict allergen safety, cross-contact prevention, and Jain preparation must always be confirmed directly with Shree Balaji Caterers.',
} as const;
