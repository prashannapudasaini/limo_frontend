import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getServices } from '../../services/api';

const defaultServices = [
  {
    title: 'Airport Transfers',
    subtitle: 'Reliable private transportation to MDT, PHL, JFK, LGA, EWR, BWI, DCA.',
    image: '/images/custom/service-airport.webp',
    path: '/airport-transportation'
  },
  {
    title: 'Corporate Transportation',
    subtitle: 'Executive travel for Hershey, Harrisburg, Lancaster, Lebanon & Northeast corridor.',
    image: '/images/custom/service-corporate.webp',
    path: '/services'
  },
  {
    title: 'Private Chauffeur Service',
    subtitle: 'Dedicated hourly 2025 Lincoln Navigator L at $125/hr (3-hr minimum).',
    image: '/images/custom/fleet-suv.webp',
    path: '/services'
  },
  {
    title: 'Long-Distance Travel',
    subtitle: 'Private PA to NY, NJ, MD, DC intercity ground transportation.',
    image: '/images/custom/fleet-suv.webp',
    path: '/services'
  }
];

const ServicesPreview = () => {
  const [servicesList, setServicesList] = useState(defaultServices);

  useEffect(() => {
    getServices()
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const activeOnly = data.filter(s => s.is_active !== false);
          if (activeOnly.length > 0) {
            setServicesList(activeOnly.slice(0, 4).map(s => ({
              title: s.title,
              subtitle: s.description ? s.description.slice(0, 60) + '...' : 'Executive chauffeur transportation.',
              image: s.image ? s.image.replace('.jpg', '.webp') : '/images/custom/service-corporate.webp',
              path: s.slug === 'airport-transfers' ? '/airport-transportation' : '/services'
            })));
          }
        }
      })
      .catch(err => console.warn('Could not load services preview:', err));
  }, []);
  return (
    <section 
      id="services-section" 
      className="py-20 md:py-28 bg-[#0B0B0C] text-white border-t border-[#1F1F24] content-visibility-auto"
      aria-label="Executive Chauffeur and Luxury Ground Transportation Services"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header: 2-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-7">
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A46D] block mb-3">
              PRIVATE LUXURY SUV TRANSPORTATION
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white leading-[1.12]">
              Professional Chauffeur Service<br />
              <span className="italic font-serif text-[#C5A46D]">for Airport, Corporate & Long-Distance Travel</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-5">
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal lg:text-right max-w-md">
              Advance reservations in our black 2025 Lincoln Navigator L for airport transfers, corporate meetings, and private long-distance travel across PA, NY, NJ, MD & DC.
            </p>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1D1D20] hover:bg-[#252528] border border-[#C5A46D]/40 text-[#C5A46D] hover:text-[#D5B982] text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-luxury active:scale-95"
            >
              <span>View All 7 Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 4 Service Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesList.map((service, idx) => (
            <Link
              key={idx}
              to={service.path}
              className="group bg-[#151517] text-white rounded-2xl overflow-hidden border border-[#242428] hover:border-[#C5A46D]/60 transition-all duration-300 flex flex-col justify-between shadow-2xl hover:-translate-y-1.5 gpu-accelerate"
            >
              <div>
                {/* Card Image with WebP & Async Decoding */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-black/50">
                  <img
                    src={service.image}
                    alt={`${service.title} - Everest Executive Limousine`}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                    loading="lazy"
                    decoding="async"
                    width="400"
                    height="208"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151517] via-transparent to-transparent opacity-90" />
                </div>

                {/* Card Text & Circular Arrow */}
                <div className="p-5 flex items-end justify-between gap-3">
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-[#C5A46D] transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      {service.subtitle}
                    </p>
                  </div>

                  <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white shrink-0 group-hover:border-[#C5A46D] group-hover:bg-[#C5A46D] group-hover:text-[#0B0B0C] transition-all">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
