// Single source of truth for page-level SEO. Imported by the React app (useSeo)
// and by scripts/seo-shells.mjs, which writes a static HTML shell per route after
// the build so crawlers and link previews see real titles and copy without JS.
export const SITE_NAME = 'Everest Executive Limo LLC';
export const DEFAULT_IMAGE = '/images/custom/fleet-suv.webp';

export const ROUTES = {
  '/': {
    title: 'Limousine Service in Hershey & Harrisburg, PA | Everest Executive Limo',
    description:
      'Private black luxury SUV limousine service in Hershey, Harrisburg, Lancaster & Lebanon, PA. Airport transfers to MDT, PHL, JFK, LGA, EWR, BWI & DCA. Book in advance.',
    h1: 'Private Luxury SUV Limousine Service in Central Pennsylvania',
    body:
      'Everest Executive Limo LLC provides private black luxury SUV transportation with a professional chauffeur. Airport transfers to MDT, PHL, JFK, LGA, EWR, BWI and DCA, corporate travel, weddings, events and long-distance trips between Pennsylvania, New York, New Jersey, Maryland and Washington DC. Advance booking and clear pricing.',
  },
  '/services': {
    title: 'Chauffeur & Limo Services in PA | Airport, Corporate, Weddings',
    description:
      'Airport transfers, corporate transportation, private chauffeur, hotel transfers, weddings, galas and long-distance travel in a black 2025 Lincoln Navigator L.',
    h1: 'Private Luxury SUV Transportation Services',
    body:
      'Airport transfers, corporate transportation, private chauffeur service, hotel transfers, weddings, special events and galas, and long-distance travel. $125 per hour with a 3-hour minimum. Serving Hershey, Harrisburg, Lancaster and Lebanon, Pennsylvania.',
  },
  '/airport-transportation': {
    title: 'Airport Limo to MDT, PHL, JFK, LGA, EWR, BWI & DCA | Everest',
    description:
      'Private airport transportation from Hershey, Harrisburg, Lancaster & Lebanon, PA to Harrisburg (MDT), Philadelphia (PHL), JFK, LaGuardia, Newark, BWI and Reagan National (DCA).',
    h1: 'Airport Transportation from Central Pennsylvania',
    body:
      'Reserve a private black luxury SUV to MDT, PHL, JFK, LGA, EWR, BWI or DCA. Fares are shown before you book.',
  },
  '/service-areas': {
    title: 'Service Areas: Hershey, Harrisburg, Lancaster, Lebanon PA & Beyond',
    description:
      'Limousine service across Hershey, Harrisburg, Lancaster, Lebanon and surrounding Pennsylvania communities, with long-distance trips to NY, NJ, MD and Washington DC.',
    h1: 'Pennsylvania Service Areas and Long-Distance Travel',
    body:
      'Primary service areas include Hershey, Harrisburg, Lancaster, Lebanon, Palmyra, Hummelstown, Annville, Elizabethtown, Lititz and Ephrata, with long-distance transportation to New York, New Jersey, Maryland and Washington DC.',
  },
  '/fleet': {
    title: '2025 Lincoln Navigator L Black Luxury SUV | Everest Executive Limo',
    description:
      'Our black 2025 Lincoln Navigator L seats up to six passengers. $125 per hour, 3-hour minimum. Private luxury SUV transportation in Pennsylvania.',
    h1: '2025 Lincoln Navigator L: Spacious. Stylish. Versatile.',
    body:
      'A black full-size luxury SUV with comfortable seating for up to six passengers, driven by a professional chauffeur.',
  },
  '/booking': {
    title: 'Book a Luxury SUV Ride in Pennsylvania | Everest Executive Limo',
    description:
      'Reserve a private black luxury SUV in minutes. Enter pickup, destination, date and time, review your price, then tap Book My Ride.',
    h1: 'Book Your Ride',
    body: 'Simple booking with clear pricing for airport, corporate, event and long-distance trips.',
  },
  '/quote': {
    title: 'Instant Fare Quote: Airport & Hourly Limo | Everest Executive Limo',
    description:
      'Get an instant fare estimate for airport transfers and hourly chauffeur service in a black luxury SUV. Clear pricing, advance reservations.',
    h1: 'Clear Pricing. Instant Quote.',
    body: 'See your fare before you book. Airport transfers and hourly chauffeur service by advance reservation.',
  },
  '/about': {
    title: 'About Everest Executive Limo LLC | Safe, Professional Chauffeurs',
    description:
      'A professional chauffeur with 10+ years of New York City driving experience, including TLC-licensed work, delivering safe luxury SUV transportation in Pennsylvania.',
    h1: 'About Everest Executive Limo LLC',
    body:
      'Safe, reliable and professional luxury transportation. Our chauffeur brings over 10 years of driving experience in New York City, including experience as a TLC-licensed driver.',
  },
  '/contact': {
    title: 'Contact Everest Executive Limo | Palmyra, PA | (929) 403-7867',
    description:
      "We're here to assist your journey. Call, message or book online for private luxury SUV transportation in Hershey, Harrisburg, Lancaster and Lebanon, PA.",
    h1: "We're Here to Assist Your Journey",
    body: 'Call (929) 403-7867, send a message, or book your ride online.',
  },
  '/passenger-rules': {
    title: 'Passenger Rules & Safety Policies | Everest Executive Limo',
    description:
      'Passenger rules and safety policies for Everest Executive Limo LLC rides, including seat belts, luggage, cancellations, pickups and conduct.',
    h1: 'Passenger Rules & Safety Policies',
    body: 'Our passenger rules keep every ride safe, comfortable and on time.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Everest Executive Limo LLC',
    description: 'How Everest Executive Limo LLC collects, uses and protects your information.',
    h1: 'Privacy Policy',
    body: 'How we collect, use and protect your information.',
  },
  '/terms-and-conditions': {
    title: 'Terms & Conditions | Everest Executive Limo LLC',
    description: 'Booking, payment, cancellation and service terms for Everest Executive Limo LLC.',
    h1: 'Terms & Conditions',
    body: 'Booking, payment, cancellation and service terms.',
  },
};

// Pages that should never be indexed.
export const NOINDEX_PREFIXES = ['/admin', '/receipt', '/trip-complete'];

export const isNoIndex = (pathname) => NOINDEX_PREFIXES.some((p) => pathname.startsWith(p));
