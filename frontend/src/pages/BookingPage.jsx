import React from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHero from '../components/common/PageHero';
import MultiStepBookingForm from '../components/booking/MultiStepBookingForm';
import { Phone, MapPin, CheckCircle2 } from 'lucide-react';

const BookingPage = () => {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  return (
    <div className="bg-luxury-bg text-white">
      <PageHero
        eyebrow="RESERVATION & BOOKING"
        title="Book Your Ride."
        subtitle="Simple booking, transparent pricing, and private 2025 Lincoln Navigator L transportation for up to 6 passengers."
        breadcrumb={[{ name: "Booking" }]}
        backgroundImage="/images/custom/fleet-suv.webp"
      />

      <section className="py-16 md:py-24 bg-[#0B0B0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Multi-Step Booking Form */}
            <div className="lg:col-span-8">
              <MultiStepBookingForm preselectedService={preselectedService} />
            </div>

            {/* Reassurance & Direct Dispatch Assistance */}
            <div className="lg:col-span-4 space-y-6">
              {/* Direct Assistance Card */}
              <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-6 shadow-luxury">
                <span className="text-[10px] uppercase tracking-widest font-semibold text-luxury-gold block mb-2">
                  DIRECT ASSISTANCE
                </span>
                <h3 className="font-serif text-xl font-normal text-white mb-2">
                  Need Assistance Booking?
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-6 font-normal">
                  For airport transfers, hourly charters ($125/hr, 3-hr minimum), or long-distance trips, call or WhatsApp us directly.
                </p>

                <a
                  href="tel:+19294037867"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-luxury-gold text-luxury-bg font-semibold text-xs tracking-wider uppercase hover:bg-luxury-goldHover transition-colors shadow-luxury-gold"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call (929) 403-7867</span>
                </a>
              </div>

              {/* Executive Commitments */}
              <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-6 shadow-luxury space-y-4">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-white">
                  Service Standards
                </h4>

                <div className="space-y-3.5 text-xs">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                    <p className="text-zinc-400 leading-normal">
                      <strong className="text-white">Professional Chauffeurs:</strong> Experienced, discreet drivers in formal executive attire.
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                    <p className="text-zinc-400 leading-normal">
                      <strong className="text-white">Advance Reservations:</strong> Book ahead for scheduled airport pickups, corporate travel, and special occasions.
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                    <p className="text-zinc-400 leading-normal">
                      <strong className="text-white">Transparent Pricing:</strong> $125/hr with 3-hour minimum. Additional time billed in 30-min increments.
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                    <p className="text-zinc-400 leading-normal">
                      <strong className="text-white">Optional Gratuity:</strong> Driver gratuity is always optional, never automatic.
                    </p>
                  </div>
                </div>
              </div>

              {/* Service Areas Summary */}
              <div className="bg-luxury-card border border-luxury-border rounded-xl p-5 text-xs text-zinc-400 space-y-2">
                <div className="flex items-center gap-2 text-luxury-gold font-semibold uppercase tracking-wider text-[11px]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Primary Service Areas</span>
                </div>
                <p className="leading-relaxed">
                  Hershey, Harrisburg, Lancaster, Lebanon, PA — Long-distance to NY, NJ, MD & Washington D.C.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookingPage;
