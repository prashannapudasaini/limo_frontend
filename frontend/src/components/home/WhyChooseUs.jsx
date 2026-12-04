import React from 'react';
import { Armchair, UserCheck, Plane, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'Private Luxury SUV',
    description: '2025 Lincoln Navigator L — black, spacious, up to 6 passengers with luggage.'
  },
  {
    icon: UserCheck,
    title: 'Professional Chauffeurs',
    description: 'Experienced, discreet chauffeurs in formal executive attire.'
  },
  {
    icon: Plane,
    title: 'Airport Transfers',
    description: 'MDT, PHL, JFK, LGA, EWR, BWI, DCA — advance reservations with clear pricing.'
  },
  {
    icon: Armchair,
    title: 'Corporate & Long-Distance',
    description: 'Serving Hershey, Harrisburg, Lancaster, Lebanon & Northeast corridor (PA, NY, NJ, MD, DC).'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 md:py-28 bg-[#151517] text-white border-y border-[#242428] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Eyebrow, Heading, Description, 2x2 Feature Grid */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A46D] block mb-3">
                WHY CHOOSE EVEREST EXECUTIVE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white leading-[1.12]">
                Private Luxury Transportation<br />
                <span className="italic font-serif text-[#C5A46D]">Built on Trust & Professionalism</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-normal max-w-xl">
              Everest Executive Limo LLC provides professional, reliable, safe, and comfortable private transportation in our black 2025 Lincoln Navigator L for up to 6 passengers across Pennsylvania and the Northeast.
            </p>

            {/* 2x2 Circular Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {features.map((feat, idx) => {
                const IconComp = feat.icon;
                return (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-[#1D1D20] border border-[#2A2A2E] hover:border-[#C5A46D]/40 transition-colors">
                    <div className="w-11 h-11 rounded-full border border-[#C5A46D] bg-[#C5A46D]/15 flex items-center justify-center text-[#C5A46D] shrink-0">
                      <IconComp className="w-5 h-5 stroke-[1.6]" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-white leading-tight">
                        {feat.title}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Passenger in Executive Leather Rear Cabin (WebP & GPU Accelerated) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#2A2A2E] bg-zinc-900 group gpu-accelerate">
              <img
                src="/images/custom/why-passenger.webp"
                alt="Executive VIP passenger relaxing in luxury leather rear cabin - Everest Executive Limousine"
                className="w-full h-[400px] sm:h-[480px] lg:h-[520px] object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                loading="lazy"
                decoding="async"
                width="600"
                height="520"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-black/80 backdrop-blur-md border border-white/10">
                <span className="text-[10px] uppercase tracking-widest text-[#C5A46D] font-bold block mb-1">
                  FIRST-CLASS EXECUTIVE CABIN
                </span>
                <p className="text-xs text-zinc-300">
                  Quiet acoustic isolation, Nappa leather seating, complimentary bottled water, and USB-C laptop power.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
