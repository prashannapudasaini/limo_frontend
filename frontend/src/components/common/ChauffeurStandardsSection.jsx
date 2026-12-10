import React from 'react';
import { ShieldCheck, UserCheck, Lock, Radio, Award, Sparkles } from 'lucide-react';

const standards = [
  {
    icon: UserCheck,
    title: 'Experienced Professional Chauffeur',
    description: 'Over 10 years of driving in New York City, including work as a TLC-licensed driver and with limousine and chauffeur companies.'
  },
  {
    icon: ShieldCheck,
    title: 'Safety Comes First',
    description: 'Careful, defensive driving, seat belts for every passenger and a route planned before pickup. Your safety and comfort are our top priorities.'
  },
  {
    icon: Lock,
    title: 'Private Rides Only',
    description: 'Every trip is a private reservation. You never share the vehicle with strangers, and your travel details stay between you and us.'
  },
  {
    icon: Radio,
    title: 'Airport Pickups Planned Ahead',
    description: 'Share your airline and flight number when you book. Your chauffeur plans to arrive early and confirms the pickup point with you by phone.'
  },
  {
    icon: Sparkles,
    title: 'Clean, Smoke-Free Vehicle',
    description: 'The vehicle is cleaned before every trip and is always smoke-free and vape-free, so the cabin is fresh and comfortable.'
  },
  {
    icon: Award,
    title: 'Clear Pricing, No Surprises',
    description: 'You see the fare before you confirm. Tolls, parking and garage travel time are listed separately, and gratuity is always your choice.'
  }
];

const ChauffeurStandardsSection = ({ className = '' }) => {
  return (
    <section className={`py-8 md:py-12 bg-[#0E0E11] border-y border-[#202026] text-white ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1A22] border border-[#C5A46D]/30 text-[#C5A46D] text-[10px] uppercase tracking-[0.25em] font-semibold mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>The Everest Standard</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white mb-4">
            What to Expect on Every Ride
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-normal">
            Safe, reliable and professional private transportation in Central Pennsylvania and beyond. Here is what every passenger can count on.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {standards.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-[#141418] border border-[#24242C] rounded-2xl p-6 sm:p-7 hover:border-[#C5A46D]/50 transition-all duration-300 shadow-xl group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#1D1D24] border border-[#C5A46D]/40 text-[#C5A46D] flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-[#C5A46D] group-hover:text-[#0B0B0C] transition-all">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-normal text-white mb-2 group-hover:text-[#C5A46D] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ChauffeurStandardsSection;
