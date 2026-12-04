import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Calendar, Clock, Users, Plane, CheckCircle2, AlertCircle,
  Copy, Check, CreditCard, Banknote, ShieldCheck, ArrowRight
} from 'lucide-react';
import Button from '../common/Button';
import GoogleAddressAutocomplete from './GoogleAddressAutocomplete';
import { createBooking, calculateInstantQuote } from '../../services/api';

const SERVICE_TYPES = [
  "Airport Transfers",
  "Corporate Transportation",
  "Private Chauffeur Service (Hourly)",
  "Hotel Transfers",
  "Weddings",
  "Special Events & Galas",
  "Long-Distance Travel"
];

const AIRPORTS = [
  { code: "MDT", name: "Harrisburg International Airport (MDT)" },
  { code: "PHL", name: "Philadelphia International Airport (PHL)" },
  { code: "JFK", name: "John F. Kennedy International Airport (JFK)" },
  { code: "LGA", name: "LaGuardia Airport (LGA)" },
  { code: "EWR", name: "Newark Liberty International Airport (EWR)" },
  { code: "BWI", name: "Baltimore/Washington International (BWI)" },
  { code: "DCA", name: "Ronald Reagan Washington National Airport (DCA)" },
  { code: "OTHER", name: "Other Regional Airport" }
];

const DURATION_OPTIONS = [
  { value: 3, label: "3.0 Hours (Minimum — $375.00)" },
  { value: 3.5, label: "3.5 Hours ($437.50)" },
  { value: 4, label: "4.0 Hours ($500.00)" },
  { value: 4.5, label: "4.5 Hours ($562.50)" },
  { value: 5, label: "5.0 Hours ($625.00)" },
  { value: 6, label: "6.0 Hours ($750.00)" },
  { value: 8, label: "8.0 Hours ($1,000.00)" }
];

const MultiStepBookingForm = ({ preselectedService = '', className = '' }) => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [submittedBooking, setSubmittedBooking] = useState(null);
  const [copied, setCopied] = useState(false);
  const [quoteData, setQuoteData] = useState(null);

  const [formData, setFormData] = useState({
    service_type: preselectedService || searchParams.get('service') || 'Airport Transfers',
    trip_type: searchParams.get('service')?.toLowerCase().includes('hourly') ? 'hourly' : 'one_way',
    pickup_location: searchParams.get('pickup') || '',
    dropoff_location: searchParams.get('dropoff') || '',
    pickup_date: searchParams.get('date') || '',
    pickup_time: searchParams.get('time') || '',
    duration_hours: Number(searchParams.get('duration')) || 3,
    passengers: 1,
    airport_code: searchParams.get('airport') || 'MDT',
    airline: '',
    flight_number: '',
    full_name: '',
    email: '',
    phone: '',
    customer_notes: '',
    payment_method: 'card',
    vehicle_preference: '2025 Lincoln Navigator L (Black Luxury SUV)'
  });

  const isHourly =
    formData.trip_type === 'hourly' ||
    formData.service_type.toLowerCase().includes('hourly') ||
    formData.service_type.toLowerCase().includes('chauffeur');

  const isAirport = formData.service_type.toLowerCase().includes('airport');

  // Fetch authoritative backend pricing calculation whenever trip inputs change
  useEffect(() => {
    const timer = setTimeout(() => {
      calculateInstantQuote({
        service_type: isHourly ? 'Private Hourly Chauffeur' : formData.service_type,
        trip_type: isHourly ? 'hourly' : formData.trip_type,
        pickup_location: formData.pickup_location,
        dropoff_location: formData.dropoff_location,
        airport_code: isAirport ? formData.airport_code : '',
        vehicle_type: 'suv',
        duration_hours: formData.duration_hours
      })
        .then((res) => setQuoteData(res))
        .catch(() => {});
    }, 200);
    return () => clearTimeout(timer);
  }, [
    formData.service_type,
    formData.trip_type,
    formData.pickup_location,
    formData.dropoff_location,
    formData.airport_code,
    formData.duration_hours,
    isHourly,
    isAirport
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'passengers' || name === 'duration_hours' ? Number(value) : value
    }));
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!formData.pickup_location.trim() || !formData.dropoff_location.trim()) {
      setError('Please enter both your pickup location and destination.');
      return;
    }
    if (!formData.pickup_date || !formData.pickup_time) {
      setError('Please select your pickup date and pickup time.');
      return;
    }
    if (!formData.full_name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setError('Please enter your full name, email address, and phone number.');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const estimatedTotal = quoteData?.estimated_total || (isHourly ? 375 : 250);
      const payload = {
        ...formData,
        trip_type: isHourly ? 'hourly' : formData.trip_type,
        duration_hours: Math.max(3, Math.round(formData.duration_hours)),
        billable_hours: formData.duration_hours,
        estimated_quote: estimatedTotal,
        transportation_fare: estimatedTotal,
        quote_breakdown: quoteData || {}
      };
      const result = await createBooking(payload);
      setSubmittedBooking(result);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Booking submission error:', err);
      setError(err?.response?.data?.detail || 'Unable to submit booking right now. Please call (929) 403-7867.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyCode = () => {
    if (!submittedBooking?.reference_code) return;
    navigator.clipboard.writeText(submittedBooking.reference_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (submittedBooking) {
    return (
      <div className={`bg-luxury-surface border border-luxury-gold/50 rounded-2xl p-6 sm:p-10 shadow-2xl text-center space-y-6 ${className}`}>
        <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div>
          <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-luxury-gold block mb-2">
            Reservation Request Received
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-white">
            Thank You, {submittedBooking.full_name}!
          </h3>
          <p className="text-xs sm:text-sm text-zinc-300 mt-2 max-w-lg mx-auto">
            Your private 2025 Lincoln Navigator L request has been received. We will confirm your reservation and final details shortly.
          </p>
        </div>

        <div className="bg-luxury-card border border-luxury-border rounded-xl p-4 max-w-md mx-auto flex items-center justify-between">
          <div className="text-left">
            <span className="text-[10px] uppercase tracking-wider text-zinc-400 block">Reference Number</span>
            <span className="font-mono text-lg font-bold text-luxury-gold">{submittedBooking.reference_code}</span>
          </div>
          <button
            type="button"
            onClick={handleCopyCode}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-luxury-elevated border border-luxury-border text-xs text-zinc-300 hover:text-luxury-gold"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link to={`/receipt/${submittedBooking.reference_code}`}>
            <Button variant="primary">View Receipt &amp; Post-Trip Gratuity</Button>
          </Link>
          <Button
            variant="secondary"
            onClick={() => setSubmittedBooking(null)}
          >
            Book Another Ride
          </Button>
          <a href="tel:+19294037867">
            <Button variant="secondary">Call (929) 403-7867</Button>
          </a>
        </div>
      </div>
    );
  }

  const baseFare = quoteData?.base_transportation_fare ?? (isHourly ? 375 : 250);
  const addlTime = quoteData?.additional_time_charge ?? 0;
  const estTotal = quoteData?.estimated_total ?? (baseFare + addlTime);

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-luxury-surface/95 border border-luxury-border rounded-2xl p-5 sm:p-8 shadow-2xl space-y-6 ${className}`}
    >
      <div className="border-b border-luxury-border pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="text-[11px] uppercase tracking-[0.25em] text-luxury-gold font-semibold block">
            2025 Lincoln Navigator L • Up to 6 Passengers
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-white mt-0.5">
            Reserve Your Private Ride
          </h2>
        </div>
        <span className="text-xs text-zinc-400">$125/hr (3-hr min) • Clear Pricing</span>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-950/40 border border-red-700/60 text-red-200 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* 1. Service & Trip Details */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider font-medium text-zinc-300 mb-1.5">
              Service Type *
            </label>
            <select
              name="service_type"
              value={formData.service_type}
              onChange={handleChange}
              className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-luxury-gold min-h-[46px]"
            >
              {SERVICE_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-medium text-zinc-300 mb-1.5">
              Trip Option
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'one_way', label: 'One-Way' },
                { id: 'round_trip', label: 'Round-Trip' },
                { id: 'hourly', label: 'Hourly' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFormData((p) => ({ ...p, trip_type: opt.id }))}
                  className={`py-2.5 px-2 rounded-xl border text-xs font-semibold transition-colors min-h-[46px] ${
                    (isHourly && opt.id === 'hourly') || (!isHourly && formData.trip_type === opt.id)
                      ? 'bg-[#C5A46D]/15 border-[#C5A46D] text-[#C5A46D]'
                      : 'bg-luxury-card border-luxury-border text-zinc-400 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Pickup & Destination */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <GoogleAddressAutocomplete
            id="pickup_location"
            label="Pickup Location *"
            value={formData.pickup_location}
            onChange={(val) => setFormData((p) => ({ ...p, pickup_location: val }))}
            placeholder="Street address, hotel, or airport"
            required
          />
          <GoogleAddressAutocomplete
            id="dropoff_location"
            label="Destination *"
            value={formData.dropoff_location}
            onChange={(val) => setFormData((p) => ({ ...p, dropoff_location: val }))}
            placeholder="Destination address or airport"
            required
          />
        </div>

        {/* Date, Time & Passengers */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider font-medium text-zinc-300 mb-1.5">
              <Calendar className="w-3.5 h-3.5 inline mr-1 text-luxury-gold" />
              Pickup Date *
            </label>
            <input
              type="date"
              name="pickup_date"
              value={formData.pickup_date}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              required
              className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-luxury-gold min-h-[46px]"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-medium text-zinc-300 mb-1.5">
              <Clock className="w-3.5 h-3.5 inline mr-1 text-luxury-gold" />
              Pickup Time *
            </label>
            <input
              type="time"
              name="pickup_time"
              value={formData.pickup_time}
              onChange={handleChange}
              required
              className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-luxury-gold min-h-[46px]"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-medium text-zinc-300 mb-1.5">
              <Users className="w-3.5 h-3.5 inline mr-1 text-luxury-gold" />
              Passengers (Max 6)
            </label>
            <select
              name="passengers"
              value={formData.passengers}
              onChange={handleChange}
              className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-luxury-gold min-h-[46px]"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? 'Passenger' : 'Passengers'}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Hourly Duration Selector (30-min increments) */}
        {isHourly && (
          <div>
            <label className="block text-xs uppercase tracking-wider font-medium text-zinc-300 mb-1.5">
              Reserved Hours (3-Hour Minimum • 30-Min Increments @ $62.50)
            </label>
            <select
              name="duration_hours"
              value={formData.duration_hours}
              onChange={handleChange}
              className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-luxury-gold min-h-[46px]"
            >
              {DURATION_OPTIONS.map((d) => (
                <option key={d.value} value={d.value}>{d.label}</option>
              ))}
            </select>
          </div>
        )}

        {/* Optional Airport Details */}
        {isAirport && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-luxury-card/70 border border-luxury-border">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-1">
                <Plane className="w-3 h-3 inline mr-1 text-luxury-gold" /> Airport
              </label>
              <select
                name="airport_code"
                value={formData.airport_code}
                onChange={handleChange}
                className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold"
              >
                {AIRPORTS.map((a) => (
                  <option key={a.code} value={a.code}>{a.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-1">Airline (Optional)</label>
              <input
                type="text"
                name="airline"
                value={formData.airline}
                onChange={handleChange}
                placeholder="e.g. United / Delta"
                className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-1">Flight # (Optional)</label>
              <input
                type="text"
                name="flight_number"
                value={formData.flight_number}
                onChange={handleChange}
                placeholder="e.g. UA 1420"
                className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold"
              />
            </div>
          </div>
        )}
      </div>

      {/* 2. Customer Contact Info */}
      <div className="pt-4 border-t border-luxury-border space-y-4">
        <h3 className="text-xs uppercase tracking-widest font-semibold text-luxury-gold">
          Your Contact Details
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wider font-medium text-zinc-300 mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              placeholder="Your full name"
              required
              className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-luxury-gold min-h-[46px]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider font-medium text-zinc-300 mb-1.5">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-luxury-gold min-h-[46px]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider font-medium text-zinc-300 mb-1.5">
              Phone Number *
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="(929) 403-7867"
              required
              className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-luxury-gold min-h-[46px]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider font-medium text-zinc-300 mb-1.5">
            Additional Trip Instructions (Optional)
          </label>
          <textarea
            name="customer_notes"
            rows={2}
            value={formData.customer_notes}
            onChange={handleChange}
            placeholder="Gate instructions, luggage notes, child seat requests, or special stops..."
            className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-luxury-gold"
          />
        </div>
      </div>

      {/* 3. Clear Pricing Review & Payment Method */}
      <div className="bg-[#121216] border border-[#C5A46D]/40 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[#24242C] pb-3">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#C5A46D] font-bold block">
              Estimated Transportation Fare
            </span>
            <span className="text-xs text-zinc-400">2025 Lincoln Navigator L (Black Luxury SUV)</span>
          </div>
          <span className="font-serif text-3xl font-bold text-white">${Number(estTotal).toFixed(2)}</span>
        </div>

        <div className="space-y-1.5 text-xs text-zinc-300">
          <div className="flex justify-between">
            <span>Base Transportation Fare:</span>
            <span className="text-white font-medium">${Number(baseFare).toFixed(2)}</span>
          </div>
          {addlTime > 0 && (
            <div className="flex justify-between">
              <span>Additional 30-Min Increments:</span>
              <span className="text-white font-medium">${Number(addlTime).toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-zinc-400">
            <span>Garage Travel Time, Tolls &amp; Parking:</span>
            <span>Additional if applicable</span>
          </div>
          <div className="flex justify-between text-zinc-400">
            <span>Driver Gratuity:</span>
            <span>Optional (post-trip, separate)</span>
          </div>
        </div>

        <div className="pt-2 border-t border-[#24242C]">
          <label className="block text-[11px] uppercase tracking-wider text-zinc-300 font-semibold mb-2">
            Preferred Payment Method
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setFormData((p) => ({ ...p, payment_method: 'card' }))}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-xs font-semibold min-h-[46px] transition-all ${
                formData.payment_method === 'card'
                  ? 'bg-[#C5A46D]/15 border-[#C5A46D] text-[#C5A46D]'
                  : 'bg-luxury-card border-luxury-border text-zinc-400 hover:text-white'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>Credit / Debit Card</span>
            </button>
            <button
              type="button"
              onClick={() => setFormData((p) => ({ ...p, payment_method: 'cash' }))}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-xs font-semibold min-h-[46px] transition-all ${
                formData.payment_method === 'cash'
                  ? 'bg-[#C5A46D]/15 border-[#C5A46D] text-[#C5A46D]'
                  : 'bg-luxury-card border-luxury-border text-zinc-400 hover:text-white'
              }`}
            >
              <Banknote className="w-4 h-4" />
              <span>Cash</span>
            </button>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 rounded-xl bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-luxury-gold disabled:opacity-60 min-h-[54px]"
      >
        <span>{loading ? 'Submitting Reservation...' : 'Book My Ride'}</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      <p className="text-[11px] text-zinc-400 text-center flex items-center justify-center gap-1.5">
        <ShieldCheck className="w-3.5 h-3.5 text-[#C5A46D]" />
        <span>No automatic gratuity charges. Post-trip gratuity is always optional.</span>
      </p>
    </form>
  );
};

export default MultiStepBookingForm;
