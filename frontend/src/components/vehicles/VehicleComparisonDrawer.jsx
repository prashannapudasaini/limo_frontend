import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Users, Briefcase, Check, ArrowRight, ShieldCheck, Sparkles, Scale, Trash2 } from 'lucide-react';

const VehicleComparisonDrawer = ({
  selectedVehicles = [],
  onRemoveVehicle,
  onClearAll,
  isOpen = false,
  onClose
}) => {
  const navigate = useNavigate();

  if (!isOpen && selectedVehicles.length === 0) return null;

  const handleBookVehicle = (veh) => {
    onClose();
    navigate(`/booking?vehicle=${encodeURIComponent(veh.name)}&service=Executive%20Transportation`);
  };

  return (
    <>
      {/* Floating Bottom Comparison Pill (Visible when 1+ vehicles selected and drawer is closed) */}
      {!isOpen && selectedVehicles.length > 0 && (
        <aside
          aria-label="Vehicle Comparison Bar"
          className="fixed bottom-20 lg:bottom-8 left-1/2 -translate-x-1/2 z-40 animate-scale-up"
        >
          <div className="flex items-center gap-2 sm:gap-3 bg-[#121216]/95 backdrop-blur-2xl border border-[#C5A46D]/60 text-white pl-4 pr-3 py-2.5 rounded-full shadow-[0_12px_35px_rgba(0,0,0,0.85)] hover:border-[#C5A46D] transition-all">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#C5A46D] text-[#0B0B0C] flex items-center justify-center font-bold text-xs">
                {selectedVehicles.length}
              </span>
              <span className="text-xs font-semibold tracking-wide">
                Vehicle{selectedVehicles.length > 1 ? 's' : ''} Ready to Compare
              </span>
            </div>

            <button
              type="button"
              onClick={onClose} // triggers toggle open in parent
              className="px-4 py-1.5 rounded-full bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
            >
              Compare Side-by-Side
            </button>

            <button
              type="button"
              onClick={onClearAll}
              className="p-1 rounded-full text-zinc-400 hover:text-white transition-colors"
              title="Clear comparison"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </aside>
      )}

      {/* Main Slide-Up Comparison Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-5xl max-h-[92vh] sm:max-h-[85vh] bg-[#121216] border border-[#2E2E38] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden text-white">
            
            {/* Modal Header Strip */}
            <div className="flex items-center justify-between px-5 sm:px-8 py-4 sm:py-5 border-b border-[#24242C] bg-[#15151B]">
              <div>
                <div className="flex items-center gap-2">
                  <Scale className="w-4 h-4 text-[#C5A46D]" />
                  <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A46D]">
                    Executive Fleet Comparison
                  </span>
                </div>
                <h3 className="font-serif text-lg sm:text-2xl font-normal text-white mt-0.5">
                  Side-by-Side Chauffeur Vehicle Specifications
                </h3>
              </div>

              <div className="flex items-center gap-3">
                {selectedVehicles.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearAll}
                    className="text-xs text-zinc-400 hover:text-red-400 flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Clear All</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-full bg-[#1F1F26] text-zinc-300 hover:text-white hover:bg-[#282834] transition-colors"
                  aria-label="Close comparison drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Comparison Body Content */}
            <div className="flex-1 overflow-y-auto overflow-x-auto p-4 sm:p-8 space-y-6">
              {selectedVehicles.length === 0 ? (
                <div className="text-center py-12">
                  <Scale className="w-10 h-10 text-[#C5A46D] mx-auto mb-3 opacity-60" />
                  <p className="text-sm text-zinc-400 mb-2">No vehicles selected for comparison yet.</p>
                  <p className="text-xs text-zinc-500">
                    Click the <strong>"+ Compare"</strong> button on any vehicle card to see luggage, passenger space, and pricing side-by-side.
                  </p>
                </div>
              ) : (
                <div className={`grid gap-4 sm:gap-6 ${
                  selectedVehicles.length === 1 
                    ? 'grid-cols-1 max-w-md mx-auto' 
                    : selectedVehicles.length === 2 
                    ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto' 
                    : 'grid-cols-1 sm:grid-cols-3'
                }`}>
                  {selectedVehicles.map((vehicle) => (
                    <div
                      key={vehicle.id}
                      className="bg-[#18181F] border border-[#2B2B36] rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-4 hover:border-[#C5A46D]/60 transition-all shadow-lg"
                    >
                      <div>
                        {/* Vehicle Image & Close Tag */}
                        <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden mb-3 bg-black">
                          <img
                            src={vehicle.image}
                            alt={`${vehicle.name} executive chauffeur fleet comparison`}
                            className="w-full h-full object-cover filter brightness-95"
                          />
                          <button
                            type="button"
                            onClick={() => onRemoveVehicle(vehicle.id)}
                            className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 hover:bg-red-950/80 text-zinc-300 hover:text-red-300 transition-colors"
                            title="Remove from comparison"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Title & Category */}
                        <div className="mb-3">
                          <span className="text-[10px] uppercase tracking-wider text-[#C5A46D] font-bold block">
                            {vehicle.category}
                          </span>
                          <h4 className="font-serif text-base sm:text-lg font-bold text-white leading-snug">
                            {vehicle.name}
                          </h4>
                        </div>

                        {/* Pricing Highlight */}
                        <div className="bg-[#121216] border border-[#24242E] rounded-xl p-3 mb-4">
                          <span className="text-[10px] uppercase tracking-wider text-zinc-400 block">
                            Hourly Rate (3-hour minimum)
                          </span>
                          <div className="flex items-baseline gap-1.5 mt-0.5">
                            <span className="font-serif text-2xl font-bold text-[#C5A46D]">
                              ${vehicle.priceHourly}/hr
                            </span>
                            <span className="text-[11px] text-zinc-400">
                              (airport fares quoted per trip)
                            </span>
                          </div>
                        </div>

                        {/* Specs Comparison Table */}
                        <div className="space-y-2.5 text-xs border-t border-[#262632] pt-3 text-zinc-300">
                          <div className="flex items-center justify-between py-1 border-b border-[#202028]">
                            <span className="text-zinc-400 flex items-center gap-1.5">
                              <Users className="w-3.5 h-3.5 text-[#C5A46D]" /> Seating Capacity
                            </span>
                            <span className="font-bold text-white">{vehicle.passengers} Passengers</span>
                          </div>

                          <div className="flex items-center justify-between py-1 border-b border-[#202028]">
                            <span className="text-zinc-400 flex items-center gap-1.5">
                              <Briefcase className="w-3.5 h-3.5 text-[#C5A46D]" /> Luggage Volume
                            </span>
                            <span className="font-bold text-white">{vehicle.baggage} Full-Size Bags</span>
                          </div>

                          <div className="flex items-center justify-between py-1 border-b border-[#202028]">
                            <span className="text-zinc-400">Cabin Legroom</span>
                            <span className="font-medium text-white">{vehicle.legroom || "Executive First-Class"}</span>
                          </div>

                          <div className="flex items-center justify-between py-1 border-b border-[#202028]">
                            <span className="text-zinc-400">Acoustic Damping</span>
                            <span className="font-medium text-emerald-400">{vehicle.noiseLevel || "< 62 dB"}</span>
                          </div>
                        </div>

                        {/* Key Amenities */}
                        <div className="pt-3">
                          <span className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400 block mb-1.5">
                            Included In-Cabin Amenities:
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {vehicle.amenities.map((item, idx) => (
                              <span
                                key={idx}
                                className="text-[10px] px-2 py-0.5 rounded bg-[#131318] border border-[#272732] text-zinc-300"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Select CTA */}
                      <button
                        type="button"
                        onClick={() => handleBookVehicle(vehicle)}
                        className="w-full py-2.5 rounded-xl bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-luxury-gold flex items-center justify-center gap-1.5 mt-4 cursor-pointer"
                      >
                        <span>Select & Reserve</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Summary Notice */}
            <div className="px-6 py-3 bg-[#15151B] border-t border-[#24242C] flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-400 gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>All vehicle quotations are guaranteed flat rates with zero surge pricing.</span>
              </div>
              <span className="text-zinc-500">Questions? Call us at (929) 403-7867</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VehicleComparisonDrawer;
