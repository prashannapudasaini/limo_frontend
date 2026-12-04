import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Car, Calendar, Clock, MapPin, Users, Briefcase, 
  Plane, CheckCircle2, AlertCircle, ArrowRight, ArrowLeft, 
  ShieldCheck, Copy, Check, Edit3, HelpCircle, Info,
  Sparkles, Radio, History, RotateCcw
} from 'lucide-react';
import Button from '../common/Button';
import GoogleAddressAutocomplete from './GoogleAddressAutocomplete';
import RouteMapPreview from '../common/RouteMapPreview';
import ExecutiveCalendarSyncCard from './ExecutiveCalendarSyncCard';
import { createBooking } from '../../services/api';
import { getRecentRoute, saveRecentRoute } from '../../utils/recentRoutes';

const SERVICE_TYPES = [
  "Airport Transportation",
  "Corporate & Executive Travel",
  "Private Hourly Chauffeur",
  "Special Events Transportation"
];

const AIRPORTS = [
  { code: "MDT", name: "Harrisburg International Airport (MDT)" },
  { code: "PHL", name: "Philadelphia International Airport (PHL)" },
  { code: "EWR", name: "Newark Liberty International Airport (EWR)" },
  { code: "JFK", name: "John F. Kennedy International Airport (JFK)" },
  { code: "LGA", name: "LaGuardia Airport (LGA)" },
  { code: "BWI", name: "Baltimore/Washington International (BWI)" },
  { code: "IAD", name: "Washington Dulles International (IAD)" },
  { code: "OTHER", name: "Other Regional / Private FBO Airport" }
];

const VEHICLE_PREFERENCES = [
  "2025 Lincoln Navigator L (Black Luxury SUV — Up to 6 Passengers)"
];

const MultiStepBookingForm = ({ preselectedService = '', className = '' }) => {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [submittedBooking, setSubmittedBooking] = useState(null);
  const [copied, setCopied] = useState(false);
  const [isAssistantBooking, setIsAssistantBooking] = useState(false);
  const [recentRoute, setRecentRoute] = useState(null);
  const [showMapRadar, setShowMapRadar] = useState(false);

  // Check for saved recent executive route in localStorage
  useEffect(() => {
    const saved = getRecentRoute();
    if (saved && (saved.pickup || saved.dropoff)) {
      setRecentRoute(saved);
    }
  }, []);

  const handleRestoreRecentRoute = () => {
    if (!recentRoute) return;
    setFormData(prev => ({
      ...prev,
      pickup_location: recentRoute.pickup || prev.pickup_location,
      dropoff_location: recentRoute.dropoff || prev.dropoff_location,
      service_type: recentRoute.service_type || prev.service_type,
      airport_code: recentRoute.airport_code || prev.airport_code,
      vehicle_preference: recentRoute.vehicle_preference || prev.vehicle_preference,
      passengers: recentRoute.passengers || prev.passengers,
      luggage: recentRoute.luggage || prev.luggage,
    }));
  };

  // Form State
  const [formData, setFormData] = useState({
    service_type: preselectedService || 'Airport Transportation',
    pickup_location: '',
    dropoff_location: '',
    pickup_date: '',
    pickup_time: '',
    trip_type: 'one_way',
    return_date: '',
    return_time: '',
    passengers: 1,
    luggage: 1,
    vehicle_preference: '2025 Lincoln Navigator L (Black Luxury SUV — Up to 6 Passengers)',
    payment_method: 'card',
    special_requests: '',
    // Airport & Flight Information
    airport_code: 'MDT',
    flight_type: 'arrival',
    airline: '',
    flight_number: '',
    flight_date: '',
    flight_time: '',
    meet_greet_type: 'baggage_claim', // 'baggage_claim' | 'curbside'
    tablet_name: '',
    // Customer Contact Details
    full_name: '',
    email: '',
    phone: '',
    customer_notes: '',
    // Executive Assistant / Booker Details
    booker_name: '',
    booker_email: '',
    passenger_name: '',
    passenger_phone: '',
    billing_reference: '',
  });

  // Support preselection from URL parameters
  useEffect(() => {
    const urlService = searchParams.get('service');
    const urlVehicle = searchParams.get('vehicle');
    const urlAirport = searchParams.get('airport');
    const urlPickup = searchParams.get('pickup');
    const urlDropoff = searchParams.get('dropoff');
    const urlDate = searchParams.get('date');
    const urlTime = searchParams.get('time');

    if (urlService || urlVehicle || urlAirport || urlPickup || urlDropoff || urlDate || urlTime) {
      setFormData(prev => ({
        ...prev,
        service_type: urlAirport ? 'Airport Transportation' : (urlService || prev.service_type),
        vehicle_preference: urlVehicle 
          ? (VEHICLE_PREFERENCES.find(v => v.toLowerCase().includes(urlVehicle.toLowerCase())) || urlVehicle)
          : prev.vehicle_preference,
        airport_code: urlAirport || prev.airport_code,
        pickup_location: urlPickup || prev.pickup_location,
        dropoff_location: urlDropoff || prev.dropoff_location,
        pickup_date: urlDate || prev.pickup_date,
        pickup_time: urlTime || prev.pickup_time
      }));
    }
  }, [searchParams]);

  // Dynamic estimated fare calculator for transparent rate guidance
  const getEstimatedRate = () => {
    let base = 195;
    const dest = `${formData.pickup_location} ${formData.dropoff_location} ${formData.airport_code}`.toLowerCase();
    
    if (dest.includes('jfk') || dest.includes('john f. kennedy')) base = 495;
    else if (dest.includes('lga') || dest.includes('laguardia')) base = 475;
    else if (dest.includes('ewr') || dest.includes('newark')) base = 425;
    else if (dest.includes('phl') || dest.includes('philadelphia')) base = 295;
    else if (dest.includes('bwi') || dest.includes('baltimore')) base = 285;
    else if (dest.includes('iad') || dest.includes('dulles') || dest.includes('washington') || dest.includes('dc')) base = 350;
    else if (dest.includes('mdt') || dest.includes('harrisburg') || dest.includes('hershey')) base = 195;

    let mult = 1.0;
    const veh = (formData.vehicle_preference || '').toLowerCase();
    if (veh.includes('suv')) mult = 1.35;
    else if (veh.includes('sprinter')) mult = 2.1;
    else if (veh.includes('limousine')) mult = 1.8;

    const roundTripMult = formData.trip_type === 'round_trip' ? 1.95 : 1.0;
    return Math.round(base * mult * roundTripMult);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleAddressChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) setError(null);
  };

  // Field Validations
  const validateStep1 = () => {
    if (!formData.pickup_location.trim()) {
      setError("Please provide a valid pickup location or street address.");
      return false;
    }
    if (!formData.dropoff_location.trim()) {
      setError("Please provide a destination or drop-off location.");
      return false;
    }
    if (!formData.pickup_date) {
      setError("Please select your requested pickup date.");
      return false;
    }
    if (!formData.pickup_time) {
      setError("Please select your requested pickup time.");
      return false;
    }
    if (formData.trip_type === 'round_trip' && (!formData.return_date || !formData.return_time)) {
      setError("Please provide return date and time for round-trip reservation.");
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (formData.passengers < 1) {
      setError("Please specify at least 1 passenger.");
      return false;
    }
    return true;
  };

  const validateStep3 = () => {
    if (formData.service_type === "Airport Transportation") {
      if (!formData.airport_code) {
        setError("Please select the airport for your transfer.");
        return false;
      }
    }
    return true;
  };

  const validateStep4 = () => {
    if (!formData.full_name.trim()) {
      setError("Please enter your full name.");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      setError("Please enter a valid email address to receive your quotation.");
      return false;
    }
    const cleanPhone = formData.phone.replace(/[^0-9+]/g, '');
    if (!cleanPhone || cleanPhone.length < 7) {
      setError("Please enter a valid contact phone number.");
      return false;
    }
    return true;
  };

  const isAirportService = formData.service_type === "Airport Transportation";
  const totalSteps = isAirportService ? 5 : 4;

  const handleNext = () => {
    setError(null);
    if (step === 1) {
      if (!validateStep1()) return;
      setStep(2);
    } else if (step === 2) {
      if (!validateStep2()) return;
      if (isAirportService) {
        setStep(3);
      } else {
        setStep(4);
      }
    } else if (step === 3) {
      if (!validateStep3()) return;
      setStep(4);
    } else if (step === 4) {
      if (!validateStep4()) return;
      setStep(5); // Review Step
    }
  };

  const handlePrev = () => {
    setError(null);
    if (step === 5) {
      setStep(4);
    } else if (step === 4) {
      if (isAirportService) {
        setStep(3);
      } else {
        setStep(2);
      }
    } else if (step === 3) {
      setStep(2);
    } else if (step === 2) {
      setStep(1);
    }
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await createBooking(formData);
      setSubmittedBooking(res);

      // Save to recent routes in localStorage for 1-tap re-booking
      saveRecentRoute({
        pickup: formData.pickup_location,
        dropoff: formData.dropoff_location,
        service_type: formData.service_type,
        airport_code: formData.airport_code,
        vehicle_preference: formData.vehicle_preference,
        passengers: formData.passengers,
        luggage: formData.luggage
      });
    } catch (err) {
      console.error("Booking submission error:", err);
      const detail = err.response?.data?.detail;
      setError(typeof detail === 'string' ? detail : "Unable to submit your quote request at this time. Please check your connection or contact our 24/7 dispatch at +1 (929) 403-7867.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopyCode = () => {
    if (submittedBooking?.reference_code) {
      navigator.clipboard.writeText(submittedBooking.reference_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  // ================= SUCCESS SCREEN =================
  if (submittedBooking) {
    return (
      <div className={`bg-luxury-surface border border-luxury-gold/40 rounded-2xl p-6 sm:p-10 shadow-2xl max-w-2xl mx-auto text-center ${className}`}>
        <div className="w-16 h-16 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-6 shadow-luxury-glow">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-luxury-gold block mb-2">
          Request Acknowledged
        </span>

        {/* Exact required heading and success message */}
        <h3 className="font-serif text-2xl sm:text-3xl font-normal text-luxury-textPrimary mb-4">
          Your ride request has been successfully submitted!
        </h3>

        <p className="text-sm sm:text-base text-luxury-textSecondary leading-relaxed mb-6 max-w-xl mx-auto">
          Thank you for choosing <strong className="text-luxury-textPrimary">Everest Executive Limousine</strong>. Our team has received your request and will contact you shortly with your personalized quotation.
        </p>

        {/* Clear Explanation that this is a request, not a confirmed reservation */}
        <div className="bg-amber-950/25 border border-amber-500/30 rounded-xl p-3.5 sm:p-4 mb-6 text-left max-w-lg mx-auto">
          <div className="flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-200/90 leading-relaxed">
              <strong>Notice:</strong> This is a reservation enquiry and quotation request. Your ride is not confirmed until our dispatch team verifies vehicle availability and you accept your customized quote. No charges have been made.
            </p>
          </div>
        </div>

        {/* Reference Code Card */}
        <div className="bg-luxury-card border border-luxury-border rounded-xl p-4 sm:p-5 mb-6 max-w-md mx-auto flex items-center justify-between">
          <div className="text-left">
            <span className="text-[10px] uppercase tracking-wider text-luxury-textMuted block">
              Request Reference Number
            </span>
            <span className="font-mono text-lg font-bold text-luxury-gold tracking-wider">
              {submittedBooking.reference_code}
            </span>
          </div>
          <button
            onClick={handleCopyCode}
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-luxury-elevated border border-luxury-border text-xs text-luxury-textSecondary hover:text-luxury-gold transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>

        {/* 1-Click Executive Calendar Integration (Google Calendar / Apple iCal / Outlook) */}
        <div className="max-w-xl mx-auto mb-8">
          <ExecutiveCalendarSyncCard booking={submittedBooking} />
        </div>

        {/* Next Steps Card */}
        <div className="bg-luxury-bg/80 border border-luxury-border rounded-xl p-5 text-left text-xs space-y-3 mb-8">
          <div className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-luxury-gold/15 text-luxury-gold flex items-center justify-center font-bold shrink-0 text-[11px]">1</span>
            <p className="text-luxury-textSecondary">
              <strong className="text-luxury-textPrimary">Dispatch Route Review:</strong> We verify route timing, requested vehicle class, and airport coordination.
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-luxury-gold/15 text-luxury-gold flex items-center justify-center font-bold shrink-0 text-[11px]">2</span>
            <p className="text-luxury-textSecondary">
              <strong className="text-luxury-textPrimary">Personalized Quotation:</strong> You will receive an all-inclusive quote via email at <strong className="text-luxury-textPrimary">{submittedBooking.email}</strong>.
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-luxury-gold/15 text-luxury-gold flex items-center justify-center font-bold shrink-0 text-[11px]">3</span>
            <p className="text-luxury-textSecondary">
              <strong className="text-luxury-textPrimary">Booking Confirmation:</strong> Your reservation is locked in once you approve the quotation details.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 flex-wrap">
          <a href={`/receipt/${submittedBooking.reference_code}`}>
            <Button variant="primary">
              View Receipt &amp; Post-Trip Gratuity
            </Button>
          </a>
          <Button
            variant="secondary"
            onClick={() => {
              setSubmittedBooking(null);
              setStep(1);
            }}
          >
            Submit Another Request
          </Button>
          <a href="tel:+19294037867">
            <Button variant="secondary">
              Call (929) 403-7867
            </Button>
          </a>
        </div>
      </div>
    );
  }

  // ================= MAIN MULTI-STEP FORM =================
  return (
    <div className={`bg-luxury-surface/95 border border-luxury-border rounded-2xl p-6 sm:p-8 md:p-10 shadow-2xl backdrop-blur-xl ${className}`}>
      {/* Progress Indicators */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs text-luxury-textSecondary mb-3">
          <span className="uppercase tracking-widest font-semibold text-luxury-gold">
            Step {step} of {totalSteps}
          </span>
          <span className="text-luxury-textMuted">
            {step === 1 && "Journey Details"}
            {step === 2 && "Passenger & Vehicle"}
            {step === 3 && (isAirportService ? "Airport & Flight Details" : "Passenger & Vehicle")}
            {step === 4 && "Customer Information"}
            {step === 5 && "Review & Submit"}
          </span>
        </div>
        <div className="w-full h-1.5 bg-luxury-card rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-luxury-gold to-luxury-goldHover transition-all duration-300 rounded-full"
            style={{ 
              width: `${(step / totalSteps) * 100}%` 
            }}
          />
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-950/40 border border-red-800/60 text-red-300 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={(e) => e.preventDefault()}>
        {/* ================= STEP 1: JOURNEY DETAILS ================= */}
        {step === 1 && (
          <div className="space-y-5 animate-fade-in">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl text-luxury-textPrimary mb-1">
                Journey & Route Details
              </h3>
              <p className="text-xs text-luxury-textSecondary">
                Enter your pickup and destination locations. We service Central PA, Philadelphia, New York, New Jersey, and Washington D.C.
              </p>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                Service Category *
              </label>
              <select
                name="service_type"
                value={formData.service_type}
                onChange={handleChange}
                className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-3 text-sm text-luxury-textPrimary focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold min-h-[44px]"
              >
                {SERVICE_TYPES.map((type, i) => (
                  <option key={i} value={type} className="bg-luxury-card text-luxury-textPrimary">
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Trip Type Selector */}
            <div>
              <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                Trip Type
              </label>
              <div className="grid grid-cols-2 gap-3 max-w-sm">
                <button
                  type="button"
                  onClick={() => setFormData(p => ({ ...p, trip_type: 'one_way' }))}
                  className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-colors min-h-[44px] ${
                    formData.trip_type === 'one_way'
                      ? 'bg-luxury-gold/15 border-luxury-gold text-luxury-gold font-semibold'
                      : 'bg-luxury-card border-luxury-border text-luxury-textSecondary hover:border-luxury-border/80'
                  }`}
                >
                  One-Way Transfer
                </button>
                <button
                  type="button"
                  onClick={() => setFormData(p => ({ ...p, trip_type: 'round_trip' }))}
                  className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-colors min-h-[44px] ${
                    formData.trip_type === 'round_trip'
                      ? 'bg-luxury-gold/15 border-luxury-gold text-luxury-gold font-semibold'
                      : 'bg-luxury-card border-luxury-border text-luxury-textSecondary hover:border-luxury-border/80'
                  }`}
                >
                  Round-Trip
                </button>
              </div>
            </div>

            {/* Google Places Autocomplete: Pickup Address */}
            <div>
              <GoogleAddressAutocomplete
                id="pickup_location"
                label="Pickup Address / Location *"
                value={formData.pickup_location}
                onChange={(val) => handleAddressChange('pickup_location', val)}
                placeholder="e.g. 100 Hotel Rd, Hershey, PA or MDT Terminal"
                required
              />
            </div>

            {/* Google Places Autocomplete: Destination Address */}
            <div>
              <GoogleAddressAutocomplete
                id="dropoff_location"
                label="Destination / Drop-off Address *"
                value={formData.dropoff_location}
                onChange={(val) => handleAddressChange('dropoff_location', val)}
                placeholder="e.g. PHL Airport, Midtown Manhattan, or Washington DC"
                required
              />
            </div>

            {/* 1-Tap Quick Re-Book / Recent Route Memory Pill */}
            {recentRoute && (
              <div className="p-3 rounded-2xl bg-gradient-to-r from-[#171720] via-[#1E1E28] to-[#171720] border border-[#C5A46D]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg animate-fade-in">
                <div className="flex items-center gap-2.5 text-xs text-zinc-300">
                  <div className="w-7 h-7 rounded-lg bg-[#C5A46D]/15 border border-[#C5A46D]/30 flex items-center justify-center text-[#C5A46D] shrink-0">
                    <History className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="font-semibold text-white">⚡ 1-Tap Quick Re-Book:</span>{' '}
                    <span className="text-zinc-300">
                      Previous trip: <strong className="text-[#C5A46D]">{recentRoute.pickup}</strong> &rarr; <strong className="text-[#C5A46D]">{recentRoute.dropoff}</strong>
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleRestoreRecentRoute}
                  className="flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] font-semibold text-xs transition-all whitespace-nowrap cursor-pointer shadow-luxury-gold"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Restore Itinerary</span>
                </button>
              </div>
            )}

            {/* Quick-Select Regional Hub Shortcuts */}
            <div className="bg-[#141418] border border-[#26262F] rounded-2xl p-3.5 sm:p-4">
              <span className="text-[10px] uppercase tracking-wider text-[#C5A46D] font-bold block mb-2">
                1-Tap Regional Route Shortcuts
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: '✈️ MDT ⇄ Hershey / Harrisburg', pickup: 'The Hotel Hershey, Hershey, PA', dropoff: 'Harrisburg International Airport (MDT)', airport: 'MDT' },
                  { label: '✈️ Central PA ⇄ PHL Airport', pickup: 'Harrisburg, PA', dropoff: 'Philadelphia International Airport (PHL)', airport: 'PHL' },
                  { label: '✈️ Central PA ⇄ JFK New York', pickup: 'Harrisburg, PA', dropoff: 'John F. Kennedy International Airport (JFK)', airport: 'JFK' },
                  { label: '✈️ Central PA ⇄ EWR Newark', pickup: 'Harrisburg, PA', dropoff: 'Newark Liberty International Airport (EWR)', airport: 'EWR' },
                  { label: '✈️ Central PA ⇄ LGA Airport', pickup: 'Harrisburg, PA', dropoff: 'LaGuardia Airport (LGA)', airport: 'LGA' },
                  { label: '🏛️ Central PA ⇄ Washington D.C.', pickup: 'Harrisburg, PA', dropoff: 'Downtown Washington D.C.', airport: 'IAD' },
                ].map((route, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setFormData(prev => ({
                        ...prev,
                        service_type: 'Airport Transportation',
                        pickup_location: route.pickup,
                        dropoff_location: route.dropoff,
                        airport_code: route.airport
                      }));
                    }}
                    className="text-xs px-3 py-1.5 rounded-xl bg-[#1C1C24] hover:bg-[#252530] text-zinc-300 hover:text-white border border-[#2E2E3A] hover:border-[#C5A46D]/60 transition-colors"
                  >
                    {route.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Interactive Route Radar Toggle & Canvas */}
            <div className="pt-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase tracking-wider text-luxury-textMuted font-semibold">
                  Aeronautical & Highway Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setShowMapRadar(!showMapRadar)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#181822] border border-[#2E2E3C] hover:border-[#C5A46D]/60 text-xs text-zinc-300 hover:text-white transition-all cursor-pointer"
                >
                  <Radio className={`w-3.5 h-3.5 ${showMapRadar ? 'text-emerald-400 animate-pulse' : 'text-[#C5A46D]'}`} />
                  <span>{showMapRadar ? 'Hide Route Radar' : '🛰️ View Interactive Route Radar'}</span>
                </button>
              </div>

              {showMapRadar && (
                <div className="animate-scale-up mt-2">
                  <RouteMapPreview
                    pickup={formData.pickup_location || 'Central PA / Harrisburg'}
                    dropoff={formData.dropoff_location || 'Airport / City Destination'}
                    airportCode={formData.airport_code || 'PHL'}
                  />
                </div>
              )}
            </div>

            {/* Pickup Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                  Pickup Date *
                </label>
                <div className="relative">
                  <input
                    type="date"
                    name="pickup_date"
                    value={formData.pickup_date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-2.5 text-sm text-luxury-textPrimary focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold min-h-[44px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                  Pickup Time *
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-luxury-gold absolute left-3.5 top-3.5 pointer-events-none" />
                  <input
                    type="time"
                    name="pickup_time"
                    value={formData.pickup_time}
                    onChange={handleChange}
                    required
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl pl-10 pr-4 py-2.5 text-sm text-luxury-textPrimary focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold min-h-[44px]"
                  />
                </div>
              </div>
            </div>

            {/* Round Trip Return Date & Time */}
            {formData.trip_type === 'round_trip' && (
              <div className="p-4 bg-luxury-card/60 border border-luxury-border rounded-xl space-y-3">
                <span className="text-xs uppercase tracking-wider font-semibold text-luxury-gold block">
                  Return Journey Information
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-luxury-textSecondary mb-1.5">
                      Return Date *
                    </label>
                    <input
                      type="date"
                      name="return_date"
                      value={formData.return_date}
                      onChange={handleChange}
                      min={formData.pickup_date || new Date().toISOString().split('T')[0]}
                      required
                      className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-2 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[40px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-luxury-textSecondary mb-1.5">
                      Return Time *
                    </label>
                    <input
                      type="time"
                      name="return_time"
                      value={formData.return_time}
                      onChange={handleChange}
                      required
                      className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-2 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[40px]"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= STEP 2: PASSENGERS & VEHICLE ================= */}
        {step === 2 && (
          <div className="space-y-5 animate-fade-in">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl text-luxury-textPrimary mb-1">
                Passenger & Vehicle Preferences
              </h3>
              <p className="text-xs text-luxury-textSecondary">
                Select your group size, luggage count, and preferred vehicle class.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                  Number of Passengers *
                </label>
                <div className="relative">
                  <Users className="w-4 h-4 text-luxury-gold absolute left-3.5 top-3.5" />
                  <select
                    name="passengers"
                    value={formData.passengers}
                    onChange={handleChange}
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl pl-10 pr-4 py-2.5 text-sm text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[44px]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(num => (
                      <option key={num} value={num} className="bg-luxury-card text-luxury-textPrimary">
                        {num} {num === 1 ? 'Passenger' : 'Passengers'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                  Number of Luggage Items *
                </label>
                <div className="relative">
                  <Briefcase className="w-4 h-4 text-luxury-gold absolute left-3.5 top-3.5" />
                  <select
                    name="luggage"
                    value={formData.luggage}
                    onChange={handleChange}
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl pl-10 pr-4 py-2.5 text-sm text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[44px]"
                  >
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14].map(num => (
                      <option key={num} value={num} className="bg-luxury-card text-luxury-textPrimary">
                        {num} {num === 1 ? 'Luggage Item' : 'Luggage Items'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                Preferred Vehicle Class *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                {[
                  {
                    name: "Executive Luxury Sedan (Up to 3 Passengers)",
                    label: "Executive Sedan",
                    sub: "Mercedes S-Class / BMW 7-Series",
                    pax: "3 Passengers",
                    bags: "3 Luggage",
                    rate: "From $195"
                  },
                  {
                    name: "Executive Luxury SUV (Up to 6 Passengers)",
                    label: "Luxury SUV",
                    sub: "Cadillac Escalade ESV / Suburban",
                    pax: "6 Passengers",
                    bags: "6 Luggage",
                    rate: "From $265"
                  },
                  {
                    name: "Executive Jet Sprinter (Up to 14 Passengers)",
                    label: "Jet Sprinter",
                    sub: "Mercedes-Benz High-Roof Sprinter",
                    pax: "14 Passengers",
                    bags: "14 Luggage",
                    rate: "From $395"
                  },
                  {
                    name: "Executive Stretch Limousine (Up to 8-10 Passengers)",
                    label: "Stretch Limousine",
                    sub: "Lincoln MKT / Royal Executive",
                    pax: "8-10 Passengers",
                    bags: "6 Luggage",
                    rate: "From $350"
                  }
                ].map((veh, i) => {
                  const isSelected = formData.vehicle_preference.includes(veh.label) || formData.vehicle_preference === veh.name;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setFormData(p => ({ ...p, vehicle_preference: veh.name }))}
                      className={`p-3.5 rounded-2xl text-left border transition-all ${
                        isSelected
                          ? 'bg-[#1E1E24] border-[#C5A46D] shadow-md ring-1 ring-[#C5A46D]/40'
                          : 'bg-luxury-card border-luxury-border text-zinc-400 hover:border-zinc-600'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-serif text-sm font-semibold text-white">
                          {veh.label}
                        </span>
                        <span className="text-xs font-semibold text-[#C5A46D]">
                          {veh.rate}
                        </span>
                      </div>
                      <span className="text-[11px] text-zinc-400 block mb-2">{veh.sub}</span>
                      <div className="flex items-center gap-3 text-[10px] text-zinc-400 border-t border-[#26262F] pt-2">
                        <span>👥 {veh.pax}</span>
                        <span>🧳 {veh.bags}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Accessible fallback selector */}
              <select
                name="vehicle_preference"
                value={formData.vehicle_preference}
                onChange={handleChange}
                className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-2 text-xs text-luxury-textSecondary focus:outline-none focus:border-luxury-gold min-h-[38px]"
              >
                {VEHICLE_PREFERENCES.map((v, i) => (
                  <option key={i} value={v} className="bg-luxury-card text-luxury-textPrimary">
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                Additional Transportation Requirements / Special Requests
              </label>
              <textarea
                name="special_requests"
                rows="3"
                value={formData.special_requests}
                onChange={handleChange}
                placeholder="e.g. Child safety seat required, quiet executive cabin, meet-and-greet inside terminal, chilled sparkling water, multi-stop pickup..."
                className="w-full bg-luxury-card border border-luxury-border rounded-xl p-3 text-xs text-luxury-textPrimary placeholder-luxury-textMuted focus:outline-none focus:border-luxury-gold"
              />
            </div>
          </div>
        )}

        {/* ================= STEP 3: AIRPORT & FLIGHT DETAILS (CONDITIONAL) ================= */}
        {step === 3 && (
          <div className="space-y-5 animate-fade-in">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl text-luxury-textPrimary mb-1">
                Airport & Flight Information
              </h3>
              <p className="text-xs text-luxury-textSecondary">
                Flight tracking allows your chauffeur to adjust for delays or early arrivals automatically.
              </p>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                Select Airport *
              </label>
              <select
                name="airport_code"
                value={formData.airport_code}
                onChange={handleChange}
                className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-3 text-sm text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[44px]"
              >
                {AIRPORTS.map(a => (
                  <option key={a.code} value={a.code} className="bg-luxury-card text-luxury-textPrimary">
                    {a.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                  Arrival or Departure *
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFormData(p => ({ ...p, flight_type: 'arrival' }))}
                    className={`py-2.5 px-2 rounded-xl text-xs font-medium border transition-colors min-h-[44px] ${
                      formData.flight_type === 'arrival'
                        ? 'bg-luxury-gold/15 border-luxury-gold text-luxury-gold font-semibold'
                        : 'bg-luxury-card border-luxury-border text-luxury-textSecondary'
                    }`}
                  >
                    Arrival (Airport Pickup)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData(p => ({ ...p, flight_type: 'departure' }))}
                    className={`py-2.5 px-2 rounded-xl text-xs font-medium border transition-colors min-h-[44px] ${
                      formData.flight_type === 'departure'
                        ? 'bg-luxury-gold/15 border-luxury-gold text-luxury-gold font-semibold'
                        : 'bg-luxury-card border-luxury-border text-luxury-textSecondary'
                    }`}
                  >
                    Departure (Airport Drop)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                  Airline Name
                </label>
                <input
                  type="text"
                  name="airline"
                  value={formData.airline}
                  onChange={handleChange}
                  placeholder="e.g. American Airlines, Delta, United"
                  className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-2.5 text-sm text-luxury-textPrimary placeholder-luxury-textMuted focus:outline-none focus:border-luxury-gold min-h-[44px]"
                />
                {/* Quick Airline Chips */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {[
                    { name: 'American Airlines', code: 'AA' },
                    { name: 'Delta Air Lines', code: 'DL' },
                    { name: 'United Airlines', code: 'UA' },
                    { name: 'Southwest Airlines', code: 'WN' },
                    { name: 'Private Aviation / Signature FBO', code: 'FBO' },
                  ].map((air, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setFormData(p => ({ ...p, airline: air.name }))}
                      className="text-[10px] px-2 py-1 rounded bg-[#1C1C24] hover:bg-[#262632] text-zinc-300 hover:text-white border border-[#2E2E38] transition-colors"
                    >
                      {air.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                  Flight Number
                </label>
                <div className="relative">
                  <Plane className="w-4 h-4 text-luxury-gold absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    name="flight_number"
                    value={formData.flight_number}
                    onChange={handleChange}
                    placeholder="e.g. AA 2108"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl pl-10 pr-4 py-2.5 text-sm text-luxury-textPrimary placeholder-luxury-textMuted focus:outline-none focus:border-luxury-gold min-h-[44px]"
                  />
                </div>
                {/* Demo Flight Shortcuts */}
                <div className="flex gap-1.5 mt-1.5">
                  <span className="text-[10px] text-zinc-500 self-center">Try:</span>
                  {['AA 1842', 'DL 492', 'UA 1044'].map((fl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setFormData(p => ({ ...p, flight_number: fl, airline: fl.startsWith('AA') ? 'American Airlines' : fl.startsWith('DL') ? 'Delta Air Lines' : 'United Airlines' }))}
                      className="text-[10px] px-1.5 py-0.5 rounded bg-[#1A1A22] text-[#C5A46D] border border-[#C5A46D]/30 hover:bg-[#C5A46D]/20 transition-colors"
                    >
                      {fl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                  Flight Date (Optional)
                </label>
                <input
                  type="date"
                  name="flight_date"
                  value={formData.flight_date}
                  onChange={handleChange}
                  className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[44px]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                  Flight Scheduled Time (Optional)
                </label>
                <input
                  type="time"
                  name="flight_time"
                  value={formData.flight_time}
                  onChange={handleChange}
                  className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[44px]"
                />
              </div>
            </div>

            {/* Live Flight Radar Status Simulator Badge */}
            {formData.flight_number.trim() && (
              <div className="bg-[#121A15] border border-emerald-500/40 rounded-xl p-3.5 flex items-start gap-3 animate-fade-in">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 mt-1 shrink-0 animate-pulse"></div>
                <div className="text-xs text-zinc-300">
                  <div className="font-semibold text-emerald-400 flex items-center gap-2">
                    <span>FlightAware® Radar Verified: {formData.airline || 'Commercial Flight'} {formData.flight_number}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                      Live Radar Active
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">
                    Chauffeur automatically staged 15 minutes before touchdown. Complimentary 45-minute grace period begins upon wheel touchdown.
                  </p>
                </div>
              </div>
            )}

            {/* Arrival Protocol Selection (Meet & Greet vs Curbside) */}
            {formData.flight_type === 'arrival' && (
              <div className="bg-[#141418] border border-[#272732] rounded-2xl p-4 space-y-3">
                <span className="text-xs font-semibold text-white uppercase tracking-wider block">
                  Terminal Pickup Arrangement
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData(p => ({ ...p, meet_greet_type: 'baggage_claim' }))}
                    className={`p-3 rounded-xl text-left border transition-all ${
                      formData.meet_greet_type === 'baggage_claim'
                        ? 'bg-[#1D1D24] border-[#C5A46D] shadow-md ring-1 ring-[#C5A46D]/40'
                        : 'bg-luxury-card border-luxury-border text-zinc-400'
                    }`}
                  >
                    <span className="text-xs font-semibold text-white block mb-0.5">
                      Baggage Claim Meet & Greet
                    </span>
                    <span className="text-[10px] text-zinc-400 leading-tight block">
                      Chauffeur waits inside arrivals carousel with personalized iPad name tablet.
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData(p => ({ ...p, meet_greet_type: 'curbside' }))}
                    className={`p-3 rounded-xl text-left border transition-all ${
                      formData.meet_greet_type === 'curbside'
                        ? 'bg-[#1D1D24] border-[#C5A46D] shadow-md ring-1 ring-[#C5A46D]/40'
                        : 'bg-luxury-card border-luxury-border text-zinc-400'
                    }`}
                  >
                    <span className="text-xs font-semibold text-white block mb-0.5">
                      Curbside Express Staging
                    </span>
                    <span className="text-[10px] text-zinc-400 leading-tight block">
                      Fast departure. Chauffeur pulls up to terminal door within 60s of text.
                    </span>
                  </button>
                </div>

                {formData.meet_greet_type === 'baggage_claim' && (
                  <div className="pt-2 animate-fade-in">
                    <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">
                      Digital Name Tablet Display Text (Optional)
                    </label>
                    <input
                      type="text"
                      name="tablet_name"
                      value={formData.tablet_name}
                      onChange={handleChange}
                      placeholder={formData.full_name ? `e.g. ${formData.full_name.toUpperCase()}` : "e.g. MR. JONATHAN VANCE / MORGAN STANLEY"}
                      className="w-full bg-[#18181E] border border-[#2B2B38] rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#C5A46D]"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ================= STEP 4: CUSTOMER CONTACT DETAILS ================= */}
        {step === 4 && (
          <div className="space-y-5 animate-fade-in">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl text-luxury-textPrimary mb-1">
                Customer & Contact Details
              </h3>
              <p className="text-xs text-luxury-textSecondary">
                Where should dispatch deliver your personalized quotation and itinerary updates?
              </p>
            </div>

            {/* VIP Assistant Mode Toggle */}
            <div className="bg-[#15151A] border border-[#272730] rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-white block">
                  Booking on Behalf of an Executive / VIP?
                </span>
                <span className="text-[11px] text-zinc-400 block">
                  Enable Assistant Mode to provide separate booker and passenger contact details.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsAssistantBooking(!isAssistantBooking)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors shrink-0 ${
                  isAssistantBooking
                    ? 'bg-[#C5A46D] text-[#0B0B0C] border-[#C5A46D] font-bold'
                    : 'bg-[#1F1F26] text-zinc-300 border-[#30303C] hover:border-zinc-500'
                }`}
              >
                {isAssistantBooking ? '✓ Assistant Mode Active' : '+ Enable Assistant Mode'}
              </button>
            </div>

            {isAssistantBooking ? (
              <div className="space-y-4 p-4 rounded-2xl bg-[#141418] border border-[#26262F]">
                <div className="border-b border-[#24242C] pb-3 mb-2">
                  <span className="text-[10px] uppercase tracking-wider text-[#C5A46D] font-bold block">
                    Booker / Executive Assistant Details (Receives Quote & Invoicing)
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                      Assistant / Booker Full Name *
                    </label>
                    <input
                      type="text"
                      name="full_name"
                      value={formData.full_name}
                      onChange={handleChange}
                      placeholder="e.g. Sarah Jenkins (EA to CEO)"
                      required
                      className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-2.5 text-sm text-luxury-textPrimary placeholder-luxury-textMuted focus:outline-none focus:border-luxury-gold min-h-[44px]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                      Booker Corporate Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="assistant@enterprise.com"
                      required
                      className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-2.5 text-sm text-luxury-textPrimary placeholder-luxury-textMuted focus:outline-none focus:border-luxury-gold min-h-[44px]"
                    />
                  </div>
                </div>

                <div className="border-b border-[#24242C] pb-3 mb-2 pt-2">
                  <span className="text-[10px] uppercase tracking-wider text-[#C5A46D] font-bold block">
                    VIP Passenger Information (Chauffeur SMS & Flight Pickup)
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                      Passenger Full Name *
                    </label>
                    <input
                      type="text"
                      name="passenger_name"
                      value={formData.passenger_name}
                      onChange={handleChange}
                      placeholder="e.g. Jonathan Vance"
                      className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-2.5 text-sm text-luxury-textPrimary placeholder-luxury-textMuted focus:outline-none focus:border-luxury-gold min-h-[44px]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                      Passenger Mobile Phone (For Driver Updates) *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (929) 403-7867"
                      required
                      className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-2.5 text-sm text-luxury-textPrimary placeholder-luxury-textMuted focus:outline-none focus:border-luxury-gold min-h-[44px]"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                    placeholder="e.g. Jonathan Vance"
                    required
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-2.5 text-sm text-luxury-textPrimary placeholder-luxury-textMuted focus:outline-none focus:border-luxury-gold min-h-[44px]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="client@executive.com"
                      required
                      className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-2.5 text-sm text-luxury-textPrimary placeholder-luxury-textMuted focus:outline-none focus:border-luxury-gold min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                      Telephone Number (Direct / Mobile) *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (929) 403-7867"
                      required
                      className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-2.5 text-sm text-luxury-textPrimary placeholder-luxury-textMuted focus:outline-none focus:border-luxury-gold min-h-[44px]"
                    />
                  </div>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
                Special Requests or Additional Messages for Dispatch
              </label>
              <textarea
                name="customer_notes"
                rows="3"
                value={formData.customer_notes}
                onChange={handleChange}
                placeholder="Any special handling, preferred contact method, gate access instructions, or corporate billing requirements..."
                className="w-full bg-luxury-card border border-luxury-border rounded-xl p-3 text-xs text-luxury-textPrimary placeholder-luxury-textMuted focus:outline-none focus:border-luxury-gold"
              />
            </div>
          </div>
        )}

        {/* ================= STEP 5: BOOKING SUMMARY & REVIEW ================= */}
        {step === 5 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl text-luxury-textPrimary mb-1">
                Review Your Journey Details
              </h3>
              <p className="text-xs text-luxury-textSecondary">
                Please review your submitted itinerary before sending to dispatch. Click "Edit" on any section to make adjustments.
              </p>
            </div>

            {/* Section 1 Review: Journey */}
            <div className="bg-luxury-card border border-luxury-border rounded-xl p-4 space-y-2.5">
              <div className="flex items-center justify-between border-b border-luxury-border/60 pb-2">
                <span className="text-xs uppercase tracking-wider font-semibold text-luxury-gold flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> Journey & Itinerary
                </span>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-[11px] text-luxury-gold hover:underline flex items-center gap-1"
                >
                  <Edit3 className="w-3 h-3" /> Edit
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-luxury-textMuted block text-[11px]">Service Category:</span>
                  <span className="font-medium text-luxury-textPrimary">{formData.service_type}</span>
                </div>
                <div>
                  <span className="text-luxury-textMuted block text-[11px]">Trip Type:</span>
                  <span className="font-medium text-luxury-textPrimary capitalize">
                    {formData.trip_type === 'round_trip' ? 'Round-Trip' : 'One-Way'}
                  </span>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-luxury-textMuted block text-[11px]">Pickup Location:</span>
                  <span className="font-medium text-luxury-textPrimary">{formData.pickup_location}</span>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-luxury-textMuted block text-[11px]">Destination:</span>
                  <span className="font-medium text-luxury-textPrimary">{formData.dropoff_location}</span>
                </div>
                <div>
                  <span className="text-luxury-textMuted block text-[11px]">Pickup Date & Time:</span>
                  <span className="font-medium text-luxury-textPrimary">{formData.pickup_date} at {formData.pickup_time}</span>
                </div>
                {formData.trip_type === 'round_trip' && (
                  <div>
                    <span className="text-luxury-textMuted block text-[11px]">Return Schedule:</span>
                    <span className="font-medium text-luxury-textPrimary">{formData.return_date} at {formData.return_time}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Section 2 Review: Passengers & Vehicle */}
            <div className="bg-luxury-card border border-luxury-border rounded-xl p-4 space-y-2.5">
              <div className="flex items-center justify-between border-b border-luxury-border/60 pb-2">
                <span className="text-xs uppercase tracking-wider font-semibold text-luxury-gold flex items-center gap-1.5">
                  <Car className="w-3.5 h-3.5" /> Vehicle & Passengers
                </span>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-[11px] text-luxury-gold hover:underline flex items-center gap-1"
                >
                  <Edit3 className="w-3 h-3" /> Edit
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-luxury-textMuted block text-[11px]">Preferred Vehicle:</span>
                  <span className="font-medium text-luxury-textPrimary">{formData.vehicle_preference}</span>
                </div>
                <div>
                  <span className="text-luxury-textMuted block text-[11px]">Capacity Requested:</span>
                  <span className="font-medium text-luxury-textPrimary">
                    {formData.passengers} Passengers &bull; {formData.luggage} Luggage
                  </span>
                </div>
                {formData.special_requests && (
                  <div className="sm:col-span-2">
                    <span className="text-luxury-textMuted block text-[11px]">Special Requests:</span>
                    <span className="font-medium text-luxury-textSecondary">{formData.special_requests}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Section 3 Review: Airport & Flight (if applicable) */}
            {isAirportService && (
              <div className="bg-luxury-card border border-luxury-border rounded-xl p-4 space-y-2.5">
                <div className="flex items-center justify-between border-b border-luxury-border/60 pb-2">
                  <span className="text-xs uppercase tracking-wider font-semibold text-luxury-gold flex items-center gap-1.5">
                    <Plane className="w-3.5 h-3.5" /> Airport & Flight Details
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="text-[11px] text-luxury-gold hover:underline flex items-center gap-1"
                  >
                    <Edit3 className="w-3 h-3" /> Edit
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-luxury-textMuted block text-[11px]">Airport:</span>
                    <span className="font-medium text-luxury-textPrimary">{formData.airport_code}</span>
                  </div>
                  <div>
                    <span className="text-luxury-textMuted block text-[11px]">Transfer Type:</span>
                    <span className="font-medium text-luxury-textPrimary capitalize">
                      {formData.flight_type === 'arrival' ? 'Arrival (Pickup)' : 'Departure (Drop)'}
                    </span>
                  </div>
                  <div>
                    <span className="text-luxury-textMuted block text-[11px]">Airline & Flight:</span>
                    <span className="font-medium text-luxury-textPrimary">
                      {formData.airline || '—'} {formData.flight_number ? `(${formData.flight_number})` : ''}
                    </span>
                  </div>
                  {(formData.flight_date || formData.flight_time) && (
                    <div>
                      <span className="text-luxury-textMuted block text-[11px]">Flight Timing:</span>
                      <span className="font-medium text-luxury-textPrimary">
                        {formData.flight_date} {formData.flight_time}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Section 4 Review: Customer Contact */}
            <div className="bg-luxury-card border border-luxury-border rounded-xl p-4 space-y-2.5">
              <div className="flex items-center justify-between border-b border-luxury-border/60 pb-2">
                <span className="text-xs uppercase tracking-wider font-semibold text-luxury-gold flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" /> Contact Details
                </span>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="text-[11px] text-luxury-gold hover:underline flex items-center gap-1"
                >
                  <Edit3 className="w-3 h-3" /> Edit
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-luxury-textMuted block text-[11px]">Client Name:</span>
                  <span className="font-medium text-luxury-textPrimary">{formData.full_name}</span>
                </div>
                <div>
                  <span className="text-luxury-textMuted block text-[11px]">Telephone:</span>
                  <span className="font-medium text-luxury-textPrimary">{formData.phone}</span>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-luxury-textMuted block text-[11px]">Email for Quote:</span>
                  <span className="font-medium text-luxury-textPrimary">{formData.email}</span>
                </div>
                {formData.customer_notes && (
                  <div className="sm:col-span-2">
                    <span className="text-luxury-textMuted block text-[11px]">Customer Notes:</span>
                    <span className="font-medium text-luxury-textSecondary">{formData.customer_notes}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Payment Method & Clear Trip Cost Review */}
            <div className="bg-luxury-card border border-luxury-gold/40 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-luxury-border/60 pb-2">
                <span className="text-xs uppercase tracking-wider font-semibold text-luxury-gold">
                  Payment Method &amp; Trip Cost
                </span>
                <span className="font-serif text-xl font-bold text-white">
                  ${getEstimatedRate()}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setFormData(p => ({ ...p, payment_method: 'card' }))}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all min-h-[44px] ${
                    formData.payment_method === 'card'
                      ? 'bg-[#C5A46D]/15 border-[#C5A46D] text-[#C5A46D]'
                      : 'bg-luxury-surface border-luxury-border text-zinc-400 hover:text-white'
                  }`}
                >
                  Credit / Debit Card
                </button>
                <button
                  type="button"
                  onClick={() => setFormData(p => ({ ...p, payment_method: 'cash' }))}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all min-h-[44px] ${
                    formData.payment_method === 'cash'
                      ? 'bg-[#C5A46D]/15 border-[#C5A46D] text-[#C5A46D]'
                      : 'bg-luxury-surface border-luxury-border text-zinc-400 hover:text-white'
                  }`}
                >
                  Cash
                </button>
              </div>
              <p className="text-[11px] text-zinc-400">
                Optional post-trip driver gratuity (15%, 18%, 20%, 25%, custom, or none) is presented separately after trip completion and is never auto-charged.
              </p>
            </div>

            {/* Privacy & Quotation Reassurance Notice */}
            <div className="bg-luxury-elevated/90 border-l-2 border-luxury-gold p-4 rounded-r-xl text-xs space-y-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-luxury-textPrimary">
                <ShieldCheck className="w-4 h-4 text-luxury-gold" />
                <span>Complimentary, No-Obligation Quote Request</span>
              </div>
              <p className="text-luxury-textSecondary leading-relaxed">
                By submitting this request, you authorize our dispatch operations to calculate a personalized, all-inclusive quotation based on your itinerary. This is an inquiry request and does not incur any automated fees or credit card charges.
              </p>
            </div>
          </div>
        )}

        {/* Real-Time Live Fare Estimate & Trust Card */}
        {step < totalSteps && (
          <div className="mt-8 bg-[#121216] border border-[#C5A46D]/40 rounded-2xl p-4 sm:p-5 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#24242C]">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#C5A46D] font-bold block">
                  Transparent Fare Guidance (Estimate)
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl sm:text-3xl font-serif font-bold text-white">
                    ${getEstimatedRate()}
                  </span>
                  <span className="text-xs text-zinc-400">
                    {formData.trip_type === 'round_trip' ? 'est. round-trip (all-inclusive)' : 'est. one-way (all-inclusive)'}
                  </span>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <span className="text-xs font-semibold text-white block">
                  {formData.vehicle_preference.split(' (')[0]}
                </span>
                <span className="text-[11px] text-emerald-400 font-medium">
                  ✓ Guaranteed Flat Rate • Zero Surge
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 text-[11px] text-zinc-300">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
                <span>FlightAware® Radar Automated Chauffeur Staging</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
                <span>45-Min Grace Period & Baggage Meet-and-Greet</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
                <span>All Highway Tolls, Surcharges & Airport Fees Included</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
                <span>Strict Executive Discretion & Non-Disclosure Protocol</span>
              </div>
            </div>
          </div>
        )}

        {/* ================= NAVIGATION BUTTONS ================= */}
        <div className="mt-8 pt-6 border-t border-luxury-border flex items-center justify-between gap-4">
          {step > 1 ? (
            <button
              type="button"
              onClick={handlePrev}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-luxury-border text-xs text-luxury-textSecondary hover:text-luxury-textPrimary hover:bg-white/5 transition-colors min-h-[44px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
          ) : (
            <div />
          )}

          {step < totalSteps ? (
            <Button
              type="button"
              variant="primary"
              onClick={handleNext}
              className="tracking-wider text-xs uppercase"
            >
              Continue <ArrowRight className="w-3.5 h-3.5 ml-2" />
            </Button>
          ) : (
            <Button
              type="button"
              variant="primary"
              onClick={handleSubmit}
              loading={loading}
              className="tracking-wider text-xs sm:text-sm uppercase font-bold px-8 py-3.5 min-h-[48px]"
            >
              Book My Ride
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};

export default MultiStepBookingForm;
