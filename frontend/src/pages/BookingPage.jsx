import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  Car, Calendar, Clock, MapPin, Users, Briefcase, 
  Plane, CheckCircle2, AlertCircle, ArrowRight, ArrowLeft, 
  ShieldCheck, Copy, Check, Edit3, HelpCircle, Info, Sparkles,
  Phone, Mail, User, FileText, ChevronRight, CheckCircle,
  Radio, History, RotateCcw
} from 'lucide-react';
import PageHero from '../components/common/PageHero';
import Button from '../components/common/Button';
import GoogleAddressAutocomplete from '../components/booking/GoogleAddressAutocomplete';
import RouteMapPreview from '../components/common/RouteMapPreview';
import ExecutiveCalendarSyncCard from '../components/booking/ExecutiveCalendarSyncCard';
import { getFleet, createBooking } from '../services/api';
import { getRecentRoute, saveRecentRoute } from '../utils/recentRoutes';

const AIRPORTS = [
  { code: "MDT", name: "Harrisburg International Airport (MDT)" },
  { code: "PHL", name: "Philadelphia International Airport (PHL)" },
  { code: "EWR", name: "Newark Liberty International Airport (EWR)" },
  { code: "JFK", name: "John F. Kennedy International Airport (JFK)" },
  { code: "LGA", name: "LaGuardia Airport (LGA)" },
  { code: "BWI", name: "Baltimore/Washington International (BWI)" },
  { code: "IAD", name: "Washington Dulles International (IAD)" },
  { code: "OTHER", name: "Other Regional / Private FBO Terminal" }
];

const SERVICE_CATEGORIES = [
  "Airport Transportation",
  "Corporate & Executive Travel",
  "Private Hourly Chauffeur",
  "Hotel & City Transfers",
  "Weddings & Gala Events",
  "Long-Distance Regional Travel"
];

const AMENITY_OPTIONS = [
  "Meet & Greet Inside Terminal",
  "Child Safety Seat (Toddler/Booster)",
  "Executive Acoustic Silence Requested",
  "Chilled Bottled Sparkling Water",
  "High-Speed In-Cabin Wi-Fi Access",
  "Extra Luggage Assistance"
];

const BookingPage = () => {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [fleetLoading, setFleetLoading] = useState(true);
  const [fleetList, setFleetList] = useState([]);
  const [error, setError] = useState(null);
  const [submittedBooking, setSubmittedBooking] = useState(null);
  const [copied, setCopied] = useState(false);
  const [recentRoute, setRecentRoute] = useState(null);
  const [showMapRadar, setShowMapRadar] = useState(false);

  // Load saved recent route on mount for 1-tap re-booking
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
    // Step 1: Trip Details
    trip_type: 'one_way', // 'one_way' | 'round_trip'
    pickup_location: '',
    dropoff_location: '',
    pickup_date: '',
    pickup_time: '',
    return_date: '',
    return_time: '',

    // Step 2: Vehicle Selection
    selected_vehicle_id: null,
    vehicle_preference: '',
    selected_vehicle_obj: null,

    // Step 3: Additional Journey Details
    passengers: 1,
    luggage: 1,
    service_type: 'Airport Transportation',
    is_airport: true,
    airport_code: 'MDT',
    flight_type: 'arrival', // 'arrival' | 'departure'
    airline: '',
    flight_number: '',
    flight_date: '',
    flight_time: '',
    amenities: [],
    special_requests: '',

    // Step 4: Customer Details
    full_name: '',
    email: '',
    phone: '',
    customer_notes: '',
  });

  // Load Fleet from Admin Catalog
  useEffect(() => {
    const loadFleetData = async () => {
      try {
        setFleetLoading(true);
        const data = await getFleet();
        const activeVehicles = Array.isArray(data) ? data.filter(v => v.is_active !== false) : [];
        setFleetList(activeVehicles);

        // Check if preselected in query string
        const urlVehicle = searchParams.get('vehicle');
        if (urlVehicle && activeVehicles.length > 0) {
          const matched = activeVehicles.find(v => 
            v.name.toLowerCase().includes(urlVehicle.toLowerCase()) || 
            String(v.id) === String(urlVehicle)
          );
          if (matched) {
            setFormData(prev => ({
              ...prev,
              selected_vehicle_id: matched.id,
              vehicle_preference: matched.name,
              selected_vehicle_obj: matched
            }));
          }
        } else if (activeVehicles.length > 0 && !formData.selected_vehicle_id) {
          // Default to first active vehicle
          setFormData(prev => ({
            ...prev,
            selected_vehicle_id: activeVehicles[0].id,
            vehicle_preference: activeVehicles[0].name,
            selected_vehicle_obj: activeVehicles[0]
          }));
        }
      } catch (err) {
        console.warn('Failed to fetch fleet catalog:', err);
      } finally {
        setFleetLoading(false);
      }
    };

    loadFleetData();
  }, [searchParams]);

  // Handle URL Pre-fill for Service or Airport
  useEffect(() => {
    const urlService = searchParams.get('service');
    const urlAirport = searchParams.get('airport');

    if (urlService) {
      setFormData(prev => ({ ...prev, service_type: urlService }));
    }
    if (urlAirport) {
      setFormData(prev => ({
        ...prev,
        is_airport: true,
        service_type: 'Airport Transportation',
        airport_code: urlAirport.toUpperCase()
      }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleAddressChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Auto-detect airport transfer if address includes airport
    if (value.toLowerCase().includes('airport') || value.toLowerCase().includes('terminal')) {
      setFormData(prev => ({ ...prev, is_airport: true }));
    }
    if (error) setError(null);
  };

  const handleVehicleSelect = (vehicle) => {
    setFormData(prev => ({
      ...prev,
      selected_vehicle_id: vehicle.id,
      vehicle_preference: vehicle.name,
      selected_vehicle_obj: vehicle,
      // Adjust passengers if current exceeds vehicle limit
      passengers: prev.passengers > vehicle.passengers ? vehicle.passengers : prev.passengers,
      luggage: prev.luggage > vehicle.luggage ? vehicle.luggage : prev.luggage
    }));
    if (error) setError(null);
  };

  const toggleAmenity = (amenity) => {
    setFormData(prev => {
      const exists = prev.amenities.includes(amenity);
      return {
        ...prev,
        amenities: exists 
          ? prev.amenities.filter(a => a !== amenity)
          : [...prev.amenities, amenity]
      };
    });
  };

  // Step Validation Logic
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
    if (formData.trip_type === 'round_trip') {
      if (!formData.return_date) {
        setError("Please provide a return date for your round-trip journey.");
        return false;
      }
      if (!formData.return_time) {
        setError("Please provide a return time for your round-trip journey.");
        return false;
      }
      if (formData.return_date < formData.pickup_date) {
        setError("Return date cannot be earlier than your pickup date.");
        return false;
      }
    }
    return true;
  };

  const validateStep2 = () => {
    if (!formData.selected_vehicle_id && !formData.vehicle_preference) {
      setError("Please select your preferred vehicle from the fleet catalog.");
      return false;
    }
    return true;
  };

  const validateStep3 = () => {
    if (formData.passengers < 1) {
      setError("Please specify at least 1 passenger.");
      return false;
    }
    if (formData.is_airport && !formData.airport_code) {
      setError("Please select the airport for your flight transfer.");
      return false;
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
      setError("Please enter a valid contact phone number for dispatch verification.");
      return false;
    }
    return true;
  };

  const handleNext = () => {
    setError(null);
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    if (step === 3 && !validateStep3()) return;
    if (step === 4 && !validateStep4()) return;
    
    setStep(prev => prev + 1);
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  const handlePrev = () => {
    setError(null);
    setStep(prev => Math.max(1, prev - 1));
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const payload = {
        service_type: formData.service_type || 'Airport Transportation',
        trip_type: formData.trip_type,
        pickup_location: formData.pickup_location,
        dropoff_location: formData.dropoff_location,
        pickup_date: formData.pickup_date,
        pickup_time: formData.pickup_time,
        return_date: formData.trip_type === 'round_trip' ? formData.return_date : null,
        return_time: formData.trip_type === 'round_trip' ? formData.return_time : null,
        passengers: Number(formData.passengers) || 1,
        luggage: Number(formData.luggage) || 0,
        vehicle_preference: formData.vehicle_preference || 'Executive Luxury Sedan',
        airport_code: formData.is_airport ? formData.airport_code : null,
        flight_type: formData.is_airport ? formData.flight_type : null,
        airline: formData.is_airport ? formData.airline : null,
        flight_number: formData.is_airport ? formData.flight_number : null,
        flight_date: formData.is_airport ? (formData.flight_date || formData.pickup_date) : null,
        flight_time: formData.is_airport ? (formData.flight_time || formData.pickup_time) : null,
        special_requests: [
          ...formData.amenities,
          formData.special_requests
        ].filter(Boolean).join(" | "),
        full_name: formData.full_name,
        email: formData.email,
        phone: formData.phone,
        customer_notes: formData.customer_notes
      };

      const res = await createBooking(payload);
      setSubmittedBooking(res);

      // Save recent route to localStorage for 1-tap re-booking
      saveRecentRoute({
        pickup: formData.pickup_location,
        dropoff: formData.dropoff_location,
        service_type: formData.service_type,
        airport_code: formData.airport_code,
        vehicle_preference: formData.vehicle_preference,
        passengers: formData.passengers,
        luggage: formData.luggage
      });

      window.scrollTo({ top: 200, behavior: 'smooth' });
    } catch (err) {
      console.error("Booking submission error:", err);
      const detail = err.response?.data?.detail;
      setError(typeof detail === 'string' ? detail : "Unable to submit your reservation request at this time. Please check your connection or contact our 24/7 dispatch desk directly at +1 (717) 555-0199.");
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

  const handleReset = () => {
    setSubmittedBooking(null);
    setStep(1);
    setFormData({
      trip_type: 'one_way',
      pickup_location: '',
      dropoff_location: '',
      pickup_date: '',
      pickup_time: '',
      return_date: '',
      return_time: '',
      selected_vehicle_id: fleetList[0]?.id || null,
      vehicle_preference: fleetList[0]?.name || 'Executive Luxury Sedan',
      selected_vehicle_obj: fleetList[0] || null,
      passengers: 1,
      luggage: 1,
      service_type: 'Airport Transportation',
      is_airport: true,
      airport_code: 'MDT',
      flight_type: 'arrival',
      airline: '',
      flight_number: '',
      flight_date: '',
      flight_time: '',
      amenities: [],
      special_requests: '',
      full_name: '',
      email: '',
      phone: '',
      customer_notes: '',
    });
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const stepsConfig = [
    { num: 1, label: "Trip Details", icon: MapPin },
    { num: 2, label: "Vehicle Selection", icon: Car },
    { num: 3, label: "Journey Details", icon: Plane },
    { num: 4, label: "Customer Info", icon: User },
    { num: 5, label: "Review & Submit", icon: CheckCircle2 },
  ];

  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <div className="bg-luxury-bg text-luxury-textPrimary min-h-screen">
      {/* Page Hero & Breadcrumbs */}
      <PageHero
        eyebrow="RESERVATION & QUOTE SYSTEM"
        title="Dedicated Online Booking"
        subtitle="Schedule your luxury chauffeured transfer with Everest Executive Limousine. Select your preferred executive vehicle, specify your journey itinerary, and receive your personalized quotation."
        breadcrumb={[
          { name: "Booking" }
        ]}
        backgroundImage="/images/custom/hero-jet-limo.webp"
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-[#0B0B0C]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* ================= SUCCESS CONFIRMATION SCREEN ================= */}
          {submittedBooking ? (
            <div className="bg-luxury-surface border border-luxury-gold/40 rounded-3xl p-6 sm:p-12 shadow-2xl text-center max-w-3xl mx-auto animate-scale-up">
              <div className="w-20 h-20 rounded-full bg-emerald-950/70 border border-emerald-500/50 text-emerald-400 flex items-center justify-center mx-auto mb-6 shadow-luxury-glow">
                <CheckCircle className="w-10 h-10" />
              </div>

              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-luxury-gold block mb-2">
                Booking Request Acknowledged
              </span>

              {/* Exact required headline */}
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-luxury-textPrimary mb-4">
                Your ride request has been successfully submitted!
              </h2>

              {/* Exact required confirmation message */}
              <p className="text-sm sm:text-base text-luxury-textSecondary leading-relaxed mb-8 max-w-2xl mx-auto">
                Thank you for choosing <strong className="text-luxury-textPrimary">Everest Executive Limousine</strong>. Your booking request has been received. Our team will review your journey details and contact you with a personalized quotation.
              </p>

              {/* Reference Code Card */}
              <div className="bg-luxury-card border border-luxury-border rounded-2xl p-6 max-w-lg mx-auto mb-8 text-left space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-luxury-border">
                  <span className="text-xs text-luxury-textMuted uppercase tracking-wider">
                    Booking Reference Code
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-base sm:text-lg font-bold text-luxury-gold">
                      {submittedBooking.reference_code}
                    </span>
                    <button
                      onClick={handleCopyCode}
                      className="p-1.5 rounded-lg bg-luxury-surface hover:bg-luxury-gold hover:text-luxury-bg text-luxury-textSecondary transition-colors"
                      title="Copy Reference Code"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-luxury-textMuted block">Client Name:</span>
                    <span className="font-semibold text-luxury-textPrimary">{submittedBooking.full_name}</span>
                  </div>
                  <div>
                    <span className="text-luxury-textMuted block">Vehicle Class:</span>
                    <span className="font-semibold text-luxury-gold">{submittedBooking.vehicle_preference}</span>
                  </div>
                  <div>
                    <span className="text-luxury-textMuted block">Travel Date:</span>
                    <span className="font-semibold text-luxury-textPrimary">{submittedBooking.pickup_date} at {submittedBooking.pickup_time}</span>
                  </div>
                  <div>
                    <span className="text-luxury-textMuted block">Itinerary Type:</span>
                    <span className="font-semibold text-luxury-textPrimary uppercase font-mono text-[11px]">{submittedBooking.trip_type?.replace('_', ' ')}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-luxury-border/60 text-xs">
                  <span className="text-luxury-textMuted block mb-0.5">Route:</span>
                  <p className="text-luxury-textSecondary truncate">
                    {submittedBooking.pickup_location} &rarr; {submittedBooking.dropoff_location}
                  </p>
                </div>
              </div>

              {/* 1-Click Executive Calendar Sync (Google Calendar / Apple iCal / Outlook) */}
              <div className="max-w-lg mx-auto mb-8">
                <ExecutiveCalendarSyncCard booking={submittedBooking} />
              </div>

              {/* Notice Banner */}
              <div className="p-4 rounded-xl bg-luxury-gold/10 border border-luxury-gold/30 text-xs text-luxury-gold max-w-lg mx-auto mb-8 flex items-start gap-2.5 text-left">
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  <strong>Please Note:</strong> This is a reservation enquiry, not an automated instant charge or confirmed reservation. Our executive dispatch desk will verify vehicle staging, toll estimates, and dispatch your formal quotation via email and SMS.
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button variant="primary" size="md" onClick={handleReset}>
                  Book Another Journey
                </Button>
                <Link to="/">
                  <Button variant="secondary" size="md">
                    Return to Homepage
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            /* ================= 5-STEP MULTI-STEP BOOKING FORM ================= */
            <div className="bg-luxury-surface border border-luxury-border rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
              
              {/* Progress Indicator */}
              <div className="pb-6 border-b border-luxury-border">
                <div className="grid grid-cols-5 gap-2 sm:gap-4 relative">
                  {stepsConfig.map((s) => {
                    const Icon = s.icon;
                    const isCompleted = step > s.num;
                    const isActive = step === s.num;

                    return (
                      <button
                        key={s.num}
                        type="button"
                        disabled={step < s.num}
                        onClick={() => {
                          if (step > s.num) setStep(s.num);
                        }}
                        className={`flex flex-col items-center text-center transition-all group ${
                          step > s.num ? 'cursor-pointer' : 'cursor-default'
                        }`}
                      >
                        <div
                          className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-mono text-xs sm:text-sm font-bold transition-all mb-2 ${
                            isActive
                              ? 'bg-luxury-gold text-luxury-bg shadow-luxury-gold ring-4 ring-luxury-gold/20'
                              : isCompleted
                              ? 'bg-emerald-950 border border-emerald-500/70 text-emerald-400 group-hover:border-luxury-gold'
                              : 'bg-luxury-card border border-luxury-border text-luxury-textMuted'
                          }`}
                        >
                          {isCompleted ? <Check className="w-4 h-4 sm:w-5 sm:h-5" /> : <Icon className="w-4 h-4 sm:w-5 sm:h-5" />}
                        </div>
                        <span
                          className={`text-[10px] sm:text-xs tracking-wider uppercase font-semibold hidden sm:block ${
                            isActive
                              ? 'text-luxury-gold'
                              : isCompleted
                              ? 'text-luxury-textPrimary'
                              : 'text-luxury-textMuted'
                          }`}
                        >
                          {s.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Error Alert */}
              {error && (
                <div className="p-4 rounded-xl bg-red-950/60 border border-red-800 text-red-300 text-xs flex items-center gap-3 animate-fade-in">
                  <AlertCircle className="w-5 h-5 shrink-0 text-red-400" />
                  <span>{error}</span>
                </div>
              )}

              {/* ================= STEP 1: TRIP DETAILS ================= */}
              {step === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold block mb-1">
                      Step 1 of 5
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-luxury-textPrimary">
                      Journey Itinerary & Timing
                    </h3>
                    <p className="text-xs text-luxury-textSecondary mt-1">
                      Specify your pickup address, destination location, and preferred transfer schedule.
                    </p>
                  </div>

                  {/* 1-Tap Quick Re-Book / Recent Route Memory Pill */}
                  {recentRoute && (
                    <div className="p-3 sm:p-3.5 rounded-2xl bg-gradient-to-r from-[#171720] via-[#1E1E28] to-[#171720] border border-[#C5A46D]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg animate-fade-in">
                      <div className="flex items-center gap-2.5 text-xs text-zinc-300">
                        <div className="w-7 h-7 rounded-lg bg-[#C5A46D]/15 border border-[#C5A46D]/30 flex items-center justify-center text-[#C5A46D] shrink-0">
                          <History className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <span className="font-semibold text-white">⚡ 1-Tap Quick Re-Book:</span>{' '}
                          <span className="text-zinc-300">
                            Resume recent route: <strong className="text-[#C5A46D]">{recentRoute.pickup}</strong> &rarr; <strong className="text-[#C5A46D]">{recentRoute.dropoff}</strong>
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleRestoreRecentRoute}
                        className="flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] font-semibold text-xs transition-all whitespace-nowrap cursor-pointer shadow-luxury-gold"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Restore Route</span>
                      </button>
                    </div>
                  )}

                  {/* Trip Type Toggle (One-Way vs Round-Trip) */}
                  <div className="bg-luxury-card border border-luxury-border rounded-2xl p-1.5 flex max-w-md">
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, trip_type: 'one_way' }))}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-semibold tracking-wider transition-all ${
                        formData.trip_type === 'one_way'
                          ? 'bg-luxury-gold text-luxury-bg shadow-sm'
                          : 'text-luxury-textSecondary hover:text-luxury-textPrimary'
                      }`}
                    >
                      One-Way Transfer
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, trip_type: 'round_trip' }))}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-semibold tracking-wider transition-all ${
                        formData.trip_type === 'round_trip'
                          ? 'bg-luxury-gold text-luxury-bg shadow-sm'
                          : 'text-luxury-textSecondary hover:text-luxury-textPrimary'
                      }`}
                    >
                      Round-Trip Itinerary
                    </button>
                  </div>

                  {/* Locations: Pickup & Destination Autocomplete */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <GoogleAddressAutocomplete
                      id="booking-pickup"
                      label="Pickup Location"
                      placeholder="Enter street address, hotel, or airport terminal..."
                      value={formData.pickup_location}
                      onChange={(val) => handleAddressChange('pickup_location', val)}
                      required
                    />

                    <GoogleAddressAutocomplete
                      id="booking-destination"
                      label="Drop-off Destination"
                      placeholder="Enter destination, executive office, or venue..."
                      value={formData.dropoff_location}
                      onChange={(val) => handleAddressChange('dropoff_location', val)}
                      required
                    />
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-luxury-textSecondary mb-2 font-medium">
                        Pickup Date <span className="text-luxury-gold">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          name="pickup_date"
                          min={todayStr}
                          value={formData.pickup_date}
                          onChange={handleChange}
                          className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-3 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold transition-colors min-h-[46px]"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-luxury-textSecondary mb-2 font-medium">
                        Pickup Time <span className="text-luxury-gold">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="time"
                          name="pickup_time"
                          value={formData.pickup_time}
                          onChange={handleChange}
                          className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-3 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold transition-colors min-h-[46px]"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Round-Trip Conditional Return Fields */}
                  {formData.trip_type === 'round_trip' && (
                    <div className="p-5 rounded-2xl bg-luxury-card border border-luxury-gold/30 space-y-4 animate-fade-in">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-luxury-gold">
                        <Calendar className="w-4 h-4" />
                        <span>Return Journey Details</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs uppercase tracking-wider text-luxury-textSecondary mb-2 font-medium">
                            Return Date <span className="text-luxury-gold">*</span>
                          </label>
                          <input
                            type="date"
                            name="return_date"
                            min={formData.pickup_date || todayStr}
                            value={formData.return_date}
                            onChange={handleChange}
                            className="w-full bg-luxury-surface border border-luxury-border rounded-xl px-4 py-3 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold transition-colors min-h-[46px]"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-xs uppercase tracking-wider text-luxury-textSecondary mb-2 font-medium">
                            Return Time <span className="text-luxury-gold">*</span>
                          </label>
                          <input
                            type="time"
                            name="return_time"
                            value={formData.return_time}
                            onChange={handleChange}
                            className="w-full bg-luxury-surface border border-luxury-border rounded-xl px-4 py-3 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold transition-colors min-h-[46px]"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ================= STEP 2: VEHICLE SELECTION ================= */}
              {step === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold block mb-1">
                      Step 2 of 5
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-luxury-textPrimary">
                      Select Your Preferred Vehicle Class
                    </h3>
                    <p className="text-xs text-luxury-textSecondary mt-1">
                      Choose from our executive fleet managed in real-time. All vehicles feature leather interiors, acoustic isolation, and complimentary Wi-Fi.
                    </p>
                  </div>

                  {fleetLoading ? (
                    <div className="text-center py-16 text-luxury-gold flex items-center justify-center gap-3">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-luxury-gold"></div>
                      <span className="text-xs">Loading luxury fleet catalog...</span>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {fleetList.map((vehicle) => {
                        const isSelected = formData.selected_vehicle_id === vehicle.id;

                        return (
                          <div
                            key={vehicle.id}
                            onClick={() => handleVehicleSelect(vehicle)}
                            className={`rounded-2xl border transition-all cursor-pointer overflow-hidden flex flex-col justify-between group ${
                              isSelected
                                ? 'bg-luxury-card border-luxury-gold ring-2 ring-luxury-gold/40 shadow-luxury-gold'
                                : 'bg-luxury-card/70 border-luxury-border hover:border-luxury-gold/50 hover:bg-luxury-card'
                            }`}
                          >
                            {/* Vehicle Photograph */}
                            <div className="relative h-48 overflow-hidden bg-black/60">
                              <img
                                src={vehicle.image || "/images/custom/fleet-sedan.webp"}
                                alt={vehicle.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                onError={(e) => {
                                  e.target.src = "/images/custom/fleet-sedan.webp";
                                }}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-luxury-card via-transparent to-transparent" />
                              
                              <div className="absolute top-3 left-3">
                                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase font-semibold bg-black/70 text-luxury-gold border border-luxury-gold/30 backdrop-blur-md">
                                  {vehicle.category}
                                </span>
                              </div>

                              {isSelected && (
                                <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-luxury-gold text-luxury-bg font-bold text-xs shadow-md">
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Selected</span>
                                </div>
                              )}
                            </div>

                            {/* Vehicle Information */}
                            <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                              <div>
                                <h4 className="font-serif text-lg font-bold text-luxury-textPrimary group-hover:text-luxury-gold transition-colors">
                                  {vehicle.name}
                                </h4>
                                {vehicle.subtitle && (
                                  <p className="text-xs text-luxury-textSecondary mt-0.5">
                                    {vehicle.subtitle}
                                  </p>
                                )}

                                {/* Capacity specs */}
                                <div className="flex items-center gap-4 text-xs text-luxury-textMuted mt-3 pb-3 border-b border-luxury-border/60">
                                  <div className="flex items-center gap-1.5">
                                    <Users className="w-3.5 h-3.5 text-luxury-gold" />
                                    <span>Up to {vehicle.passengers} Passengers</span>
                                  </div>
                                  <div className="flex items-center gap-1.5">
                                    <Briefcase className="w-3.5 h-3.5 text-luxury-gold" />
                                    <span>{vehicle.luggage} Luggage Bags</span>
                                  </div>
                                </div>

                                {/* Features List */}
                                {vehicle.features && vehicle.features.length > 0 && (
                                  <ul className="mt-3 space-y-1 text-[11px] text-luxury-textSecondary">
                                    {vehicle.features.slice(0, 3).map((feat, i) => (
                                      <li key={i} className="flex items-center gap-1.5 truncate">
                                        <Check className="w-3 h-3 text-luxury-gold shrink-0" />
                                        <span>{feat}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>

                              {/* Price Display and Select Button */}
                              <div className="pt-3 border-t border-luxury-border/60 flex items-center justify-between">
                                <div>
                                  <span className="text-[10px] uppercase tracking-wider text-luxury-textMuted block">
                                    Informational Rate
                                  </span>
                                  <span className="text-xs font-mono font-bold text-luxury-gold">
                                    {vehicle.price_display || `$${vehicle.hourly_rate || 115}/hr starting`}
                                  </span>
                                </div>

                                <button
                                  type="button"
                                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                                    isSelected
                                      ? 'bg-luxury-gold text-luxury-bg shadow-sm'
                                      : 'bg-luxury-surface border border-luxury-border text-luxury-textSecondary group-hover:text-luxury-gold group-hover:border-luxury-gold/50'
                                  }`}
                                >
                                  {isSelected ? "Selected ✓" : "Choose Vehicle"}
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* ================= STEP 3: ADDITIONAL JOURNEY DETAILS ================= */}
              {step === 3 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold block mb-1">
                      Step 3 of 5
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-luxury-textPrimary">
                      Journey Specifications & Airport Details
                    </h3>
                    <p className="text-xs text-luxury-textSecondary mt-1">
                      Configure passenger headcount, flight arrival or departure details, and executive in-cabin amenities.
                    </p>
                  </div>

                  {/* Passengers & Luggage Steppers */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Passengers */}
                    <div className="bg-luxury-card border border-luxury-border rounded-2xl p-4 space-y-2">
                      <label className="block text-xs uppercase tracking-wider text-luxury-textSecondary font-medium">
                        Number of Passengers <span className="text-luxury-gold">*</span>
                      </label>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-xs text-luxury-textMuted">
                          Vehicle limit: {formData.selected_vehicle_obj?.passengers || 3} max
                        </span>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, passengers: Math.max(1, prev.passengers - 1) }))}
                            className="w-9 h-9 rounded-lg bg-luxury-surface border border-luxury-border text-luxury-textPrimary font-bold text-base hover:border-luxury-gold transition-colors"
                          >
                            -
                          </button>
                          <span className="font-mono text-base font-bold text-luxury-gold w-6 text-center">
                            {formData.passengers}
                          </span>
                          <button
                            type="button"
                            onClick={() => setFormData(prev => ({
                              ...prev,
                              passengers: Math.min(prev.selected_vehicle_obj?.passengers || 14, prev.passengers + 1)
                            }))}
                            className="w-9 h-9 rounded-lg bg-luxury-surface border border-luxury-border text-luxury-textPrimary font-bold text-base hover:border-luxury-gold transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Luggage */}
                    <div className="bg-luxury-card border border-luxury-border rounded-2xl p-4 space-y-2">
                      <label className="block text-xs uppercase tracking-wider text-luxury-textSecondary font-medium">
                        Luggage Suitcases
                      </label>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-xs text-luxury-textMuted">
                          Vehicle hold: {formData.selected_vehicle_obj?.luggage || 3} bags
                        </span>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, luggage: Math.max(0, prev.luggage - 1) }))}
                            className="w-9 h-9 rounded-lg bg-luxury-surface border border-luxury-border text-luxury-textPrimary font-bold text-base hover:border-luxury-gold transition-colors"
                          >
                            -
                          </button>
                          <span className="font-mono text-base font-bold text-luxury-gold w-6 text-center">
                            {formData.luggage}
                          </span>
                          <button
                            type="button"
                            onClick={() => setFormData(prev => ({
                              ...prev,
                              luggage: Math.min((prev.selected_vehicle_obj?.luggage || 12) + 4, prev.luggage + 1)
                            }))}
                            className="w-9 h-9 rounded-lg bg-luxury-surface border border-luxury-border text-luxury-textPrimary font-bold text-base hover:border-luxury-gold transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Service Category */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-luxury-textSecondary mb-2 font-medium">
                      Primary Service Category
                    </label>
                    <select
                      name="service_type"
                      value={formData.service_type}
                      onChange={handleChange}
                      className="w-full bg-luxury-card border border-luxury-border rounded-xl px-4 py-3 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[46px]"
                    >
                      {SERVICE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat} className="bg-luxury-card text-luxury-textPrimary">
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Airport Transfer Toggle */}
                  <div className="bg-luxury-card border border-luxury-border rounded-2xl p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="text-xs font-semibold uppercase tracking-wider text-luxury-gold flex items-center gap-2">
                          <Plane className="w-4 h-4" /> Airport Flight Details
                        </span>
                        <p className="text-[11px] text-luxury-textMuted">
                          Toggle on if this journey picks up or drops off at an airport for flight tracking.
                        </p>
                      </div>

                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.is_airport}
                          onChange={(e) => setFormData(prev => ({ ...prev, is_airport: e.target.checked }))}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-luxury-gold"></div>
                      </label>
                    </div>

                    {formData.is_airport && (
                      <div className="pt-4 border-t border-luxury-border/60 space-y-4 animate-fade-in">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs uppercase tracking-wider text-luxury-textSecondary mb-1.5 font-medium">
                              Select Airport
                            </label>
                            <select
                              name="airport_code"
                              value={formData.airport_code}
                              onChange={handleChange}
                              className="w-full bg-luxury-surface border border-luxury-border rounded-xl px-3 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[42px]"
                            >
                              {AIRPORTS.map((apt) => (
                                <option key={apt.code} value={apt.code} className="bg-luxury-card text-luxury-textPrimary">
                                  {apt.name}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs uppercase tracking-wider text-luxury-textSecondary mb-1.5 font-medium">
                              Flight Direction
                            </label>
                            <div className="grid grid-cols-2 gap-2">
                              <button
                                type="button"
                                onClick={() => setFormData(prev => ({ ...prev, flight_type: 'arrival' }))}
                                className={`py-2 px-3 rounded-lg text-xs font-semibold tracking-wider transition-colors ${
                                  formData.flight_type === 'arrival'
                                    ? 'bg-luxury-gold text-luxury-bg'
                                    : 'bg-luxury-surface text-luxury-textSecondary hover:text-luxury-textPrimary'
                                }`}
                              >
                                Arrival (Pickup)
                              </button>
                              <button
                                type="button"
                                onClick={() => setFormData(prev => ({ ...prev, flight_type: 'departure' }))}
                                className={`py-2 px-3 rounded-lg text-xs font-semibold tracking-wider transition-colors ${
                                  formData.flight_type === 'departure'
                                    ? 'bg-luxury-gold text-luxury-bg'
                                    : 'bg-luxury-surface text-luxury-textSecondary hover:text-luxury-textPrimary'
                                }`}
                              >
                                Departure (Drop)
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs uppercase tracking-wider text-luxury-textSecondary mb-1.5 font-medium">
                              Commercial Airline
                            </label>
                            <input
                              type="text"
                              name="airline"
                              value={formData.airline}
                              onChange={handleChange}
                              placeholder="e.g. American Airlines, Delta, United"
                              className="w-full bg-luxury-surface border border-luxury-border rounded-xl px-3 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[42px]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs uppercase tracking-wider text-luxury-textSecondary mb-1.5 font-medium">
                              Flight Number
                            </label>
                            <input
                              type="text"
                              name="flight_number"
                              value={formData.flight_number}
                              onChange={handleChange}
                              placeholder="e.g. AA 1842 / DL 490"
                              className="w-full bg-luxury-surface border border-luxury-border rounded-xl px-3 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[42px]"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Executive In-Cabin Amenities Checklist */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-luxury-textSecondary mb-2 font-medium">
                      Executive Amenities & Chauffeur Services
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {AMENITY_OPTIONS.map((item) => {
                        const checked = formData.amenities.includes(item);
                        return (
                          <div
                            key={item}
                            onClick={() => toggleAmenity(item)}
                            className={`p-3 rounded-xl border text-xs cursor-pointer flex items-center justify-between transition-all ${
                              checked
                                ? 'bg-luxury-card border-luxury-gold text-luxury-gold font-medium'
                                : 'bg-luxury-card/60 border-luxury-border text-luxury-textSecondary hover:border-luxury-gold/40'
                            }`}
                          >
                            <span>{item}</span>
                            <div className={`w-4 h-4 rounded border flex items-center justify-center ${
                              checked ? 'bg-luxury-gold border-luxury-gold text-luxury-bg' : 'border-luxury-border'
                            }`}>
                              {checked && <Check className="w-3 h-3 stroke-[3]" />}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Additional Special Instructions */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-luxury-textSecondary mb-2 font-medium">
                      Special Requests / Itinerary Instructions
                    </label>
                    <textarea
                      rows="3"
                      name="special_requests"
                      value={formData.special_requests}
                      onChange={handleChange}
                      placeholder="Specify intermediate stops, gate codes, private hangar details, or preferred travel pace..."
                      className="w-full bg-luxury-card border border-luxury-border rounded-xl p-3 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold placeholder-luxury-textMuted"
                    />
                  </div>
                </div>
              )}

              {/* ================= STEP 4: CUSTOMER INFORMATION ================= */}
              {step === 4 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold block mb-1">
                      Step 4 of 5
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-luxury-textPrimary">
                      Primary Contact Information
                    </h3>
                    <p className="text-xs text-luxury-textSecondary mt-1">
                      Provide client or booker details. Your formal quotation and dispatch updates will be sent to this email address.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div className="md:col-span-2">
                      <label className="block text-xs uppercase tracking-wider text-luxury-textSecondary mb-2 font-medium">
                        Full Name / Primary Passenger <span className="text-luxury-gold">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-luxury-textMuted absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          name="full_name"
                          value={formData.full_name}
                          onChange={handleChange}
                          placeholder="e.g. Alexander Hamilton"
                          className="w-full bg-luxury-card border border-luxury-border rounded-xl pl-10 pr-4 py-3 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[46px]"
                          required
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-luxury-textSecondary mb-2 font-medium">
                        Email Address <span className="text-luxury-gold">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-luxury-textMuted absolute left-3.5 top-3.5" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="e.g. client@executive-firm.com"
                          className="w-full bg-luxury-card border border-luxury-border rounded-xl pl-10 pr-4 py-3 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[46px]"
                          required
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-luxury-textSecondary mb-2 font-medium">
                        Telephone Number <span className="text-luxury-gold">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-luxury-textMuted absolute left-3.5 top-3.5" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="e.g. +1 (717) 555-0188"
                          className="w-full bg-luxury-card border border-luxury-border rounded-xl pl-10 pr-4 py-3 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[46px]"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Customer Message */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-luxury-textSecondary mb-2 font-medium">
                      Additional Message or Dispatch Inquiries (Optional)
                    </label>
                    <textarea
                      rows="3"
                      name="customer_notes"
                      value={formData.customer_notes}
                      onChange={handleChange}
                      placeholder="Company billing code, preferred chauffeur contact, or special request notes..."
                      className="w-full bg-luxury-card border border-luxury-border rounded-xl p-3 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold placeholder-luxury-textMuted"
                    />
                  </div>

                  {/* Discretion Notice */}
                  <div className="p-4 rounded-xl bg-luxury-card border border-luxury-border text-xs text-luxury-textMuted flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-luxury-gold shrink-0" />
                    <span>
                      <strong>Strict Discretion:</strong> All client names, executive itineraries, and telephone records remain strictly confidential and protected by company privacy policies.
                    </span>
                  </div>
                </div>
              )}

              {/* ================= STEP 5: REVIEW AND SUBMIT ================= */}
              {step === 5 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold block mb-1">
                      Step 5 of 5
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-luxury-textPrimary">
                      Review & Confirm Booking Request
                    </h3>
                    <p className="text-xs text-luxury-textSecondary mt-1">
                      Verify your journey itinerary, vehicle selection, and contact details before transmitting to our 24/7 dispatch desk.
                    </p>
                  </div>

                  {/* Selected Vehicle Preview Banner */}
                  <div className="bg-luxury-card border border-luxury-gold/40 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-luxury">
                    <div className="flex items-center gap-4">
                      <div className="w-24 h-16 rounded-xl overflow-hidden bg-black/70 shrink-0">
                        <img
                          src={formData.selected_vehicle_obj?.image || "/images/custom/fleet-sedan.webp"}
                          alt={formData.vehicle_preference}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-wider text-luxury-gold block">
                          Selected Vehicle Class
                        </span>
                        <h4 className="font-serif text-base sm:text-lg font-bold text-luxury-textPrimary">
                          {formData.vehicle_preference}
                        </h4>
                        <div className="flex items-center gap-3 text-[11px] text-luxury-textMuted mt-0.5">
                          <span>Up to {formData.selected_vehicle_obj?.passengers || 3} Passengers</span>
                          <span>&bull;</span>
                          <span>{formData.selected_vehicle_obj?.luggage || 3} Suitcases</span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-3.5 py-1.5 rounded-lg bg-luxury-surface border border-luxury-border text-xs text-luxury-gold hover:underline flex items-center gap-1.5"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Change Vehicle</span>
                    </button>
                  </div>

                  {/* Summary Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Journey Itinerary Card */}
                    <div className="bg-luxury-card border border-luxury-border rounded-2xl p-5 space-y-3">
                      <div className="flex items-center justify-between pb-2 border-b border-luxury-border/60">
                        <span className="text-xs font-semibold uppercase tracking-wider text-luxury-gold flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" /> Journey Itinerary
                        </span>
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="text-xs text-luxury-gold hover:underline"
                        >
                          Edit
                        </button>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div>
                          <span className="text-luxury-textMuted block text-[11px]">Trip Type:</span>
                          <span className="font-semibold text-luxury-textPrimary uppercase font-mono">
                            {formData.trip_type === 'round_trip' ? 'Round-Trip Itinerary' : 'One-Way Transfer'}
                          </span>
                        </div>

                        <div>
                          <span className="text-luxury-textMuted block text-[11px]">Pickup Location:</span>
                          <span className="font-medium text-luxury-textPrimary">{formData.pickup_location}</span>
                        </div>

                        <div>
                          <span className="text-luxury-textMuted block text-[11px]">Destination:</span>
                          <span className="font-medium text-luxury-textPrimary">{formData.dropoff_location}</span>
                        </div>

                        <div>
                          <span className="text-luxury-textMuted block text-[11px]">Pickup Date & Time:</span>
                          <span className="font-semibold text-luxury-gold">
                            {formData.pickup_date} at {formData.pickup_time}
                          </span>
                        </div>

                        {formData.trip_type === 'round_trip' && (
                          <div>
                            <span className="text-luxury-textMuted block text-[11px]">Return Date & Time:</span>
                            <span className="font-semibold text-luxury-gold">
                              {formData.return_date} at {formData.return_time}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Passenger & Flight Details Card */}
                    <div className="bg-luxury-card border border-luxury-border rounded-2xl p-5 space-y-3">
                      <div className="flex items-center justify-between pb-2 border-b border-luxury-border/60">
                        <span className="text-xs font-semibold uppercase tracking-wider text-luxury-gold flex items-center gap-1.5">
                          <Plane className="w-3.5 h-3.5" /> Specs & Flight Info
                        </span>
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="text-xs text-luxury-gold hover:underline"
                        >
                          Edit
                        </button>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <span className="text-luxury-textMuted block text-[11px]">Passengers:</span>
                            <span className="font-semibold text-luxury-textPrimary">{formData.passengers}</span>
                          </div>
                          <div>
                            <span className="text-luxury-textMuted block text-[11px]">Luggage:</span>
                            <span className="font-semibold text-luxury-textPrimary">{formData.luggage} Bags</span>
                          </div>
                        </div>

                        <div>
                          <span className="text-luxury-textMuted block text-[11px]">Service Type:</span>
                          <span className="font-medium text-luxury-textPrimary">{formData.service_type}</span>
                        </div>

                        {formData.is_airport ? (
                          <div className="pt-2 border-t border-luxury-border/50 space-y-1">
                            <span className="text-luxury-gold font-semibold block text-[11px]">
                              Airport Transfer: {formData.airport_code} ({formData.flight_type})
                            </span>
                            {(formData.airline || formData.flight_number) && (
                              <span className="text-luxury-textSecondary block">
                                Flight: {formData.airline} {formData.flight_number}
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="text-luxury-textMuted text-[11px]">
                            Non-airport point-to-point charter
                          </div>
                        )}

                        {formData.amenities.length > 0 && (
                          <div className="pt-2 border-t border-luxury-border/50">
                            <span className="text-luxury-textMuted block text-[11px]">Requested Amenities:</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {formData.amenities.map(a => (
                                <span key={a} className="px-2 py-0.5 rounded text-[10px] bg-luxury-surface text-luxury-gold border border-luxury-gold/20">
                                  {a}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Customer Contact Card */}
                    <div className="md:col-span-2 bg-luxury-card border border-luxury-border rounded-2xl p-5 space-y-3">
                      <div className="flex items-center justify-between pb-2 border-b border-luxury-border/60">
                        <span className="text-xs font-semibold uppercase tracking-wider text-luxury-gold flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5" /> Primary Client Information
                        </span>
                        <button
                          type="button"
                          onClick={() => setStep(4)}
                          className="text-xs text-luxury-gold hover:underline"
                        >
                          Edit
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                        <div>
                          <span className="text-luxury-textMuted block text-[11px]">Full Name:</span>
                          <span className="font-semibold text-luxury-textPrimary">{formData.full_name}</span>
                        </div>
                        <div>
                          <span className="text-luxury-textMuted block text-[11px]">Email Address:</span>
                          <span className="font-semibold text-luxury-textPrimary">{formData.email}</span>
                        </div>
                        <div>
                          <span className="text-luxury-textMuted block text-[11px]">Telephone:</span>
                          <span className="font-semibold text-luxury-gold">{formData.phone}</span>
                        </div>
                      </div>

                      {formData.customer_notes && (
                        <div className="pt-2 border-t border-luxury-border/50 text-xs">
                          <span className="text-luxury-textMuted block text-[11px]">Dispatch Notes:</span>
                          <p className="text-luxury-textSecondary">{formData.customer_notes}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Submission Disclaimer Banner */}
                  <div className="p-4 rounded-xl bg-luxury-card border border-luxury-border text-xs text-luxury-textSecondary space-y-1">
                    <p className="font-medium text-luxury-textPrimary">
                      Reservation Request Notice:
                    </p>
                    <p className="leading-relaxed">
                      By submitting this request, your details are transmitted directly to our executive dispatch desk. No payment is charged today. A dispatcher will inspect route staging, buffer requirements, and transmit your all-inclusive formal quotation.
                    </p>
                  </div>
                </div>
              )}

              {/* Form Navigation Controls (Previous & Continue/Submit) */}
              <div className="pt-6 border-t border-luxury-border flex items-center justify-between gap-4">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={loading}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-luxury-card border border-luxury-border text-xs font-semibold tracking-wider text-luxury-textSecondary hover:text-luxury-textPrimary hover:bg-luxury-surface transition-all"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>
                ) : (
                  <div />
                )}

                {step < 5 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-luxury-gold hover:bg-luxury-goldHover text-luxury-bg font-bold text-xs tracking-wider uppercase transition-all shadow-luxury-gold active:scale-95 ml-auto"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <Button
                    type="button"
                    variant="primary"
                    size="lg"
                    loading={loading}
                    onClick={handleSubmit}
                    className="font-bold text-xs uppercase tracking-wider ml-auto shadow-luxury-gold"
                  >
                    Submit Booking Request
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default BookingPage;

