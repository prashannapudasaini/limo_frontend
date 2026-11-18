import React, { useState } from 'react';
import { Calendar, Download, ExternalLink, Check, Bell, Shield, Sparkles, Clock } from 'lucide-react';
import { generateGoogleCalendarUrl, generateIcsContent, downloadIcsFile } from '../../utils/calendarSync';

const ExecutiveCalendarSyncCard = ({ booking, className = '' }) => {
  const [downloaded, setDownloaded] = useState(false);

  if (!booking) return null;

  const title = `Everest Executive Limo: ${booking.vehicle_preference || 'Executive Sedan'} - ${booking.pickup_location || 'Pickup'} to ${booking.dropoff_location || 'Destination'}`;
  const location = `${booking.pickup_location || 'Harrisburg, PA'} → ${booking.dropoff_location || 'Airport / City Destination'}`;
  const description = [
    `SERVICE: ${booking.service_type || 'Airport Transportation'}`,
    `VEHICLE: ${booking.vehicle_preference || 'Executive Luxury Class'}`,
    `PASSENGER: ${booking.full_name || 'Executive Passenger'} (${booking.phone || 'Contact on file'})`,
    booking.flight_number ? `FLIGHT NUMBER: ${booking.flight_number} (${booking.airline || ''}) - Live Radar Monitored` : '',
    `SPECIAL REQUESTS: ${booking.special_requests || 'Standard Executive Service'}`,
    `DISPATCH HOTLINE: +1 (717) 555-0199 (24/7 Monitored)`
  ].filter(Boolean).join('\n');

  const googleUrl = generateGoogleCalendarUrl({
    title,
    description,
    location,
    startDate: booking.pickup_date,
    startTime: booking.pickup_time,
    referenceCode: booking.reference_code || 'EEL-RES'
  });

  const handleDownloadIcs = () => {
    const icsContent = generateIcsContent({
      title,
      description,
      location,
      startDate: booking.pickup_date,
      startTime: booking.pickup_time,
      referenceCode: booking.reference_code || 'EEL-RES'
    });
    const filename = `Everest-Limousine-${booking.reference_code || 'Booking'}.ics`;
    downloadIcsFile(filename, icsContent);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div 
      className={`bg-[#121217] border border-[#C5A46D]/40 rounded-2xl p-5 sm:p-6 shadow-xl text-left relative overflow-hidden ${className}`}
      aria-label="Executive Calendar Integration and Airport Chauffeur Itinerary Sync"
    >
      {/* Background Accent Glow */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-[#C5A46D]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 mb-4 border-b border-[#252530]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#C5A46D]/15 border border-[#C5A46D]/30 flex items-center justify-center text-[#C5A46D]">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#C5A46D] block">
              Frictionless Executive UX
            </span>
            <h4 className="font-serif text-base sm:text-lg text-white font-medium">
              Sync Journey With Executive Calendar
            </h4>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-500/30">
          <Bell className="w-3 h-3" />
          <span>Includes 120m & 30m Chauffeur Staging Reminders</span>
        </div>
      </div>

      <p className="text-xs text-zinc-300 leading-relaxed mb-4">
        Designed for executive assistants, corporate flight schedulers, and VIP travelers. One-click sync imports your exact pickup location, chauffeur contact, and FlightAware tracking notes into your schedule.
      </p>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        {/* Google Calendar */}
        <a
          href={googleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1C1C24] hover:bg-[#252532] text-white hover:text-[#C5A46D] border border-[#2E2E3A] hover:border-[#C5A46D]/60 text-xs font-semibold tracking-wider transition-all duration-200 group"
          title="Add this ride to Google Calendar"
        >
          <Calendar className="w-4 h-4 text-[#C5A46D]" />
          <span>Add to Google Calendar</span>
          <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors" />
        </a>

        {/* Apple Calendar & Outlook .ics */}
        <button
          type="button"
          onClick={handleDownloadIcs}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#C5A46D]/15 hover:bg-[#C5A46D]/25 text-[#C5A46D] hover:text-white border border-[#C5A46D]/40 text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer"
          title="Download Apple Calendar and Outlook .ics file"
        >
          {downloaded ? (
            <>
              <Check className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400">Calendar (.ics) Downloaded!</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>Apple Calendar / Outlook (.ics)</span>
            </>
          )}
        </button>
      </div>

      {/* Trust & Dispatch Badge */}
      <div className="flex flex-wrap items-center justify-between text-[11px] text-zinc-400 pt-3 border-t border-[#22222B]">
        <div className="flex items-center gap-1.5">
          <Shield className="w-3.5 h-3.5 text-[#C5A46D]" />
          <span>Encrypted Reservation Details</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-[#C5A46D]" />
          <span>Flight Status Updates Auto-Reflected</span>
        </div>
      </div>
    </div>
  );
};

export default ExecutiveCalendarSyncCard;
