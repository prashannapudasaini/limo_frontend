import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

const services = [
  {
    id: 'airport',
    num: '01',
    serviceParam: 'Airport Transportation',
    title: 'Airport Transfers',
    image: '/images/custom/service-airport.webp',
    alt: 'Private black SUV airport transfer staged near terminal',
    description:
      'Private door-to-terminal transportation serving MDT, PHL, JFK, LGA, EWR, BWI, and DCA. Booked in advance with your flat fare shown up front.',
    highlights: [
      'Direct service to 7 Northeast airports',
      'Flight details captured at reservation',
      'Luggage loading from door to terminal',
      'Up to 6 passengers in the Navigator L',
    ],
  },
  {
    id: 'corporate',
    num: '02',
    serviceParam: 'Corporate & Executive Travel',
    title: 'Corporate Transportation',
    image: '/images/custom/service-corporate.webp',
    alt: 'Executive stepping into black chauffeur-driven SUV',
    description:
      'Quiet, punctual travel across Hershey, Harrisburg, Lancaster, Lebanon, and regional financial hubs for meetings, conferences, and client visits.',
    highlights: [
      'Quiet cabin prepared for calls and work',
      'Advance scheduling with fixed timing',
      'Discreet, formally attired chauffeur',
      'Receipt and itemized billing available',
    ],
  },
  {
    id: 'chauffeur',
    num: '03',
    serviceParam: 'Private Hourly Chauffeur',
    title: 'Private Chauffeur Service',
    image: '/images/custom/navigator-cabin.webp',
    alt: '2025 Lincoln Navigator L black leather captain-chair interior',
    description:
      'As-directed hourly travel at $125/hr with a 3-hour minimum. Additional time is billed in 30-minute increments ($62.50), with garage travel, tolls, and parking itemized.',
    highlights: [
      '$125/hr with 3-hour minimum ($375)',
      'Additional time in 30-minute increments',
      'Flexible itinerary with planned stops',
      'Optional post-trip driver gratuity',
    ],
  },
  {
    id: 'hotel',
    num: '04',
    serviceParam: 'Corporate & Executive Travel',
    title: 'Hotel Transfers',
    image: '/images/custom/navigator-exterior.webp',
    alt: 'Black 2025 Lincoln Navigator L outside resort entrance',
    description:
      'Direct private transfers between premier resorts and hotels—including The Hotel Hershey—and regional offices or airport terminals.',
    highlights: [
      'Hershey, Harrisburg & Lancaster resorts',
      'Lobby-to-curb luggage assistance',
      'Point-to-point hotel and airport links',
      'Confirmed pricing before pickup',
    ],
  },
  {
    id: 'weddings',
    num: '05',
    serviceParam: 'Special Events Transportation',
    title: 'Weddings',
    image: '/images/custom/escalade-stretch-exterior.webp',
    alt: 'Black Cadillac Escalade stretch limousine parked outside estate entrance',
    description:
      'Composed, formal transportation for couples, wedding parties, and family guests, with either the 2025 Lincoln Navigator L or Cadillac Escalade Stretch Limousine.',
    highlights: [
      'Up to 6 in SUV or 8 in Stretch Limousine',
      'Formal chauffeur attire on schedule',
      'Ceremony, portrait & reception timing',
      'Coordinated advance itinerary',
    ],
  },
  {
    id: 'events',
    num: '06',
    serviceParam: 'Special Events Transportation',
    title: 'Special Events & Galas',
    image: '/images/custom/escalade-stretch-cabin.webp',
    alt: 'Cadillac Escalade stretch limousine stitched leather J-lounge cabin',
    description:
      'Private door-to-door transportation for galas, concerts, and sporting evenings across Central Pennsylvania, Philadelphia, New York, New Jersey, and Washington, D.C.',
    highlights: [
      'Direct venue drop-off and pickup',
      'Zero venue parking or rideshare delays',
      'Privacy glass & climate-controlled cabin',
      'Scheduled return pickup window',
    ],
  },
  {
    id: 'long-distance',
    num: '07',
    serviceParam: 'Corporate & Executive Travel',
    title: 'Long-Distance Travel',
    image: '/images/custom/navigator-highway.webp',
    alt: 'Black 2025 Lincoln Navigator L cruising on a twilight highway',
    description:
      'Non-stop intercity travel connecting Hershey, Harrisburg, Lancaster, and Lebanon with destinations across New York, New Jersey, Maryland, and Washington, D.C.',
    highlights: [
      'Direct PA ↔ NY, NJ, MD & Washington, D.C.',
      'No train transfers or terminal queues',
      'Spacious seating & luggage room for 6',
      'Itemized fare shown before booking',
    ],
  },
];

const ServicesPreview = () => {
  const [activeId, setActiveId] = useState(services[0].id);
  const activeService = services.find((s) => s.id === activeId) || services[0];

  return (
    <section
      id="services"
      className="py-8 md:py-10 bg-[#F7F4EE] text-[#141413] border-t border-black/10"
      aria-label="Executive Transportation Services"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end mb-6 md:mb-8">
          <div className="lg:col-span-7">
            <span className="block text-xs font-medium tracking-[0.14em] uppercase text-[#8C6D3B] mb-2">
              Our services
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#141413] leading-[1.12]">
              Private ground travel, arranged in advance
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-3">
            <p className="text-sm text-[#57534E] leading-relaxed lg:text-right max-w-md">
              Seven dedicated ways we serve Central Pennsylvania and the Northeast corridor with advance reservations and clear pricing.
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#8C6D3B] hover:text-[#141413] transition-colors"
            >
              <span>All 7 services</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        </div>

        {/* Asymmetric 12-Column Interactive Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Hairline Service Selector */}
          <div className="lg:col-span-5 border-t border-black/10 divide-y divide-black/10 flex flex-col justify-between">
            {services.map((service) => {
              const isActive = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  className={`w-full text-left px-4 py-3.5 transition-colors flex items-center justify-between gap-4 border-l-2 ${
                    isActive
                      ? 'bg-white border-l-[#8C6D3B] text-[#141413]'
                      : 'border-l-transparent text-[#57534E] hover:bg-white/60 hover:text-[#141413]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-xs tabular-nums shrink-0 ${
                        isActive ? 'text-[#8C6D3B] font-semibold' : 'text-[#8C877E]'
                      }`}
                    >
                      {service.num}
                    </span>
                    <span
                      className={`text-sm sm:text-[15px] truncate ${
                        isActive ? 'font-semibold text-[#141413]' : 'font-normal'
                      }`}
                    >
                      {service.title}
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-opacity ${
                      isActive ? 'text-[#8C6D3B] opacity-100' : 'opacity-30'
                    }`}
                    strokeWidth={1.6}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Crisp White Detail Panel */}
          <div className="lg:col-span-7 bg-white border border-[#E5DFD3] rounded-xl overflow-hidden flex flex-col">
            <div className="relative aspect-[16/9] bg-[#141416] overflow-hidden">
              <img
                src={activeService.image}
                alt={activeService.alt}
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
            </div>

            <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs tabular-nums text-[#8C6D3B] font-medium">
                    {activeService.num} / 07
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#141413] leading-tight">
                  {activeService.title}
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {activeService.description}
                </p>
              </div>

              {/* 2x2 Included Standards */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-4 border-t border-black/10">
                {activeService.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#3F3D39]">
                    <Check className="w-4 h-4 text-[#8C6D3B] shrink-0 mt-0.5" strokeWidth={1.75} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Actions */}
              <div className="pt-4 border-t border-black/10 flex flex-wrap items-center gap-4">
                <Link
                  to={`/booking?service=${encodeURIComponent(activeService.serviceParam)}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#141413] hover:bg-[#292826] text-[#FAF8F4] text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <span>Book this service</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </Link>
                <Link
                  to="/quote"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#8C6D3B] hover:text-[#141413] transition-colors"
                >
                  <span>Get a quote</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
