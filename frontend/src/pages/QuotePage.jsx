import React, { useRef } from 'react';
import { Phone, Clock, ShieldCheck, CheckCircle2, Sparkles, ArrowDown } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import FaqSection from '../components/common/FaqSection';
import GoogleReviewsSection from '../components/home/GoogleReviewsSection';
import { FAQS } from '../data/faqs';
import InstantFareCalculator from '../components/quote/InstantFareCalculator';
import MultiStepBookingForm from '../components/booking/MultiStepBookingForm';

const QuotePage = () => {
  const bookingFormRef = useRef(null);

  const handleRateSelected = () => {
    if (bookingFormRef.current) {
      bookingFormRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-luxury-bg text-white">
      <PageHero
        eyebrow="TRANSPARENT EXECUTIVE PRICING"
        title="Clear Pricing. Instant Quote."
        subtitle="See your fare before you book. Private black luxury SUV transfers to MDT, PHL, JFK, LGA, EWR, BWI and DCA, plus long-distance travel across PA, NY, NJ, MD and DC."
        breadcrumb={[{ name: "Instant Quote" }]}
        backgroundImage="/images/custom/fleet-suv.webp"
      />

      {/* 1. Instant Fare Calculator Section */}
      <section className="py-6 sm:py-8 md:py-10 bg-[#0B0B0C] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <InstantFareCalculator onRateSelected={handleRateSelected} />
        </div>
      </section>

      {/* 2. Full Multi-Step Booking & Custom Itinerary Section */}
      <section ref={bookingFormRef} className="py-8 md:py-12 bg-[#0B0B0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A46D] block mb-2">
              ADVANCE RESERVATIONS
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-normal text-white">
              Complete Your Reservation
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-normal">
              Add pickup details, flight numbers and passenger information below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Multi-Step Booking Form */}
            <div className="lg:col-span-8">
              <MultiStepBookingForm />
            </div>

            {/* Right Column: Reassurance & Direct Assistance */}
            <div className="lg:col-span-4 space-y-6">
              {/* Direct Dispatch Box */}
              <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-6 shadow-luxury">
                <span className="text-[10px] uppercase tracking-widest font-semibold text-luxury-gold block mb-2">
                  RESERVATIONS
                </span>
                <h3 className="font-serif text-xl font-normal text-white mb-2">
                  Need a Last-Minute Ride?
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-6 font-normal">
                  We take advance reservations. For a trip in the next few hours, call us and we will tell you right away if the SUV is available.
                </p>

                <a
                  href="tel:+19294037867"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-luxury-gold text-luxury-bg font-semibold text-xs tracking-wider uppercase hover:bg-luxury-goldHover transition-colors shadow-luxury-gold"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call (929) 403-7867</span>
                </a>
              </div>

              {/* Booking Process Reassurance */}
              <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-6 shadow-luxury space-y-4">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-white">
                  Executive Travel Commitments:
                </h4>

                <div className="space-y-3.5 text-xs">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                    <p className="text-zinc-400 leading-normal">
                      <strong className="text-white">Zero Obligation:</strong> Submitting a quote request is 100% free with no upfront credit card charge.
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                    <p className="text-zinc-400 leading-normal">
                      <strong className="text-white">Clear Pricing:</strong> Review your fare before you confirm. Tolls, parking and applicable fees are billed separately.
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                    <p className="text-zinc-400 leading-normal">
                      <strong className="text-white">Strict Discretion:</strong> All corporate itinerary details and passenger identities remain strictly confidential.
                    </p>
                  </div>
                </div>
              </div>

              {/* Service Areas Summary */}
              <div className="bg-luxury-card border border-luxury-border rounded-xl p-5 text-xs text-zinc-400 space-y-2">
                <div className="flex items-center gap-2 text-luxury-gold font-semibold uppercase tracking-wider text-[11px]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Core Airport Corridors</span>
                </div>
                <p className="leading-relaxed">
                  Harrisburg (MDT), Philadelphia (PHL), New York (JFK & LGA), Newark (EWR), Baltimore (BWI) and Washington National (DCA) by advance reservation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection id="quote-faq" eyebrow="Pricing questions" title="Quote & pricing FAQ" faqs={FAQS.quote} />
      <GoogleReviewsSection />
    </div>
  );
};

export default QuotePage;
