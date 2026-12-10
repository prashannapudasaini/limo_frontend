import React from 'react';

const standards = [
  {
    num: '01',
    stat: '10+ yrs NYC',
    title: 'Experienced Chauffeur',
    description:
      'TLC-experienced New York and Pennsylvania chauffeur with over a decade of commercial driving focused on safety and discretion.',
  },
  {
    num: '02',
    stat: '2 Dedicated Vehicles',
    title: 'Lincoln Navigator L & Escalade Stretch',
    description:
      'Travel in our black 2025 Lincoln Navigator L (up to 6 guests) or our Cadillac Escalade Stretch Limousine for groups and events.',
  },
  {
    num: '03',
    stat: '7 Airports',
    title: 'Airport Pickups & Drop-offs',
    description:
      'Scheduled pickups and drop-offs at MDT, PHL, JFK, LGA, EWR, BWI, and DCA with flight details recorded at booking.',
  },
  {
    num: '04',
    stat: 'PA, NY, NJ, MD & DC',
    title: 'Regional & Long-Distance Coverage',
    description:
      'Based in Palmyra, serving Hershey, Harrisburg, Lancaster, Lebanon, and direct interstate routes across the Northeast.',
  },
  {
    num: '05',
    stat: 'Advance Only',
    title: 'Private Reservations',
    description:
      'Every trip is scheduled in advance so your vehicle, timing, and chauffeur briefing are confirmed before departure.',
  },
  {
    num: '06',
    stat: 'Itemized Fare',
    title: 'Transparent Pricing & Optional Gratuity',
    description:
      '$125/hr with a 3-hour minimum and 30-minute increments. Garage travel, tolls, and parking are itemized separately; gratuity is optional.',
  },
];

const WhyChooseUs = () => {
  return (
    <section
      className="py-8 md:py-10 bg-[#F7F4EE] text-[#141413] border-t border-black/10"
      aria-label="Why Choose Everest Executive"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Editorial Lead + Framed Cabin Photo */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="block text-xs font-medium tracking-[0.14em] uppercase text-[#8C6D3B] mb-2">
                Why choose Everest Executive
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#141413] leading-[1.12] mb-3">
                Built on punctuality, discretion, and clear pricing
              </h2>
              <p className="text-sm text-[#57534E] leading-relaxed">
                We keep operations personal and dependable—two well-maintained vehicles, advance reservations, and straightforward terms from quote to receipt.
              </p>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#E5DFD3] bg-[#141416]">
              <img
                src="/images/custom/why-passenger.webp"
                alt="Passenger relaxing inside black luxury SUV rear leather cabin"
                className="w-full aspect-[16/9] object-cover object-center"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column: Clean 2-Column Numbered Standards Ledger */}
          <div className="lg:col-span-7 border-t border-black/10 grid grid-cols-1 sm:grid-cols-2">
            {standards.map((item, idx) => (
              <article
                key={item.num}
                className={`py-5 border-b border-black/10 ${
                  idx % 2 === 0 ? 'sm:pr-6 sm:border-r sm:border-black/10' : 'sm:pl-6'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs tabular-nums text-[#8C6D3B] font-medium">
                    {item.num}
                  </span>
                  <span className="text-[11px] font-medium tabular-nums text-[#6E6D68]">
                    {item.stat}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-normal text-[#141413] leading-snug mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#57534E] leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
