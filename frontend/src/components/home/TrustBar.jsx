import React from 'react';
import { ShieldCheck, Car, Plane, MapPin } from 'lucide-react';

const trustItems = [
  {
    icon: ShieldCheck,
    title: "Professional Chauffeurs",
    desc: "Courteous, experienced, discreet"
  },
  {
    icon: Car,
    title: "2025 Lincoln Navigator L",
    desc: "Black Luxury SUV • Up to 6 passengers"
  },
  {
    icon: Plane,
    title: "Airport Transfers",
    desc: "MDT, PHL, JFK, LGA, EWR, BWI, DCA"
  },
  {
    icon: MapPin,
    title: "PA & Northeast Corridor",
    desc: "Hershey, Harrisburg, Lancaster, Lebanon + NY, NJ, MD, DC"
  }
];

const TrustBar = () => {
  return (
    <section className="bg-[#0B0B0C] border-y border-[#1E1E22] py-8 sm:py-10 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 4 Feature Values with Gold Line Icons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 pt-2">
          {trustItems.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className="flex items-start gap-4 p-2 rounded-xl group"
              >
                <div className="text-[#C5A46D] shrink-0 mt-0.5">
                  <IconComp className="w-6 h-6 stroke-[1.5]" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#A7A5A0] mt-0.5 leading-snug">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
