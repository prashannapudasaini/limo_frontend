import React, { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Users, Briefcase, Clock, Check, Phone } from 'lucide-react';
import MultiStepBookingForm from '../components/booking/MultiStepBookingForm';
import BookingGate from '../components/booking/BookingGate';
import { VEHICLES } from '../data/fleet';

const VehicleDetailPage = () => {
  const { vehicleId } = useParams();
  const vehicle = VEHICLES.find((v) => v.id === vehicleId);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [vehicleId]);

  if (!vehicle) {
    return <Navigate to="/fleet" replace />;
  }

  const gallery = vehicle.gallery || [{ src: vehicle.image, label: 'Exterior', alt: vehicle.imageAlt }];
  const activePhoto = gallery[activeImageIdx] || gallery[0];
  const otherVehicle = VEHICLES.find((v) => v.id !== vehicle.id);

  return (
    <div className="bg-[#0B0B0C] text-[#FAF8F4] min-h-screen pt-24 sm:pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10 text-xs">
          <div className="flex items-center gap-2 text-zinc-400">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link to="/fleet" className="hover:text-white transition-colors">Vehicle</Link>
            <span>/</span>
            <span className="text-[#C5A46D] font-medium">{vehicle.name}</span>
          </div>

          <Link
            to="/fleet"
            className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-[#C5A46D] transition-colors font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span>Back to all vehicles</span>
          </Link>
        </div>

        {/* Main 12-Column Grid: Left Vehicle Showcase + Details, Right Embedded Booking Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Gallery, Description, Specs & Pricing Policy */}
          <div className="lg:col-span-7 space-y-6">
            {/* Title Block */}
            <div>
              <span className="block text-xs font-medium tracking-[0.14em] uppercase text-[#C5A46D] mb-2">
                {vehicle.category}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white leading-[1.1]">
                {vehicle.name}
              </h1>
              <p className="text-sm sm:text-base text-[#C5A46D] mt-1.5">{vehicle.tagline}</p>
            </div>

            {/* Primary Image Gallery */}
            <div className="space-y-3">
              <div className="relative aspect-[16/10] bg-black rounded-xl overflow-hidden border border-white/10">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-md bg-black/80 border border-white/15 text-[11px] text-zinc-200">
                  {activePhoto.label}
                </div>
              </div>

              {gallery.length > 1 && (
                <div className="grid grid-cols-3 gap-3">
                  {gallery.map((photo, idx) => {
                    const isSelected = idx === activeImageIdx;
                    return (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        className={`group text-left rounded-lg overflow-hidden border transition-colors bg-[#121215] ${
                          isSelected
                            ? 'border-[#C5A46D]'
                            : 'border-white/10 hover:border-white/30'
                        }`}
                      >
                        <div className="aspect-[16/9] bg-black overflow-hidden">
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            className="w-full h-full object-cover object-center"
                            loading="lazy"
                          />
                        </div>
                        <div
                          className={`px-2.5 py-1.5 text-[11px] truncate ${
                            isSelected ? 'text-[#C5A46D] font-medium' : 'text-zinc-400'
                          }`}
                        >
                          {photo.label}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Key Specifications Strip */}
            <div className="bg-[#121215] border border-white/10 rounded-xl p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-3 gap-4 tabular-nums">
              <div>
                <span className="text-xs text-zinc-400 flex items-center gap-1.5 mb-1">
                  <Users className="w-3.5 h-3.5 text-[#C5A46D]" strokeWidth={1.6} />
                  Passenger capacity
                </span>
                <span className="text-sm sm:text-base font-medium text-white">
                  Up to {vehicle.passengers} passengers
                </span>
              </div>
              <div>
                <span className="text-xs text-zinc-400 flex items-center gap-1.5 mb-1">
                  <Briefcase className="w-3.5 h-3.5 text-[#C5A46D]" strokeWidth={1.6} />
                  Luggage capacity
                </span>
                <span className="text-sm sm:text-base font-medium text-white">
                  Up to {vehicle.luggage} bags
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-xs text-zinc-400 flex items-center gap-1.5 mb-1">
                  <Clock className="w-3.5 h-3.5 text-[#C5A46D]" strokeWidth={1.6} />
                  Pricing structure
                </span>
                <span className="text-sm sm:text-base font-medium text-[#C5A46D]">
                  {vehicle.rateLabel}
                </span>
              </div>
            </div>

            {/* Full Editorial Description */}
            <div className="bg-[#121215] border border-white/10 rounded-xl p-5 sm:p-6 space-y-3">
              <h2 className="font-serif text-xl sm:text-2xl text-white">
                About the {vehicle.name}
              </h2>
              <p className="text-sm text-zinc-300 leading-relaxed">{vehicle.description}</p>
              {vehicle.longDescription && (
                <p className="text-sm text-zinc-400 leading-relaxed">{vehicle.longDescription}</p>
              )}
            </div>

            {/* Best For & Cabin Features */}
            <div className="bg-[#121215] border border-white/10 rounded-xl p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xs uppercase tracking-[0.14em] text-[#C5A46D] font-medium mb-3">
                  Ideal for
                </h3>
                <ul className="space-y-2 text-sm text-zinc-300">
                  {vehicle.bestFor.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" strokeWidth={1.75} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-[0.14em] text-[#C5A46D] font-medium mb-3">
                  Vehicle highlights
                </h3>
                <ul className="space-y-2 text-sm text-zinc-300">
                  {vehicle.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" strokeWidth={1.75} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Pricing Conditions & Direct Phone */}
            {vehicle.pricingNotes && (
              <div className="bg-[#121215] border border-white/10 rounded-xl p-5 sm:p-6 space-y-3">
                <h3 className="text-xs uppercase tracking-[0.14em] text-[#C5A46D] font-medium">
                  Rates &amp; booking terms
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-zinc-300">
                  {vehicle.pricingNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" strokeWidth={1.75} />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400">
                  <span>Questions before booking? Call or message us directly.</span>
                  <a
                    href="tel:+19294037867"
                    className="inline-flex items-center gap-1.5 text-[#C5A46D] hover:text-white font-medium tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5" strokeWidth={1.6} />
                    <span>(929) 403-7867</span>
                  </a>
                </div>
              </div>
            )}

            {/* Switch to the Other Vehicle */}
            {otherVehicle && (
              <Link
                to={`/fleet/${otherVehicle.id}`}
                className="flex items-center justify-between gap-4 bg-[#121215] border border-white/10 hover:border-[#C5A46D]/50 rounded-xl p-4 transition-colors group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={otherVehicle.image}
                    alt={otherVehicle.imageAlt}
                    className="w-24 h-16 object-cover rounded-lg border border-white/10 shrink-0"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <span className="text-[11px] uppercase tracking-[0.12em] text-zinc-400 block">
                      Also in our fleet
                    </span>
                    <span className="font-serif text-lg text-white group-hover:text-[#C5A46D] transition-colors truncate block">
                      {otherVehicle.name}
                    </span>
                    <span className="text-xs text-zinc-400">
                      Up to {otherVehicle.passengers} passengers · {otherVehicle.rateLabel}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#C5A46D] shrink-0" strokeWidth={1.75} />
              </Link>
            )}
          </div>

          {/* Right Column: Sticky Embedded Booking Form */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <BookingGate><MultiStepBookingForm preselectedVehicleId={vehicle.id} /></BookingGate>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetailPage;
