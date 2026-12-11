// Single source of truth for page-level SEO. Imported by the React app (useSeo)
// and by scripts/seo-shells.mjs, which writes a static HTML shell per route after
// the build so crawlers and link previews see real titles and copy without JS.
export const SITE_NAME = 'Everest Executive Limo LLC';
export const DEFAULT_IMAGE = '/images/custom/navigator-exterior.webp';

export const ROUTES = {
  '/': {
    title: 'Limousine Service in Hershey & Harrisburg, PA | Everest Executive Limo',
    description:
      'Limo and private car service in Hershey, Harrisburg, Lancaster & Lebanon, PA. Luxury SUV and stretch limousine, airport transfers to MDT, PHL, JFK, LGA, EWR, BWI & DCA.',
    h1: 'Private Luxury SUV Limousine Service in Central Pennsylvania',
    body:
      'Everest Executive Limo LLC provides private black luxury SUV and stretch limousine transportation with a professional chauffeur. Airport transfers to MDT, PHL, JFK, LGA, EWR, BWI and DCA, corporate travel, weddings, events and long-distance trips between Pennsylvania, New York, New Jersey, Maryland and Washington DC. Advance booking and clear pricing.',
  },
  '/services': {
    title: 'Chauffeur & Limo Services in PA | Airport, Corporate, Weddings',
    description:
      'Airport transfers, corporate car service, private chauffeur, hotel transfers, wedding limo, galas and long-distance travel in Hershey, Harrisburg, Lancaster & Lebanon, PA.',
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
    title: 'Our Fleet: Lincoln Navigator L & Escalade Stretch Limo | Everest',
    description:
      'Black 2025 Lincoln Navigator L for up to 6 passengers ($125/hr, 3-hour minimum) and a Cadillac Escalade stretch limousine for weddings and events in Pennsylvania.',
    h1: 'Luxury Vehicles for Every Trip',
    body:
      'A black 2025 Lincoln Navigator L for up to six passengers and a Cadillac Escalade stretch limousine for up to eight, driven by a professional chauffeur.',
  },
  '/fleet/navigator': {
    title: '2025 Lincoln Navigator L | Black Luxury SUV | Everest Executive Limo',
    description:
      'Reserve our black 2025 Lincoln Navigator L in Hershey, Harrisburg, Lancaster & Lebanon, PA. Up to 6 passengers, $125/hr with 3-hour minimum.',
    h1: '2025 Lincoln Navigator L — Black Luxury SUV',
    body:
      'Spacious. Stylish. Versatile. Book our black 2025 Lincoln Navigator L for airport transfers, business travel, and long-distance trips across PA, NY, NJ, MD and DC.',
  },
  '/fleet/escalade-stretch': {
    title: 'Cadillac Escalade Stretch Limousine | Weddings & Events | Everest',
    description:
      'Book our black Cadillac Escalade stretch limousine for up to 8 passengers for weddings, proms, and galas across Central Pennsylvania.',
    h1: 'Cadillac Escalade Stretch Limousine',
    body:
      'Elongated black Cadillac Escalade stretch limousine with leather J-lounge cabin seating up to eight guests for weddings and milestone occasions.',
  },
  '/booking': {
    title: 'Book a Luxury SUV Ride in Pennsylvania | Everest Executive Limo',
    description:
      'Book a private luxury SUV or stretch limo online in minutes. Enter pickup, destination, date and time, review your price, then tap Book My Ride.',
    h1: 'Book Your Luxury Ride Online',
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
export const NOINDEX_PREFIXES = ['/admin', '/receipt', '/trip-complete', '/account', '/pay', '/login', '/register', '/verify-email', '/forgot-password', '/reset-password'];

export const isNoIndex = (pathname) => NOINDEX_PREFIXES.some((p) => pathname.startsWith(p));
