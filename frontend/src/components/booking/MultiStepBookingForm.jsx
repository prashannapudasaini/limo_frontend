import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Calendar, Clock, Users, Plane, MapPin, Plus, X,
  CheckCircle2, AlertCircle, Copy, Check, CreditCard, Banknote,
  ShieldCheck, ArrowRight
} from 'lucide-react';
import GoogleAddressAutocomplete from './GoogleAddressAutocomplete';
import { createBooking, calculateInstantQuote } from '../../services/api';
import { VEHICLES } from '../../data/fleet';
import { useCustomerAuth } from '../../context/CustomerAuthContext';

const AIRPORTS = [
  { code: "MDT", name: "Harrisburg International Airport (MDT)" },
  { code: "PHL", name: "Philadelphia International Airport (PHL)" },
  { code: "JFK", name: "John F. Kennedy International Airport (JFK)" },
  { code: "LGA", name: "LaGuardia Airport (LGA)" },
  { code: "EWR", name: "Newark Liberty International Airport (EWR)" },
  { code: "BWI", name: "Baltimore/Washington International (BWI)" },
  { code: "DCA", name: "Ronald Reagan Washington National Airport (DCA)" }
];

// Duration options: 3-hour minimum, 30-minute increments
const DURATION_OPTIONS = [
  { value: 3, label: "3.0 Hours (Minimum — $375.00)" },
  { value: 3.5, label: "3.5 Hours ($437.50)" },
  { value: 4, label: "4.0 Hours ($500.00)" },
  { value: 4.5, label: "4.5 Hours ($562.50)" },
  { value: 5, label: "5.0 Hours ($625.00)" },
  { value: 5.5, label: "5.5 Hours ($687.50)" },
  { value: 6, label: "6.0 Hours ($750.00)" },
  { value: 6.5, label: "6.5 Hours ($812.50)" },
  { value: 7, label: "7.0 Hours ($875.00)" },
  { value: 7.5, label: "7.5 Hours ($937.50)" },
  { value: 8, label: "8.0 Hours ($1,000.00)" }
];

const HOURLY_RATE = 125;
const MIN_HOURS = 3;
const HALF_HOUR_RATE = HOURLY_RATE / 2; // $62.50

const MultiStepBookingForm = ({ preselectedService = '', preselectedVehicleId = '', className = '' }) => {
  const [searchParams] = useSearchParams();
  const { customer } = useCustomerAuth();
  const vehicleParam = preselectedVehicleId || searchParams.get('vehicle');
  const [vehicleId, setVehicleId] = useState(
    (VEHICLES.find((v) => v.id === vehicleParam || v.name === vehicleParam) || VEHICLES[0]).id
  );
  const vehicle = VEHICLES.find((v) => v.id === vehicleId) || VEHICLES[0];
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [submittedBooking, setSubmittedBooking] = useState(null);
  const [copied, setCopied] = useState(false);
  const [quoteData, setQuoteData] = useState(null);

  const [pickupMode, setPickupMode] = useState('address'); // 'address' | 'airport'
  const [dropoffMode, setDropoffMode] = useState('address'); // 'address' | 'airport'
  const [stops, setStops] = useState([]);

  const [formData, setFormData] = useState({
    service_type: preselectedService || searchParams.get('service') || 'Airport Transfers',
    trip_type: searchParams.get('service')?.toLowerCase().includes('hourly') ? 'hourly' : 'one_way',
    pickup_location: searchParams.get('pickup') || '',
    dropoff_location: searchParams.get('dropoff') || '',
    pickup_date: searchParams.get('date') || '',
    pickup_time: searchParams.get('time') || '',
    duration_hours: Number(searchParams.get('duration')) || 3,
    passengers: 2,
    airport_code: searchParams.get('airport') || 'MDT',
    full_name: customer?.full_name || '',
    email: customer?.email || '',
    phone: customer?.phone || '',
    customer_notes: '',
    payment_method: 'card',
    vehicle_preference: (VEHICLES.find((v) => v.id === vehicleParam || v.name === vehicleParam) || VEHICLES[0]).bookingValue
  });

  useEffect(() => {
    if (!preselectedVehicleId) return;
    const matched = VEHICLES.find((v) => v.id === preselectedVehicleId || v.name === preselectedVehicleId);
    if (matched) {
      setVehicleId(matched.id);
      setFormData((prev) => ({
        ...prev,
        vehicle_preference: matched.bookingValue,
        passengers: Math.min(prev.passengers, matched.passengers),
      }));
    }
  }, [preselectedVehicleId]);

  const isHourly = formData.trip_type === 'hourly';

  // Calculate pricing locally for immediate feedback
  const calculateLocalPricing = (durationHours) => {
    if (!isHourly) return { baseFare: 0, additionalTime: 0, total: 0 };

    const billedHours = Math.max(MIN_HOURS, Math.round(durationHours * 2) / 2);
    const baseFare = MIN_HOURS * HOURLY_RATE; // $375
    const additionalHalfHours = Math.max(0, (billedHours - MIN_HOURS) / 0.5);
    const additionalTime = additionalHalfHours * HALF_HOUR_RATE;
    const total = baseFare + additionalTime;

    return { baseFare, additionalTime, total, billedHours };
  };

  // Local pricing state for immediate display
  const localPricing = calculateLocalPricing(formData.duration_hours);

  useEffect(() => {
    const timer = setTimeout(() => {
      calculateInstantQuote({
        service_type: isHourly ? 'Private Hourly Chauffeur' : formData.service_type,
        trip_type: formData.trip_type,
        pickup_location: formData.pickup_location,
        dropoff_location: formData.dropoff_location,
        airport_code: (pickupMode === 'airport' || dropoffMode === 'airport') ? formData.airport_code : '',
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
    pickupMode,
    dropoffMode,
    isHourly
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'passengers' || name === 'duration_hours' ? Number(value) : value
    }));
    if (error) setError(null);
  };

  const handleAddStop = () => {
    setStops((prev) => [...prev, '']);
  };

  const handleStopChange = (idx, val) => {
    setStops((prev) => prev.map((s, i) => (i === idx ? val : s)));
  };

  const handleRemoveStop = (idx) => {
    setStops((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!formData.pickup_location.trim() || !formData.dropoff_location.trim()) {
      setError('Please enter both your pickup location and dropoff location.');
      return;
    }
    if (!formData.pickup_date || !formData.pickup_time) {
      setError('Please select your pickup date and time.');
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
    if (formData.passengers > vehicle.passengers) {
      setError(`Maximum passenger capacity is ${vehicle.passengers} for the ${vehicle.name}.`);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Use local pricing for immediate calculation, fallback to quoteData
      const pricing = isHourly ? localPricing : { total: quoteData?.estimated_total || 250 };
      const estimatedTotal = pricing.total;

      const validStops = stops.map((s) => s.trim()).filter(Boolean);
      const notesWithStops = [
        validStops.length > 0 ? `Stops: ${validStops.join(' -> ')}` : '',
        formData.customer_notes.trim()
      ]
        .filter(Boolean)
        .join('\n');

      const payload = {
        ...formData,
        service_type: isHourly ? 'Private Hourly Chauffeur' : formData.service_type,
        customer_notes: notesWithStops,
        duration_hours: isHourly ? Math.max(MIN_HOURS, Math.round(formData.duration_hours * 2) / 2) : 1,
        billable_hours: isHourly ? localPricing.billedHours : 1,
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
      <div className={`bg-white text-zinc-900 border border-zinc-200 rounded-2xl p-6 sm:p-10 shadow-2xl text-center space-y-6 ${className}`}>
        <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div>
          <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#9A7B48] block mb-2">
            Reservation Request Received
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-zinc-900">
            Thank You, {submittedBooking.full_name}!
          </h3>
          <p className="text-xs sm:text-sm text-zinc-600 mt-2 max-w-lg mx-auto">
            Your {submittedBooking.vehicle_preference || 'ride'} request has been received. We will confirm your reservation and final details shortly. You can pay now or later from My Account.
          </p>
        </div>

        <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 max-w-md mx-auto flex items-center justify-between">
          <div className="text-left">
            <span className="text-[10px] uppercase tracking-wider text-zinc-500 block">Reference Number</span>
            <span className="font-mono text-lg font-bold text-zinc-900">{submittedBooking.reference_code}</span>
          </div>
          <button
            type="button"
            onClick={handleCopyCode}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-zinc-200 text-xs text-zinc-700 hover:border-[#C5A46D]"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          {Number(submittedBooking.transportation_fare || submittedBooking.estimated_quote || 0) > 0 && (
            <Link
              to={`/pay/${submittedBooking.reference_code}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] font-semibold text-xs uppercase tracking-wider"
            >
              Pay Now
            </Link>
          )}
          <Link
            to="/account"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-zinc-300 text-zinc-900 font-semibold text-xs uppercase tracking-wider hover:border-zinc-500"
          >
            My Bookings
          </Link>
          <button
            type="button"
            onClick={() => setSubmittedBooking(null)}
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 font-semibold text-xs uppercase tracking-wider"
          >
            Book Another Ride
          </button>
        </div>
      </div>
    );
  }

  // Use quoteData if available, otherwise use local calculation
  const baseFare = isHourly ? localPricing.baseFare : (quoteData?.base_transportation_fare ?? 0);
  const addlTime = isHourly ? localPricing.additionalTime : (quoteData?.additional_time_charge ?? 0);
  const estTotal = isHourly ? localPricing.total : (quoteData?.estimated_total ?? (baseFare + addlTime));
  const billedHours = isHourly ? localPricing.billedHours : 1;

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white text-zinc-900 border border-zinc-200 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-5 ${className}`}
    >
      {/* Header */}
      <div className="text-center space-y-1">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-zinc-900">
          Book Your Ride
        </h2>
        <p className="text-xs sm:text-sm text-zinc-500">
          Pickup, destination, date and time. See your price before you confirm.
        </p>
      </div>

      {/* Vehicle choice */}
      <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Choose your vehicle">
        {VEHICLES.map((v) => {
          const active = v.id === vehicleId;
          return (
            <button
              key={v.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => {
                setVehicleId(v.id);
                setFormData((p) => ({
                  ...p,
                  vehicle_preference: v.bookingValue,
                  passengers: Math.min(p.passengers, v.passengers),
                }));
              }}
              className={`text-left rounded-xl border p-3 min-h-[44px] transition-all ${
                active ? 'border-[#C5A46D] bg-[#C5A46D]/10 ring-1 ring-[#C5A46D]' : 'border-zinc-200 bg-white hover:border-zinc-300'
              }`}
            >
              <span className="block text-xs sm:text-sm font-semibold text-zinc-900 leading-tight">{v.name}</span>
              <span className="block text-[11px] text-zinc-500 mt-0.5">Up to {v.passengers} · {v.rateLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Trip Type Tabs: One-Way | Round Trip | Hourly */}
      <div className="bg-zinc-100 p-1 rounded-xl grid grid-cols-3 gap-1">
        {[
          { id: 'one_way', label: 'One-Way' },
          { id: 'round_trip', label: 'Round Trip' },
          { id: 'hourly', label: 'Hourly' }
        ].map((tab) => {
          const active = formData.trip_type === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFormData((p) => ({ ...p, trip_type: tab.id }))}
              className={`py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-all min-h-[42px] ${
                active
                  ? 'bg-white text-zinc-900 font-semibold shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Pickup Location + Address/Airport Toggle */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs sm:text-sm font-semibold text-zinc-800">
            Pickup Location
          </label>
          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPickupMode('address')}
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-medium transition-colors ${
                pickupMode === 'address'
                  ? 'bg-zinc-900 text-white'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              <MapPin className="w-3 h-3" /> Address
            </button>
            <button
              type="button"
              onClick={() => {
                setPickupMode('airport');
                if (!formData.pickup_location) {
                  setFormData((p) => ({ ...p, pickup_location: AIRPORTS[0].name, airport_code: AIRPORTS[0].code }));
                }
              }}
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-medium transition-colors ${
                pickupMode === 'airport'
                  ? 'bg-zinc-900 text-white'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              <Plane className="w-3 h-3" /> Airport
            </button>
          </div>
        </div>

        {pickupMode === 'address' ? (
          <GoogleAddressAutocomplete
            id="pickup_location"
            value={formData.pickup_location}
            onChange={(val) => setFormData((p) => ({ ...p, pickup_location: val }))}
            placeholder="Enter pickup address"
            required
            light
            hideLabel
          />
        ) : (
          <select
            value={formData.pickup_location}
            onChange={(e) => {
              const found = AIRPORTS.find((a) => a.name === e.target.value);
              setFormData((p) => ({
                ...p,
                pickup_location: e.target.value,
                airport_code: found ? found.code : p.airport_code
              }));
            }}
            className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:border-[#C5A46D] min-h-[46px]"
          >
            {AIRPORTS.map((a) => (
              <option key={a.code} value={a.name}>{a.name}</option>
            ))}
          </select>
        )}
      </div>

      {/* Dropoff Location + Address/Airport Toggle */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs sm:text-sm font-semibold text-zinc-800">
            Dropoff Location
          </label>
          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={() => setDropoffMode('address')}
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-medium transition-colors ${
                dropoffMode === 'address'
                  ? 'bg-zinc-900 text-white'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              <MapPin className="w-3 h-3" /> Address
            </button>
            <button
              type="button"
              onClick={() => {
                setDropoffMode('airport');
                if (!formData.dropoff_location) {
                  setFormData((p) => ({ ...p, dropoff_location: AIRPORTS[1].name, airport_code: AIRPORTS[1].code }));
                }
              }}
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-medium transition-colors ${
                dropoffMode === 'airport'
                  ? 'bg-zinc-900 text-white'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              <Plane className="w-3 h-3" /> Airport
            </button>
          </div>
        </div>

        {dropoffMode === 'address' ? (
          <GoogleAddressAutocomplete
            id="dropoff_location"
            value={formData.dropoff_location}
            onChange={(val) => setFormData((p) => ({ ...p, dropoff_location: val }))}
            placeholder="Enter dropoff address"
            required
            light
            hideLabel
          />
        ) : (
          <select
            value={formData.dropoff_location}
            onChange={(e) => {
              const found = AIRPORTS.find((a) => a.name === e.target.value);
              setFormData((p) => ({
                ...p,
                dropoff_location: e.target.value,
                airport_code: found ? found.code : p.airport_code
              }));
            }}
            className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:border-[#C5A46D] min-h-[46px]"
          >
            {AIRPORTS.map((a) => (
              <option key={a.code} value={a.name}>{a.name}</option>
            ))}
          </select>
        )}
      </div>

      {/* Optional Intermediate Stops */}
      {stops.map((stopVal, idx) => (
        <div key={idx} className="flex items-center gap-2">
          <input
            type="text"
            value={stopVal}
            onChange={(e) => handleStopChange(idx, e.target.value)}
            placeholder={`Stop ${idx + 1} address`}
            className="flex-1 px-4 py-2.5 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#C5A46D]"
          />
          <button
            type="button"
            onClick={() => handleRemoveStop(idx)}
            className="p-2.5 rounded-xl border border-zinc-200 text-zinc-500 hover:text-red-600 hover:border-red-200"
            aria-label="Remove stop"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={handleAddStop}
        className="w-full py-2.5 rounded-xl bg-white border border-zinc-200 hover:border-zinc-300 text-xs sm:text-sm font-medium text-zinc-800 flex items-center justify-center gap-1.5 transition-colors"
      >
        <Plus className="w-4 h-4" />
        <span>Add Stop</span>
      </button>

      {/* Date | Time | Passengers */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-semibold text-zinc-700 mb-1.5">Date</label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="date"
              name="pickup_date"
              value={formData.pickup_date}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              required
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-zinc-200 text-xs sm:text-sm text-zinc-900 focus:outline-none focus:border-[#C5A46D] min-h-[44px]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 mb-1.5">Time</label>
          <div className="relative">
            <Clock className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="time"
              name="pickup_time"
              value={formData.pickup_time}
              onChange={handleChange}
              required
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-zinc-200 text-xs sm:text-sm text-zinc-900 focus:outline-none focus:border-[#C5A46D] min-h-[44px]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-zinc-700 mb-1.5">Passengers</label>
          <div className="relative">
            <Users className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              name="passengers"
              value={formData.passengers}
              onChange={handleChange}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-zinc-200 text-xs sm:text-sm text-zinc-900 focus:outline-none focus:border-[#C5A46D] min-h-[44px]"
            >
              {Array.from({ length: vehicle.passengers }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? 'passenger' : 'passengers'}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Hourly Duration (only when Hourly tab is active) */}
      {isHourly && (
        <div>
          <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
            Duration (3-Hour Minimum • 30-Min Increments @ $62.50)
          </label>
          <select
            name="duration_hours"
            value={formData.duration_hours}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:border-[#C5A46D] min-h-[44px]"
          >
            {DURATION_OPTIONS.map((d) => (
              <option key={d.value} value={d.value}>{d.label}</option>
            ))}
          </select>
          <p className="text-[11px] text-zinc-500 mt-1.5">
            Billed duration: <strong>{billedHours.toFixed(1)} hours</strong> = <strong>${localPricing.total.toFixed(2)}</strong> transportation fare
          </p>
        </div>
      )}

      {/* Contact Information */}
      <div className="pt-3 border-t border-zinc-200 space-y-3">
        <span className="block text-xs font-semibold text-zinc-800">Contact Details</span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            name="full_name"
            value={formData.full_name}
            onChange={handleChange}
            placeholder="Full Name *"
            required
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#C5A46D] min-h-[44px]"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address *"
            required
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#C5A46D] min-h-[44px]"
          />
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number *"
            required
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#C5A46D] min-h-[44px]"
          />
        </div>
        <input
          type="text"
          name="customer_notes"
          value={formData.customer_notes}
          onChange={handleChange}
          placeholder="Additional trip instructions (optional)"
          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#C5A46D]"
        />
      </div>

      {/* Clear Pricing Breakdown & Payment Method */}
      <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between border-b border-zinc-200 pb-2.5">
          <div>
            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#9A7B48] block">
              Estimated Transportation Fare
            </span>
            <span className="text-xs text-zinc-500">{vehicle.name}</span>
          </div>
          <span className="font-serif text-2xl font-bold text-zinc-900">
            {!vehicle.instantPrice ? 'Custom quote' : Number(estTotal) > 0 ? `$${Number(estTotal).toFixed(2)}` : <span className="text-sm font-sans font-medium text-zinc-500">Enter your trip</span>}
          </span>
        </div>
        {!vehicle.instantPrice && (
          <p className="text-xs text-zinc-600 leading-relaxed">
            Stretch limousine trips are priced per event. Send your request and we will confirm your all-inclusive price before you pay anything.
          </p>
        )}

        <div className={`space-y-1 text-xs text-zinc-600 ${vehicle.instantPrice ? '' : 'hidden'}`}>
          {isHourly ? (
            <>
              <div className="flex justify-between">
                <span>Base Transportation Fare (3 hrs @ $125/hr):</span>
                <span className="font-semibold text-zinc-900">$375.00</span>
              </div>
              {addlTime > 0 && (
                <div className="flex justify-between">
                  <span>Additional Time ({((billedHours - 3) / 0.5).toFixed(0)} × 30-min @ $62.50):</span>
                  <span className="font-semibold text-zinc-900">${Number(addlTime).toFixed(2)}</span>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="flex justify-between">
                <span>Base Transportation Fare:</span>
                <span className="font-semibold text-zinc-900">${Number(baseFare).toFixed(2)}</span>
              </div>
            </>
          )}
          <div className="flex justify-between">
            <span>Garage Travel Time:</span>
            <span>Added for your pickup location</span>
          </div>
          <div className="flex justify-between">
            <span>Tolls &amp; Parking:</span>
            <span>Additional if applicable</span>
          </div>
          <div className="flex justify-between">
            <span>Driver Gratuity:</span>
            <span>Optional (post-trip, separate)</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => setFormData((p) => ({ ...p, payment_method: 'card' }))}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
              formData.payment_method === 'card'
                ? 'bg-zinc-900 border-zinc-900 text-white'
                : 'bg-white border-zinc-200 text-zinc-700 hover:border-zinc-300'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Credit / Debit Card</span>
          </button>
          <button
            type="button"
            onClick={() => setFormData((p) => ({ ...p, payment_method: 'cash' }))}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
              formData.payment_method === 'cash'
                ? 'bg-zinc-900 border-zinc-900 text-white'
                : 'bg-white border-zinc-200 text-zinc-700 hover:border-zinc-300'
            }`}
          >
            <Banknote className="w-3.5 h-3.5" />
            <span>Cash</span>
          </button>
        </div>
      </div>

      {/* Prominent Book My Ride Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 rounded-xl bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-60 min-h-[52px]"
      >
        <span>{loading ? 'Submitting...' : 'Book My Ride'}</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      <p className="text-[11px] text-zinc-500 text-center flex items-center justify-center gap-1.5">
        <ShieldCheck className="w-3.5 h-3.5 text-[#9A7B48]" />
        <span>Gratuity is always optional and never charged automatically.</span>
      </p>
      <p className="text-[11px] text-zinc-500 text-center">
        By booking you agree to our <Link to="/terms-and-conditions" className="underline hover:text-[#9A7B48]">Terms</Link> and{' '}
        <Link to="/passenger-rules" className="underline hover:text-[#9A7B48]">Passenger Rules</Link>.
      </p>
    </form>
  );
};

export default MultiStepBookingForm;
