import React from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHero from '../components/common/PageHero';
import MultiStepBookingForm from '../components/booking/MultiStepBookingForm';
import { Phone, Clock, CheckCircle2 } from 'lucide-react';

const BookingPage = () => {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  return (
    <div className="bg-luxury-bg text-white">
      <PageHero
        eyebrow="RESERVATION & DISPATCH BOOKING"
        title="Reserve Your Chauffeur."
        subtitle="Guaranteed flat rates, immaculate luxury vehicles, and 24/7 proactive flight radar tracking."
        breadcrumb={[{ name: "Booking" }]}
        backgroundImage="/images/custom/hero-jet-limo.webp"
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
              {/* Direct 24/7 Dispatch Card */}
              <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-6 shadow-luxury">
                <span className="text-[10px] uppercase tracking-widest font-semibold text-luxury-gold block mb-2">
                  24/7 ACTIVE DISPATCH
                </span>
                <h3 className="font-serif text-xl font-normal text-white mb-2">
                  Immediate Chauffeur Needed?
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-6 font-normal">
                  For last-minute airport transfers or trips within the next 4-6 hours, call our executive dispatch desk directly for immediate confirmation.
                </p>

                <a
                  href="tel:+17175550199"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-luxury-gold text-luxury-bg font-semibold text-xs tracking-wider uppercase hover:bg-luxury-goldHover transition-colors shadow-luxury-gold"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call (717) 555-0199</span>
                </a>
              </div>

              {/* Executive Commitments */}
              <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-6 shadow-luxury space-y-4">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-white">
                  Executive Travel Guarantees
                </h4>

                <div className="space-y-3.5 text-xs">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                    <p className="text-zinc-400 leading-normal">
                      <strong className="text-white">FlightAware Tracking:</strong> Chauffeur adjusts staging automatically based on real-time flight telemetry.
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                    <p className="text-zinc-400 leading-normal">
                      <strong className="text-white">45-Minute Grace Period:</strong> Complimentary wait time for all commercial domestic & international arrivals.
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                    <p className="text-zinc-400 leading-normal">
                      <strong className="text-white">All-Inclusive Flat Rates:</strong> All highway tolls, port fees, and surcharges included with zero surge pricing.
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                    <p className="text-zinc-400 leading-normal">
                      <strong className="text-white">Strict Discretion:</strong> Certified professional chauffeurs bound by NDA protocols.
                    </p>
                  </div>
                </div>
              </div>

              {/* Operating Hubs Summary */}
              <div className="bg-luxury-card border border-luxury-border rounded-xl p-5 text-xs text-zinc-400 space-y-2">
                <div className="flex items-center gap-2 text-luxury-gold font-semibold uppercase tracking-wider text-[11px]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Primary Airport Corridors</span>
                </div>
                <p className="leading-relaxed">
                  Daily nonstop service connecting Harrisburg (MDT), Philadelphia (PHL), New York (JFK & LGA), Newark (EWR), Baltimore (BWI), and Dulles (IAD).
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
