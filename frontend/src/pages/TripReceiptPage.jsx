import React, { useEffect, useState } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import PostTripGratuityPanel from '../components/booking/PostTripGratuityPanel';
import { getBookingByReference, getBookingReceipt } from '../services/api';

const TripReceiptPage = () => {
  const { referenceCode } = useParams();
  const [booking, setBooking] = useState(null);
  const [existingReceipt, setExistingReceipt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams] = useSearchParams();
  const returned = searchParams.get('gratuity'); // 'success' | 'cancelled' after Stripe
  const [confirming, setConfirming] = useState(returned === 'success');

  // Back from Stripe: the webhook can arrive a moment after the redirect, so check a few times.
  useEffect(() => {
    if (returned !== 'success' || existingReceipt) { setConfirming(false); return undefined; }
    let tries = 0;
    const timer = setInterval(async () => {
      tries += 1;
      try {
        const rec = await getBookingReceipt(referenceCode);
        if (rec?.gratuity_submitted_at) { setExistingReceipt(rec); setConfirming(false); clearInterval(timer); return; }
      } catch (e) { /* keep trying */ }
      if (tries >= 10) { setConfirming(false); clearInterval(timer); }
    }, 2000);
    return () => clearInterval(timer);
  }, [returned, referenceCode, existingReceipt]);

  useEffect(() => {
    if (!referenceCode) return;
    setLoading(true);
    Promise.all([getBookingByReference(referenceCode), getBookingReceipt(referenceCode)])
      .then(([data, rec]) => {
        setBooking(data);
        if (rec?.gratuity_submitted_at) {
          setExistingReceipt(rec);
        }
        setError(null);
      })
      .catch(() => {
        setError('Reservation reference not found. Please check your confirmation code.');
      })
      .finally(() => setLoading(false));
  }, [referenceCode]);

  const fare = booking
    ? Number(booking.transportation_fare ?? booking.final_price ?? booking.estimated_quote ?? 250)
    : 0;

  return (
    <div className="bg-[#0B0B0C] text-white min-h-screen">
      <PageHero
        eyebrow="POST-TRIP THANK YOU & RECEIPT"
        title="Thank You for Traveling With Us."
        subtitle="Review your trip summary, select an optional driver gratuity, and download your itemized receipt."
        breadcrumb={[{ name: 'Trip Completion' }]}
        backgroundImage="/images/custom/fleet-suv.webp"
      />

      <section className="py-6 md:py-10 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        {loading ? (
          <div className="py-16 text-center text-zinc-400 text-sm">Loading your reservation details...</div>
        ) : error ? (
          <div className="bg-[#151517] border border-red-500/40 rounded-2xl p-8 text-center space-y-4">
            <AlertCircle className="w-10 h-10 text-red-400 mx-auto" />
            <p className="text-sm text-zinc-300">{error}</p>
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#C5A46D] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" /> Return to Booking
            </Link>
          </div>
        ) : (
          <>
          {confirming && (
            <div className="mb-4 rounded-xl border border-[#C5A46D]/40 bg-[#151517] p-4 text-sm text-zinc-300">
              Confirming your card gratuity with our payment provider. This usually takes a few seconds.
            </div>
          )}
          {returned === 'cancelled' && !existingReceipt && (
            <div className="mb-4 rounded-xl border border-zinc-700 bg-[#151517] p-4 text-sm text-zinc-300">
              Card payment was not completed. Nothing was charged. You can choose a gratuity again below, or skip it.
            </div>
          )}
          <PostTripGratuityPanel
            key={existingReceipt ? "done" : "form"}
            referenceCode={booking.reference_code}
            bookingStatus={booking.status}
            transportationFare={fare}
            passengerName={booking.full_name}
            pickupLocation={booking.pickup_location}
            dropoffLocation={booking.dropoff_location}
            pickupDate={booking.pickup_date}
            pickupTime={booking.pickup_time}
            existingReceipt={existingReceipt}
          />
          </>
        )}
      </section>
    </div>
  );
};

export default TripReceiptPage;
