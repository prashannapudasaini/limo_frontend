import React from 'react';
import { ShieldCheck, UserCheck, Lock, Radio, Award, Sparkles } from 'lucide-react';

const standards = [
  {
    icon: ShieldCheck,
    title: "10-Point Criminal & Background Vetting",
    description: "Every chauffeur undergoes annual multi-state criminal record checks, motor vehicle background verification, and random drug screening."
  },
  {
    icon: Lock,
    title: "Strict Non-Disclosure Agreements (NDA)",
    description: "Complete executive confidentiality. All chauffeurs are bound by legally enforceable NDAs to protect your conversations, privacy, and itineraries."
  },
  {
    icon: UserCheck,
    title: "Executive Chauffeur Dress Protocol",
    description: "Uncompromising professional presentation: bespoke dark suit, pressed white dress shirt, dark silk tie, and white-glove luggage assistance."
  },
  {
    icon: Radio,
    title: "FlightAware® Radar Automated Staging",
    description: "Our dispatch tracking stages your chauffeur curbside or at baggage claim 15 minutes before touchdown, whether your flight is early or delayed."
  },
  {
    icon: Sparkles,
    title: "Pristine Detailing & Vehicle Sanitization",
    description: "Every vehicle is hand-washed, detailed, and sanitized before each charter, stocked with chilled Fiji® water, device fast-chargers, and Wi-Fi."
  },
  {
    icon: Award,
    title: "PA PUC & USDOT Compliant Passenger Carrier",
    description: "Fully licensed, insured, and certified for executive passenger transport throughout Pennsylvania, New York, New Jersey, and Washington D.C."
  }
];

const ChauffeurStandardsSection = ({ className = '' }) => {
  return (
    <section className={`py-16 md:py-24 bg-[#0E0E11] border-y border-[#202026] text-white ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1A22] border border-[#C5A46D]/30 text-[#C5A46D] text-[10px] uppercase tracking-[0.25em] font-semibold mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>The Everest Standard of Discretion</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white mb-4">
            Security, Discretion & Chauffeur Protocol
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-normal">
            For high-profile executives, private aviation passengers, and discerning families, trust and discretion are paramount. Here is what you can expect on every single mile.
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
