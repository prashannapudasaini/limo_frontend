import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, Phone, Car, Plane, MessageSquareText } from 'lucide-react';

const MobileVipDock = () => {
  const location = useLocation();
  const isBooking = location.pathname === '/book-now' || location.pathname === '/booking' || location.pathname === '/quote';

  return (
    <nav
      aria-label="Mobile VIP Navigation Dock"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B0B0C]/95 backdrop-blur-2xl border-t border-[#26262D] px-2 py-2 shadow-[0_-8px_25px_rgba(0,0,0,0.8)] pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {/* 1. Fleet */}
        <Link
          to="/fleet"
          className="flex flex-col items-center justify-center p-1.5 text-zinc-400 hover:text-white transition-colors"
        >
          <Car className="w-4 h-4 mb-1 text-zinc-300" />
          <span className="text-[10px] tracking-wider uppercase font-medium">Fleet</span>
        </Link>

        {/* 2. Airports */}
        <Link
          to="/airport-transportation"
          className="flex flex-col items-center justify-center p-1.5 text-zinc-400 hover:text-white transition-colors"
        >
          <Plane className="w-4 h-4 mb-1 text-zinc-300" />
          <span className="text-[10px] tracking-wider uppercase font-medium">Airports</span>
        </Link>

        {/* 3. Primary Booking CTA (Center Prominent) */}
        <Link
          to="/book-now"
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-semibold text-xs tracking-wider uppercase shadow-luxury-gold transition-all active:scale-95 ${
            isBooking
              ? 'bg-white text-black font-bold ring-2 ring-[#C5A46D]'
              : 'bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C]'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Book Ride</span>
        </Link>

        {/* 4. 24/7 Call Dispatch */}
        <a
          href="tel:+17175550199"
          className="flex flex-col items-center justify-center p-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          <div className="relative">
            <Phone className="w-4 h-4 mb-1" />
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
          </div>
          <span className="text-[10px] tracking-wider uppercase font-medium">24/7 Call</span>
        </a>

        {/* 5. Contact */}
        <Link
          to="/contact"
          className="flex flex-col items-center justify-center p-1.5 text-zinc-400 hover:text-white transition-colors"
        >
          <MessageSquareText className="w-4 h-4 mb-1 text-zinc-300" />
          <span className="text-[10px] tracking-wider uppercase font-medium">Contact</span>
        </Link>
      </div>
    </nav>
  );
};

export default MobileVipDock;
