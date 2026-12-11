import React, { useState } from 'react';
import { 
  X, Calendar, Clock, MapPin, Users, Briefcase, 
  Plane, User, Phone, Mail, FileText, CheckCircle2, 
  ShieldCheck, AlertCircle, Trash2, Check, Send, AlertTriangle
} from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';
import { updateBookingStatus, deleteBooking, reviewZellePayment, apiErrorMessage } from '../../services/api';

const STATUS_OPTIONS = [
  "New Request",
  "Under Review",
  "Quote Sent",
  "Awaiting Customer Response",
  "Confirmed",
  "Completed",
  "Cancelled"
];

const BookingDetailModal = ({ booking, onClose, onUpdated, onDeleted }) => {
  const [status, setStatus] = useState(booking?.status || 'New Request');
  const [internalNotes, setInternalNotes] = useState(booking?.internal_notes || '');
  const [estimatedQuote, setEstimatedQuote] = useState(booking?.estimated_quote || '');
  const [transportationFare, setTransportationFare] = useState(booking?.transportation_fare ?? booking?.estimated_quote ?? '');
  const [billableHours, setBillableHours] = useState(booking?.billable_hours ?? booking?.duration_hours ?? 3);
  const [garageTravelCharge, setGarageTravelCharge] = useState(booking?.garage_travel_charge ?? 0);
  const [tollsAmount, setTollsAmount] = useState(booking?.tolls_amount ?? 0);
  const [parkingAmount, setParkingAmount] = useState(booking?.parking_amount ?? 0);
  const [additionalFees, setAdditionalFees] = useState(booking?.additional_fees ?? 0);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(null); // 'accept' | 'complete' | 'review' | 'quote' | 'save' | 'delete'
  const [successMsg, setSuccessMsg] = useState('');

  if (!booking) return null;

  const buildBillingPayload = () => ({
    internal_notes: internalNotes,
    estimated_quote: estimatedQuote ? parseFloat(estimatedQuote) : null,
    transportation_fare: transportationFare !== '' ? parseFloat(transportationFare) : null,
    billable_hours: billableHours !== '' ? parseFloat(billableHours) : 3,
    garage_travel_charge: garageTravelCharge !== '' ? parseFloat(garageTravelCharge) : 0,
    tolls_amount: tollsAmount !== '' ? parseFloat(tollsAmount) : 0,
    parking_amount: parkingAmount !== '' ? parseFloat(parkingAmount) : 0,
    additional_fees: additionalFees !== '' ? parseFloat(additionalFees) : 0
  });

  const handleZelle = async (received) => {
    setActionLoading(received ? 'zelle-ok' : 'zelle-no');
    try {
      const res = await reviewZellePayment(booking.reference_code, received);
      if (onUpdated) onUpdated({ ...booking, payment_status: res.payment_status });
      setSuccessMsg(received ? 'Zelle payment confirmed. Booking marked paid.' : 'Marked as not received. The customer can report it again.');
    } catch (err) {
      setSuccessMsg(apiErrorMessage(err));
    } finally {
      setActionLoading(null);
    }
  };

  const handleUpdateWithStatus = async (newStatus, actionKey) => {
    setActionLoading(actionKey);
    try {
      const updated = await updateBookingStatus(booking.id, {
        status: newStatus,
        ...buildBillingPayload()
      });
      setStatus(newStatus);
      setSuccessMsg(`Status updated to "${newStatus}" successfully.`);
      setTimeout(() => setSuccessMsg(''), 3000);
      if (onUpdated) onUpdated(updated);
    } catch (err) {
      console.error("Failed to update status:", err);
      alert("Error updating booking status.");
    } finally {
      setActionLoading(null);
    }
  };

  const handleSaveNotes = async () => {
    setActionLoading('save');
    try {
      const updated = await updateBookingStatus(booking.id, {
        status,
        ...buildBillingPayload()
      });
      setSuccessMsg('Booking billing, charges, and notes saved.');
      setTimeout(() => setSuccessMsg(''), 3000);
      if (onUpdated) onUpdated(updated);
    } catch (err) {
      console.error("Failed to save booking:", err);
      alert("Error saving booking details.");
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to permanently delete booking enquiry ${booking.reference_code}? This action cannot be undone.`)) {
      setActionLoading('delete');
      try {
        await deleteBooking(booking.id);
        if (onDeleted) onDeleted(booking.id);
        onClose();
      } catch (err) {
        console.error("Failed to delete booking:", err);
        alert("Failed to delete booking record.");
      } finally {
        setActionLoading(null);
      }
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="bg-luxury-surface border border-luxury-border rounded-2xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pinned Header */}
        <div className="shrink-0 p-4 sm:p-5 border-b border-luxury-border flex items-center justify-between bg-luxury-surface z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-base sm:text-lg font-semibold text-luxury-gold">
                {booking.reference_code}
              </span>
              <Badge variant={status}>{status}</Badge>
            </div>
            <span className="text-[11px] text-luxury-textSecondary">
              Submitted: {new Date(booking.created_at).toLocaleString()}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-luxury-textSecondary hover:text-luxury-textPrimary hover:bg-luxury-card transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 text-xs sm:text-sm">
          {successMsg && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 flex items-center gap-2 animate-fade-in text-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {booking.payment_status === 'zelle_pending_verification' && (
            <div className="border border-amber-300 bg-amber-50 rounded-xl p-3 sm:p-4 space-y-2 text-amber-900">
              <span className="text-[11px] font-semibold block">Zelle payment to check</span>
              <p className="text-xs">
                The customer says they sent this payment by Zelle
                {booking.zelle_confirmation ? <> (confirmation <span className="font-mono">{booking.zelle_confirmation}</span>)</> : null}.
                Check your business bank app for a payment with memo <span className="font-mono">{booking.reference_code}</span> before you confirm.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={actionLoading !== null}
                  onClick={() => handleZelle(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs disabled:opacity-50"
                >
                  <Check className="w-3.5 h-3.5" /> Money received, mark paid
                </button>
                <button
                  type="button"
                  disabled={actionLoading !== null}
                  onClick={() => handleZelle(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-amber-400 text-amber-900 font-semibold text-xs disabled:opacity-50"
                >
                  Not received
                </button>
              </div>
            </div>
          )}

          {/* Quick Action Decision Bar */}
          <div className="bg-luxury-card/90 border border-luxury-gold/30 rounded-xl p-3 sm:p-4 space-y-2">
            <span className="text-[11px] font-semibold text-luxury-gold block">
              Quick Dispatch Decision:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleUpdateWithStatus('Confirmed', 'accept')}
                disabled={actionLoading !== null}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors shadow-md active:scale-95 disabled:opacity-50"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{actionLoading === 'accept' ? 'Accepting...' : 'Accept & Confirm Request'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleUpdateWithStatus('Under Review', 'review')}
                disabled={actionLoading !== null}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs transition-colors active:scale-95 disabled:opacity-50"
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{actionLoading === 'review' ? 'Updating...' : 'Put Under Review'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleUpdateWithStatus('Quote Sent', 'quote')}
                disabled={actionLoading !== null}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-purple-700 hover:bg-purple-600 text-white font-semibold text-xs transition-colors active:scale-95 disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{actionLoading === 'quote' ? 'Updating...' : 'Mark Quote Sent'}</span>
              </button>
            </div>
          </div>

          {/* Customer Information */}
          <div className="bg-luxury-card border border-luxury-border rounded-xl p-4 space-y-3">
            <h4 className="text-xs font-semibold text-luxury-gold flex items-center gap-1.5">
              <User className="w-4 h-4" /> Client Contact Information
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-luxury-textMuted block text-[11px]">Full Name:</span>
                <span className="font-semibold text-luxury-textPrimary">{booking.full_name}</span>
              </div>
              <div>
                <span className="text-luxury-textMuted block text-[11px]">Telephone:</span>
                <a href={`tel:${booking.phone}`} className="font-semibold text-luxury-gold hover:underline">
                  {booking.phone}
                </a>
              </div>
              <div className="sm:col-span-2">
                <span className="text-luxury-textMuted block text-[11px]">Email Address:</span>
                <a href={`mailto:${booking.email}`} className="font-semibold text-luxury-textPrimary hover:underline">
                  {booking.email}
                </a>
              </div>
            </div>
          </div>

          {/* Journey Details */}
          <div className="bg-luxury-card border border-luxury-border rounded-xl p-4 space-y-3">
            <h4 className="text-xs font-semibold text-luxury-gold flex items-center gap-1.5">
              <MapPin className="w-4 h-4" /> Itinerary & Journey Details
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pb-2 border-b border-luxury-border/60">
                <div>
                  <span className="text-luxury-textMuted block text-[11px]">Service Category:</span>
                  <span className="font-semibold text-luxury-textPrimary">{booking.service_type}</span>
                </div>
                <div>
                  <span className="text-luxury-textMuted block text-[11px]">Trip Type:</span>
                  <span className="font-semibold text-luxury-textPrimary">{booking.trip_type}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pb-2 border-b border-luxury-border/60">
                <div>
                  <span className="text-luxury-textMuted block text-[11px]">Pickup Date & Time:</span>
                  <span className="font-semibold text-luxury-textPrimary">{booking.pickup_date} at {booking.pickup_time}</span>
                </div>
                {booking.return_date && (
                  <div>
                    <span className="text-luxury-textMuted block text-[11px]">Return Date & Time:</span>
                    <span className="font-semibold text-luxury-textPrimary">{booking.return_date} at {booking.return_time}</span>
                  </div>
                )}
              </div>

              <div className="space-y-2 pb-2 border-b border-luxury-border/60">
                <div>
                  <span className="text-luxury-textMuted block text-[11px]">Pickup Address:</span>
                  <span className="font-medium text-luxury-textPrimary">{booking.pickup_location}</span>
                </div>
                <div>
                  <span className="text-luxury-textMuted block text-[11px]">Destination Address:</span>
                  <span className="font-medium text-luxury-textPrimary">{booking.dropoff_location}</span>
                </div>
              </div>

              {/* Passengers & Vehicle */}
              <div className="grid grid-cols-2 gap-2 pb-2 border-b border-luxury-border/60">
                <div>
                  <span className="text-luxury-textMuted block text-[11px]">Passengers:</span>
                  <span className="font-semibold text-luxury-textPrimary">{booking.passengers} Passengers</span>
                </div>
                <div>
                  <span className="text-luxury-textMuted block text-[11px]">Luggage Bags:</span>
                  <span className="font-semibold text-luxury-textPrimary">{booking.luggage} Bags</span>
                </div>
                <div className="col-span-2">
                  <span className="text-luxury-textMuted block text-[11px]">Preferred Vehicle Class:</span>
                  <span className="font-semibold text-luxury-gold">{booking.vehicle_preference || 'Executive Sedan'}</span>
                </div>
              </div>

              {/* Airport & Flight details if present */}
              {booking.airport_code && (
                <div className="bg-luxury-surface/90 p-3 rounded-lg border border-luxury-gold/30 space-y-1.5">
                  <span className="text-[10px] font-semibold text-luxury-gold flex items-center gap-1">
                    <Plane className="w-3.5 h-3.5" /> Airport Transfer Information
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    <div>
                      <span className="text-luxury-textMuted block text-[11px]">Airport:</span>
                      <span className="font-semibold text-luxury-textPrimary">{booking.airport_code}</span>
                    </div>
                    <div>
                      <span className="text-luxury-textMuted block text-[11px]">Transfer Type:</span>
                      <span className="font-semibold text-luxury-textPrimary capitalize">{booking.flight_type || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-luxury-textMuted block text-[11px]">Airline:</span>
                      <span className="font-semibold text-luxury-textPrimary">{booking.airline || '—'}</span>
                    </div>
                    <div>
                      <span className="text-luxury-textMuted block text-[11px]">Flight Number:</span>
                      <span className="font-semibold text-luxury-textPrimary">{booking.flight_number || '—'}</span>
                    </div>
                    {booking.flight_date && (
                      <div>
                        <span className="text-luxury-textMuted block text-[11px]">Flight Date:</span>
                        <span className="font-semibold text-luxury-textPrimary">{booking.flight_date}</span>
                      </div>
                    )}
                    {booking.flight_time && (
                      <div>
                        <span className="text-luxury-textMuted block text-[11px]">Flight Time:</span>
                        <span className="font-semibold text-luxury-textPrimary">{booking.flight_time}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Special Requests & Client Notes */}
              {(booking.special_requests || booking.customer_notes) && (
                <div className="space-y-2 pt-1">
                  {booking.special_requests && (
                    <div>
                      <span className="text-luxury-textMuted block text-[11px]">Special Requests:</span>
                      <p className="p-2.5 rounded-lg bg-luxury-surface border border-luxury-border text-xs text-luxury-textSecondary">
                        {booking.special_requests}
                      </p>
                    </div>
                  )}
                  {booking.customer_notes && (
                    <div>
                      <span className="text-luxury-textMuted block text-[11px]">Customer Dispatch Notes:</span>
                      <p className="p-2.5 rounded-lg bg-luxury-surface border border-luxury-border text-xs text-luxury-textSecondary">
                        {booking.customer_notes}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Dispatch Control & Status Management */}
          <div className="bg-luxury-card/90 border border-luxury-border rounded-xl p-4 space-y-4">
            <h4 className="text-xs font-semibold text-luxury-gold flex items-center gap-1.5">
              <FileText className="w-4 h-4" /> Dispatch Management & Internal Notes
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-luxury-textSecondary mb-1.5 font-medium">
                  Update Request Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full bg-luxury-surface border border-luxury-border rounded-xl px-3 py-2 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[40px]"
                >
                  {STATUS_OPTIONS.map(opt => (
                    <option key={opt} value={opt} className="bg-luxury-card text-luxury-textPrimary">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-luxury-textSecondary mb-1.5 font-medium">
                  Final Transportation Fare ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={transportationFare}
                  onChange={(e) => {
                    setTransportationFare(e.target.value);
                    setEstimatedQuote(e.target.value);
                  }}
                  placeholder="e.g. 375.00"
                  className="w-full bg-luxury-surface border border-luxury-border rounded-xl px-3 py-2 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[40px]"
                />
              </div>
            </div>

            {/* Itemized Billing Controls (30-min hours, Garage Travel, Tolls, Parking) */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2 border-t border-luxury-border/60">
              <div>
                <label className="block text-[11px] text-luxury-textMuted mb-1">Billable Hrs</label>
                <input
                  type="number"
                  step="0.5"
                  min="3"
                  value={billableHours}
                  onChange={(e) => setBillableHours(e.target.value)}
                  className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-2.5 py-2 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                />
              </div>
              <div>
                <label className="block text-[11px] text-luxury-textMuted mb-1">Garage ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={garageTravelCharge}
                  onChange={(e) => setGarageTravelCharge(e.target.value)}
                  className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-2.5 py-2 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                />
              </div>
              <div>
                <label className="block text-[11px] text-luxury-textMuted mb-1">Tolls ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={tollsAmount}
                  onChange={(e) => setTollsAmount(e.target.value)}
                  className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-2.5 py-2 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                />
              </div>
              <div>
                <label className="block text-[11px] text-luxury-textMuted mb-1">Parking ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={parkingAmount}
                  onChange={(e) => setParkingAmount(e.target.value)}
                  className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-2.5 py-2 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                />
              </div>
              <div>
                <label className="block text-[11px] text-luxury-textMuted mb-1">Other Fees ($)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={additionalFees}
                  onChange={(e) => setAdditionalFees(e.target.value)}
                  className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-2.5 py-2 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                />
              </div>
            </div>

            {/* Separate Driver Gratuity & Receipt Summary */}
            <div className="bg-luxury-surface border border-luxury-border rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div>
                <span className="text-[10px] text-luxury-gold font-semibold block">
                  Driver Gratuity (Separate from Company Revenue)
                </span>
                <span className="text-luxury-textSecondary">
                  {Number(booking.gratuity_amount || 0) > 0
                    ? `$${Number(booking.gratuity_amount).toFixed(2)} (${booking.gratuity_percentage || 0}% via ${booking.gratuity_method === 'cash_to_driver' ? 'Cash to Driver' : 'Card'})`
                    : 'No post-trip gratuity recorded yet'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleUpdateWithStatus('Completed', 'complete')}
                  disabled={actionLoading !== null || status === 'Completed'}
                  className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-600 hover:text-white text-[11px] font-semibold disabled:opacity-50"
                >
                  Mark Completed
                </button>
                <a
                  href={`/receipt/${booking.reference_code}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-luxury-gold/15 border border-luxury-gold/40 text-luxury-gold hover:bg-luxury-gold hover:text-white text-[11px] font-semibold"
                >
                  Open Receipt
                </a>
              </div>
            </div>

            <div>
              <label className="block text-xs text-luxury-textSecondary mb-1.5 font-medium">
                Internal Dispatch Notes
              </label>
              <textarea
                rows="3"
                value={internalNotes}
                onChange={(e) => setInternalNotes(e.target.value)}
                placeholder="Private dispatch notes, assigned chauffeur, toll estimates, client phone call log..."
                className="w-full bg-luxury-surface border border-luxury-border rounded-xl p-3 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold placeholder-luxury-textMuted"
              />
            </div>
          </div>
        </div>

        {/* Pinned Modal Footer */}
        <div className="shrink-0 p-4 sm:p-5 border-t border-luxury-border flex items-center justify-between gap-3 bg-luxury-surface">
          <button
            type="button"
            onClick={handleDelete}
            disabled={actionLoading === 'delete'}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs text-red-700 hover:bg-red-50 border border-transparent hover:border-red-200 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{actionLoading === 'delete' ? 'Deleting...' : 'Delete Request'}</span>
          </button>

          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={onClose}>
              Close
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleSaveNotes}
              loading={actionLoading === 'save'}
              className="font-semibold text-xs"
            >
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDetailModal;
