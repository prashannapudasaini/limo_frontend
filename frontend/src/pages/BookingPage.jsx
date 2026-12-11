import React from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHero from '../components/common/PageHero';
import MultiStepBookingForm from '../components/booking/MultiStepBookingForm';
import { Link, useLocation } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useCustomerAuth } from '../context/CustomerAuthContext';

// Booking and paying need a signed-in, verified account. The page itself stays public for search engines.
const BookingGate = ({ children }) => {
  const { customer, loading } = useCustomerAuth();
  const location = useLocation();
  const next = encodeURIComponent(location.pathname + location.search);
  if (loading) return <div className="bg-white rounded-3xl p-8 min-h-[320px] animate-pulse" aria-label="Loading" />;
  if (customer?.email_verified) return children;
  const unverified = customer && !customer.email_verified;
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-4">
      <div className="mx-auto w-12 h-12 rounded-full bg-[#C5A46D]/15 flex items-center justify-center"><Lock className="w-5 h-5 text-[#9A7B48]" /></div>
      <h2 className="font-serif text-2xl text-zinc-900">{unverified ? 'Verify your email to book' : 'Sign in to book your ride'}</h2>
      <p className="text-sm text-zinc-600 leading-relaxed">
        {unverified
          ? 'Enter the 6-digit code we emailed you, then come back to finish your booking.'
          : 'A free account keeps your bookings, payments and receipts in one secure place. It takes a minute to set up.'}
      </p>
      {unverified ? (
        <Link to={`/verify-email?email=${encodeURIComponent(customer.email)}&next=${next}`} className="inline-flex w-full justify-center rounded-xl bg-[#C5A46D] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#0B0B0C]">Verify email</Link>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link to={`/login?next=${next}`} className="inline-flex justify-center rounded-xl bg-[#C5A46D] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#0B0B0C]">Sign in</Link>
          <Link to={`/register?next=${next}`} className="inline-flex justify-center rounded-xl border border-zinc-300 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-zinc-900 hover:border-zinc-500">Create account</Link>
        </div>
      )}
    </div>
  );
};
import { Phone, MapPin, CheckCircle2 } from 'lucide-react';
import FaqSection from '../components/common/FaqSection';
import { FAQS } from '../data/faqs';

const STEPS = [
  ['Enter your trip', 'Pickup address or airport, destination, date, time and number of passengers.'],
  ['Review your price', 'See your fare before you confirm. Tolls, parking and garage travel time are listed separately.'],
  ['Tap Book My Ride', 'Add your name, phone and email. You get a booking reference right away.'],
  ['We confirm your ride', 'Our team confirms your reservation and pickup details by phone or email before the trip.'],
];

const BookingPage = () => {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  return (
    <div className="bg-luxury-bg text-white">
      <PageHero
        eyebrow="RESERVATION & BOOKING"
        title="Book Your Luxury Ride Online."
        subtitle="Book a private black 2025 Lincoln Navigator L or our Cadillac Escalade stretch limousine in minutes. Airport transfers, hourly chauffeur service and long-distance trips from Hershey, Harrisburg, Lancaster and Lebanon, PA."
        breadcrumb={[{ name: "Booking" }]}
        backgroundImage="/images/custom/fleet-suv.webp"
      />

      <section className="py-8 md:py-12 bg-[#0B0B0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            {/* Multi-Step Booking Form */}
            <div className="lg:col-span-8">
              <BookingGate><MultiStepBookingForm preselectedService={preselectedService} /></BookingGate>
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
                      <strong className="text-white">Professional Chauffeurs:</strong> Over 10 years of professional driving experience, courteous and discreet.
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

      {/* How booking works */}
      <section className="py-8 md:py-12 bg-[#0E0E12] border-t border-[#202026]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#C5A46D] block mb-2">How it works</span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-white mb-6">Book your private car service in four simple steps</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="bg-[#141418] border border-[#26262E] rounded-2xl p-5">
                <span className="font-mono text-sm text-[#C5A46D]">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-serif text-lg text-white mt-1 mb-1.5">{title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqSection id="booking-faq" eyebrow="Booking questions" title="Booking & payment FAQ" faqs={FAQS.booking} />
    </div>
  );
};

export default BookingPage;
