// Single source of truth for the vehicles shown on the website.
// Used by the home page fleet section, the Fleet page and the booking form.
// Images: replace the files in /public/images/custom with real photos of each vehicle
// (keep the same file names) and every page updates.

export const VEHICLES = [
  {
    id: 'navigator',
    name: '2025 Lincoln Navigator L',
    category: 'Black Luxury SUV',
    tagline: 'Spacious. Stylish. Versatile.',
    description:
      'Our black 2025 Lincoln Navigator L offers spacious comfort for groups of up to six passengers. Whether you are traveling for business, heading to the airport, or attending a special occasion, enjoy luxury transportation without compromise.',
    image: '/images/custom/fleet-suv.webp',
    imageAlt: 'Black luxury SUV for private chauffeur service in Hershey and Harrisburg, PA',
    passengers: 6,
    luggage: 6,
    rateLabel: '$125/hr · 3-hour minimum',
    instantPrice: true,
    bookingValue: '2025 Lincoln Navigator L (Black Luxury SUV)',
    bestFor: ['Airport transfers', 'Corporate travel', 'Hotel transfers', 'Long-distance trips'],
    features: ['Up to 6 passengers', 'Room for 6 bags', 'Leather seating', 'Climate-controlled cabin'],
  },
  {
    id: 'escalade-stretch',
    name: 'Cadillac Escalade Stretch Limousine',
    category: 'Stretch Limousine',
    tagline: 'Made for weddings and celebrations.',
    description:
      'Our Cadillac Escalade stretch limousine is ideal for weddings, proms, galas and group celebrations. It offers lounge-style seating for up to eight passengers and a memorable arrival.',
    image: '/images/custom/fleet-escalade-front.webp',
    imageAlt: 'Cadillac Escalade stretch limousine for weddings and special events in Pennsylvania',
    passengers: 8,
    luggage: 6,
    rateLabel: 'Custom quote',
    instantPrice: false,
    bookingValue: 'Cadillac Escalade Stretch Limousine',
    bestFor: ['Weddings', 'Special events & galas', 'Group celebrations', 'Night-out transportation'],
    features: ['Up to 8 passengers', 'Lounge-style seating', 'Climate-controlled cabin', 'Priced per event'],
  },
];

export const getVehicle = (id) => VEHICLES.find((v) => v.id === id) || VEHICLES[0];
