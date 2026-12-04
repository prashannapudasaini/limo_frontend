import React from 'react';
import { Phone, Radio, Shield, Plane } from 'lucide-react';

const LiveDispatchTicker = () => {
  return (
    <div className="bg-[#09090B] border-b border-[#202028] text-zinc-300 text-[10px] sm:text-[11px] py-1.5 px-3 sm:px-6 relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Operational Status */}
        <div className="flex items-center gap-2 overflow-hidden">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-semibold text-white tracking-wider uppercase truncate">
            Palmyra, PA • Private Luxury SUV
          </span>
          <span className="text-zinc-600 hidden md:inline">•</span>
          <span className="text-zinc-400 hidden md:inline truncate">
            2025 Lincoln Navigator L • Serving Hershey, Harrisburg, Lancaster, Lebanon &amp; Airports (MDT • PHL • JFK • LGA • EWR • BWI • DCA)
          </span>
        </div>

        {/* Right: Direct Phone Line */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-zinc-500 hidden sm:inline">Reservations:</span>
          <a
            href="tel:+19294037867"
            className="flex items-center gap-1.5 font-bold text-[#C5A46D] hover:text-[#D5B982] transition-colors"
          >
            <Phone className="w-3 h-3 text-[#C5A46D]" />
            <span>(929) 403-7867</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default LiveDispatchTicker;
