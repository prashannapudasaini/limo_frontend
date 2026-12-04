import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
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

      <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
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
          <PostTripGratuityPanel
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
        )}
      </section>
    </div>
  );
};

export default TripReceiptPage;
