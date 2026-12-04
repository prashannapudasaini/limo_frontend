import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, Users, Plane, MapPin, Plus, X, ArrowRight } from 'lucide-react';
import GoogleAddressAutocomplete from '../booking/GoogleAddressAutocomplete';

const AIRPORTS = [
  { code: 'MDT', name: 'Harrisburg International Airport (MDT)', rate: 195 },
  { code: 'PHL', name: 'Philadelphia International Airport (PHL)', rate: 295 },
  { code: 'JFK', name: 'John F. Kennedy International Airport (JFK)', rate: 495 },
  { code: 'LGA', name: 'LaGuardia Airport (LGA)', rate: 475 },
  { code: 'EWR', name: 'Newark Liberty International Airport (EWR)', rate: 425 },
  { code: 'BWI', name: 'Baltimore/Washington International (BWI)', rate: 285 },
  { code: 'DCA', name: 'Ronald Reagan Washington National Airport (DCA)', rate: 315 },
];

const HeroQuickBookingWidget = () => {
  const navigate = useNavigate();
  const [tripType, setTripType] = useState('one_way'); // 'one_way' | 'round_trip' | 'hourly'
  const [pickupMode, setPickupMode] = useState('address'); // 'address' | 'airport'
  const [dropoffMode, setDropoffMode] = useState('address'); // 'address' | 'airport'
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [stops, setStops] = useState([]);
  const [pickupDate, setPickupDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [pickupTime, setPickupTime] = useState('10:00');
  const [passengers, setPassengers] = useState(2);
  const [durationHours, setDurationHours] = useState(3);

  const handleAddStop = () => setStops((prev) => [...prev, '']);
  const handleStopChange = (idx, val) => setStops((prev) => prev.map((s, i) => (i === idx ? val : s)));
  const handleRemoveStop = (idx) => setStops((prev) => prev.filter((_, i) => i !== idx));

  const handleLaunchBooking = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    const isHourly = tripType === 'hourly';

    params.set('service', isHourly ? 'Private Chauffeur Service (Hourly)' : (pickupMode === 'airport' || dropoffMode === 'airport') ? 'Airport Transfers' : 'Corporate Transportation');
    if (pickupLocation.trim()) params.set('pickup', pickupLocation.trim());
    if (dropoffLocation.trim()) params.set('dropoff', dropoffLocation.trim());
    if (pickupDate) params.set('date', pickupDate);
    if (pickupTime) params.set('time', pickupTime);
    params.set('passengers', String(passengers));
    if (isHourly) params.set('duration', String(durationHours));

    const matchedAirport = AIRPORTS.find(
      (a) => a.name === pickupLocation || a.name === dropoffLocation
    );
    if (matchedAirport) params.set('airport', matchedAirport.code);

    navigate(`/booking?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleLaunchBooking}
      className="w-full max-w-xl md:max-w-[606px] mx-auto bg-white text-zinc-900 rounded-2xl p-5 sm:p-7 shadow-2xl border border-zinc-200 space-y-4 text-left"
    >
      {/* Header */}
      <div className="text-center space-y-0.5">
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-zinc-900">
          Book Your Ride
        </h2>
        <p className="text-xs text-zinc-500">
          Get an instant quote in seconds • 2025 Lincoln Navigator L
        </p>
      </div>

      {/* Trip Type Tabs: One-Way | Round Trip | Hourly */}
      <div className="bg-zinc-100 p-1 rounded-xl grid grid-cols-3 gap-1">
        {[
          { id: 'one_way', label: 'One-Way' },
          { id: 'round_trip', label: 'Round Trip' },
          { id: 'hourly', label: 'Hourly' }
        ].map((tab) => {
          const active = tripType === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTripType(tab.id)}
              className={`py-2 rounded-lg text-xs font-medium transition-all min-h-[38px] ${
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

      {/* Pickup Location + Address/Airport Toggle */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-zinc-800">Pickup Location</label>
          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPickupMode('address')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                pickupMode === 'address' ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              <MapPin className="w-3 h-3" /> Address
            </button>
            <button
              type="button"
              onClick={() => {
                setPickupMode('airport');
                if (!pickupLocation) setPickupLocation(AIRPORTS[0].name);
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                pickupMode === 'airport' ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              <Plane className="w-3 h-3" /> Airport
            </button>
          </div>
        </div>

        {pickupMode === 'address' ? (
          <GoogleAddressAutocomplete
            id="hero_pickup"
            value={pickupLocation}
            onChange={setPickupLocation}
            placeholder="Enter pickup address"
            light
            hideLabel
          />
        ) : (
          <select
            value={pickupLocation}
            onChange={(e) => setPickupLocation(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:border-[#C5A46D] min-h-[44px]"
          >
            {AIRPORTS.map((a) => (
              <option key={a.code} value={a.name}>{a.name}</option>
            ))}
          </select>
        )}
      </div>

      {/* Dropoff Location + Address/Airport Toggle */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-zinc-800">Dropoff Location</label>
          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={() => setDropoffMode('address')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                dropoffMode === 'address' ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              <MapPin className="w-3 h-3" /> Address
            </button>
            <button
              type="button"
              onClick={() => {
                setDropoffMode('airport');
                if (!dropoffLocation) setDropoffLocation(AIRPORTS[1].name);
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                dropoffMode === 'airport' ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              <Plane className="w-3 h-3" /> Airport
            </button>
          </div>
        </div>

        {dropoffMode === 'address' ? (
          <GoogleAddressAutocomplete
            id="hero_dropoff"
            value={dropoffLocation}
            onChange={setDropoffLocation}
            placeholder="Enter dropoff address"
            light
            hideLabel
          />
        ) : (
          <select
            value={dropoffLocation}
            onChange={(e) => setDropoffLocation(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:border-[#C5A46D] min-h-[44px]"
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
            className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#C5A46D]"
          />
          <button
            type="button"
            onClick={() => handleRemoveStop(idx)}
            className="p-2 rounded-xl border border-zinc-200 text-zinc-500 hover:text-red-600"
            aria-label="Remove stop"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={handleAddStop}
        className="w-full py-2 rounded-xl bg-white border border-zinc-200 hover:border-zinc-300 text-xs font-medium text-zinc-800 flex items-center justify-center gap-1.5 transition-colors"
      >
        <Plus className="w-3.5 h-3.5" />
        <span>Add Stop</span>
      </button>

      {/* Date | Time | Passengers */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div>
          <label className="block text-[11px] font-semibold text-zinc-700 mb-1">Date</label>
          <div className="relative">
            <Calendar className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="date"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full pl-8 pr-2 py-2 rounded-xl bg-white border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#C5A46D] min-h-[40px]"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-zinc-700 mb-1">Time</label>
          <div className="relative">
            <Clock className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="time"
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              className="w-full pl-8 pr-2 py-2 rounded-xl bg-white border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#C5A46D] min-h-[40px]"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-zinc-700 mb-1">Passengers</label>
          <div className="relative">
            <Users className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={passengers}
              onChange={(e) => setPassengers(Number(e.target.value))}
              className="w-full pl-8 pr-2 py-2 rounded-xl bg-white border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#C5A46D] min-h-[40px]"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? 'passenger' : 'passengers'}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {tripType === 'hourly' && (
        <div>
          <label className="block text-[11px] font-semibold text-zinc-700 mb-1">
            Duration ($125/hr • 3-hr min • 30-min increments)
          </label>
          <select
            value={durationHours}
            onChange={(e) => setDurationHours(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-xl bg-white border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-[#C5A46D]"
          >
            <option value={3}>3.0 Hours (Minimum — $375.00)</option>
            <option value={3.5}>3.5 Hours ($437.50)</option>
            <option value={4}>4.0 Hours ($500.00)</option>
            <option value={4.5}>4.5 Hours ($562.50)</option>
            <option value={5}>5.0 Hours ($625.00)</option>
            <option value={6}>6.0 Hours ($750.00)</option>
          </select>
        </div>
      )}

      {/* Gold CTA Button */}
      <button
        type="submit"
        className="w-full py-3.5 rounded-xl bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md min-h-[48px]"
      >
        <span>Book My Ride</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
};

export default HeroQuickBookingWidget;
