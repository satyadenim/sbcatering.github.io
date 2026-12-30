import type { GalleryItem, OptionalService } from '@/types/catering';

export const optionalServices: OptionalService[] = [
  {
    id: 'live-chaat-counter',
    name: 'Styled Live Chaat Station',
    description: 'Tiered brass display counter with dedicated chaat chef, chilled chutneys, and garnishes.',
    pricingBasis: 'counter',
    price: null,
    category: 'live-station',
  },
  {
    id: 'live-tandoor-station',
    name: 'Live Clay Tandoor Counter',
    description: 'On-site portable tandoor crew baking naans, rotis, and skewers piping hot to order.',
    pricingBasis: 'counter',
    price: null,
    category: 'live-station',
  },
  {
    id: 'welcome-drinks-bar',
    name: 'Welcome Beverages Bar',
    description: 'Chilled traditional coolers and spiced masala chai counter styled for guest arrivals.',
    pricingBasis: 'counter',
    price: null,
    category: 'live-station',
  },
  {
    id: 'brass-chafing-setup',
    name: 'Royal Brass Buffet Presentation',
    description: 'Hand-hammered antique brass handis, chafing risers, menu cards, and warm accent lighting.',
    pricingBasis: 'fixed',
    price: null,
    category: 'presentation',
  },
  {
    id: 'uniformed-servers',
    name: 'Uniformed Hospitality Staff',
    description: 'Trained stewards and banquet captains coordinating buffet replenishment and guest service.',
    pricingBasis: 'quote',
    price: null,
    category: 'staff',
  },
  {
    id: 'crockery-cutlery',
    name: 'Fine Crockery, Glassware & Cutlery',
    description: 'Coordinated dinner plates, dessert bowls, brass-finish flatware, and beverage glasses.',
    pricingBasis: 'plate',
    price: null,
    category: 'presentation',
  },
  {
    id: 'event-logistics',
    name: 'Setup, Transport & Clearing',
    description: 'Scheduled delivery, venue coordination, insulated food transport, and post-event clearing.',
    pricingBasis: 'fixed',
    price: null,
    category: 'logistics',
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-royal-table',
    title: 'Candlelit Wedding Banquet',
    category: 'Feast',
    caption: 'Hammered brass lagans, maroon table runners, and warm marigold accents styled for evening receptions.',
    image: './images/hero-feast.jpg',
  },
  {
    id: 'gal-veg-starters',
    title: 'Tandoori Paneer & Herb Kebabs',
    category: 'Starters',
    caption: 'Smoky skewers presented on antique brass platters with mint chutney and pickled shallots.',
    image: './images/veg-starters.jpg',
  },
  {
    id: 'gal-nonveg-starters',
    title: 'Char-Grilled Non-Veg Platter',
    category: 'Starters',
    caption: 'Chicken tikka, tandoori classics, and seekh kebabs plated off glowing coals.',
    image: './images/nonveg-starters.jpg',
  },
  {
    id: 'gal-veg-mains',
    title: 'Velvet Paneer & Dal Makhani',
    category: 'Mains',
    caption: 'Rich North Indian gravies slow-simmered and served in traditional hand-beaten handis.',
    image: './images/veg-mains.jpg',
  },
  {
    id: 'gal-nonveg-mains',
    title: 'Butter Chicken & Rogan Josh',
    category: 'Mains',
    caption: 'Deeply aromatic celebratory curries paired with warm blistered naan.',
    image: './images/nonveg-mains.jpg',
  },
  {
    id: 'gal-biryani',
    title: 'Handi-Sealed Dum Biryani',
    category: 'Biryani',
    caption: 'Copper handi opened tableside to reveal saffron-kissed basmati and delicate steam.',
    image: './images/biryani-feast.jpg',
  },
  {
    id: 'gal-breads',
    title: 'Artisanal Tandoor Breads',
    category: 'Breads',
    caption: 'Butter garlic naan, flaky lachha paratha, and delicate roomali roti served piping hot.',
    image: './images/indian-breads.jpg',
  },
  {
    id: 'gal-chaat',
    title: 'Interactive Brass Chaat Bar',
    category: 'Chaat & Live',
    caption: 'Tiered pani puri & dahi puri station accented with ruby tamarind and emerald mint chutneys.',
    image: './images/chaat-live.jpg',
  },
  {
    id: 'gal-desserts',
    title: 'Royal Mithai Showcase',
    category: 'Desserts',
    caption: 'Warm gulab jamun and saffron pistachio rasmalai nestled in antique gold katori bowls.',
    image: './images/indian-desserts.jpg',
  },
  {
    id: 'gal-beverages',
    title: 'Handcrafted Lassi & Masala Chai',
    category: 'Beverages',
    caption: 'Golden mango lassi in crystal glassware paired with steaming spiced chai.',
    image: './images/indian-beverages.jpg',
  },
  {
    id: 'gal-south-indian',
    title: 'South Indian Traditional Spread',
    category: 'Feast',
    caption: 'Banana-leaf presentation featuring fluffy idli, crisp medu vada, sambar, and filter coffee.',
    image: './images/south-indian-feast.jpg',
  },
];

export const cateringServiceOfferings = [
  {
    id: 'wedding-catering',
    title: 'Wedding Catering',
    subtitle: 'Sangeet • Haldi • Muhurtham • Reception',
    description:
      'Multi-event culinary choreography crafted with live chaat theatres, heirloom regional buffets, royal brass displays, and attentive hospitality teams.',
    highlights: ['Custom multi-day menus', 'Dedicated Jain & veg kitchens on request', 'Live tandoor, dosa & mithai counters'],
    image: './images/hero-feast.jpg',
  },
  {
    id: 'corporate-catering',
    title: 'Corporate Catering',
    subtitle: 'Conferences • Executive Lunches • Galas',
    description:
      'Punctual, well-balanced Indian spreads designed for seamless service pacing—available as elegant buffet lines or neatly packed meal boxes.',
    highlights: ['Clear dietary labelling', 'Flexible buffet or box formats', 'Streamlined GST-ready enquiry quoting'],
    image: './images/biryani-feast.jpg',
  },
  {
    id: 'birthday-catering',
    title: 'Birthday & Milestone Events',
    subtitle: 'Family Dinners • Terrace Soirées',
    description:
      'Vibrant menus pairing crowd-favourite starters, interactive pani puri stations, comforting mains, and celebratory sweet counters.',
    highlights: ['Kids & mild spice choices', 'Live street-food counters', 'Tailored guest counts from 10 to 2,000'],
    image: './images/chaat-live.jpg',
  },
  {
    id: 'religious-catering',
    title: 'Religious Functions',
    subtitle: 'Pooja • Housewarming • Festive Feasts',
    description:
      'Respectful pure vegetarian and traditional South or North Indian spreads prepared with strict attention to requested sattvik or Jain guidelines.',
    highlights: ['Pure vegetarian menu sets', 'Traditional banana-leaf styling option', 'Custom onion/garlic-free confirmation'],
    image: './images/south-indian-feast.jpg',
  },
  {
    id: 'private-event-catering',
    title: 'Private Parties & Engagements',
    subtitle: 'Anniversaries • Cocktail Evenings',
    description:
      'Intimate plated dinners, family-style handi feasts, or grazing kebab receptions crafted to reflect your personal tastes and hosting style.',
    highlights: ['Plated or family-style service', 'Curated kebab & dessert pairings', 'Direct menu builder & WhatsApp coordination'],
    image: './images/nonveg-starters.jpg',
  },
];
