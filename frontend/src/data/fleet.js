// Single source of truth for the vehicles shown on the website.
// Used by the home page fleet section, the Fleet page, Vehicle Detail pages, and the booking form.

export const VEHICLES = [
  {
    id: 'navigator',
    num: '01',
    name: '2025 Lincoln Navigator L',
    category: 'Black Luxury SUV',
    tagline: 'Spacious. Stylish. Versatile.',
    description:
      'Our black 2025 Lincoln Navigator L offers spacious comfort for groups of up to six passengers. Whether you are traveling for business, heading to the airport, or attending a special occasion, enjoy luxury transportation without compromise.',
    longDescription:
      'Designed around the demands of business travelers, executives, and families across Hershey, Harrisburg, Lancaster, and Lebanon, the extended-length 2025 Lincoln Navigator L combines commanding presence with a quiet, second-row captain-chair cabin and generous luggage capacity for interstate and airport travel.',
    image: '/images/custom/navigator-exterior.webp',
    cabinImage: '/images/custom/navigator-cabin.webp',
    imageAlt: 'Black 2025 Lincoln Navigator L luxury SUV for private chauffeur service in Pennsylvania',
    gallery: [
      {
        src: '/images/custom/navigator-exterior.webp',
        label: 'Exterior · Front & Profile',
        alt: 'Black 2025 Lincoln Navigator L parked at dusk in Pennsylvania',
      },
      {
        src: '/images/custom/navigator-cabin.webp',
        label: 'Cabin · Captain Chairs',
        alt: '2025 Lincoln Navigator L quilted black leather second-row cabin',
      },
      {
        src: '/images/custom/navigator-highway.webp',
        label: 'En Route · Highway Comfort',
        alt: '2025 Lincoln Navigator L cruising smoothly on an interstate highway at twilight',
      },
    ],
    passengers: 6,
    luggage: 6,
    rateLabel: '$125/hr · 3-hour minimum',
    bookingPolicy: 'Advance private reservations · 3-hr minimum',
    instantPrice: true,
    bookingValue: '2025 Lincoln Navigator L (Black Luxury SUV)',
    bestFor: ['Airport transfers', 'Corporate travel', 'Hotel transfers', 'Long-distance trips'],
    features: ['Up to 6 passengers', 'Room for 6 bags', 'Quilted leather captain chairs', 'Climate-controlled cabin'],
    pricingNotes: [
      '$125 per hour with a 3-hour minimum reservation ($375 base)',
      'Additional hours billed in 30-minute increments ($62.50 per 30 min)',
      'Travel time to and from the garage is charged per itinerary',
      'Tolls, parking, and applicable fees are additional',
      'Driver gratuity is always optional and collected separately after your trip',
    ],
  },
  {
    id: 'escalade-stretch',
    num: '02',
    name: 'Cadillac Escalade Stretch Limousine',
    category: 'Stretch Limousine',
    tagline: 'Made for weddings and celebrations.',
    description:
      'Our Cadillac Escalade stretch limousine is ideal for weddings, proms, galas and group celebrations. It offers lounge-style seating for up to eight passengers and a memorable arrival.',
    longDescription:
      'Built for formal arrivals, weddings, milestone celebrations, and VIP evenings throughout Central Pennsylvania and the surrounding states, our black Cadillac Escalade stretch limousine pairs an unmistakable elongated silhouette with an enclosed black leather J-lounge cabin and warm brass ambient lighting.',
    image: '/images/custom/escalade-stretch-exterior.webp',
    cabinImage: '/images/custom/escalade-stretch-cabin.webp',
    imageAlt: 'Black Cadillac Escalade stretch limousine for weddings and galas in Pennsylvania',
    gallery: [
      {
        src: '/images/custom/escalade-stretch-exterior.webp',
        label: 'Exterior · Stretch Profile',
        alt: 'Black Cadillac Escalade stretch limousine parked outside a stone estate entrance',
      },
      {
        src: '/images/custom/escalade-stretch-cabin.webp',
        label: 'Cabin · J-Lounge Interior',
        alt: 'Cadillac Escalade stretch limousine black stitched leather J-lounge cabin',
      },
      {
        src: '/images/custom/service-events.webp',
        label: 'Arrivals · Formal Events',
        alt: 'Chauffeur-driven evening gala and wedding limousine arrival',
      },
    ],
    passengers: 8,
    luggage: 6,
    rateLabel: 'Custom quote',
    bookingPolicy: 'Advance private reservations · Quoted per itinerary',
    instantPrice: false,
    bookingValue: 'Cadillac Escalade Stretch Limousine',
    bestFor: ['Weddings', 'Special events & galas', 'Group celebrations', 'Night-out transportation'],
    features: ['Up to 8 passengers', 'Black leather J-lounge seating', 'Warm ambient ceiling lighting', 'Privacy-tinted coach windows'],
    pricingNotes: [
      'Priced per event, wedding, or charter itinerary (custom quote)',
      'Advance private reservations required to confirm vehicle availability',
      'Tolls, venue parking, and applicable fees are itemized separately',
      'Driver gratuity is always optional and collected separately after your trip',
    ],
  },
];

export const getVehicle = (id) => VEHICLES.find((v) => v.id === id) || VEHICLES[0];
