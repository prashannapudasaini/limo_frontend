import React, { useState } from 'react';
import {
  CheckCircle2, CreditCard, Banknote, Heart, Receipt,
  Printer, ShieldCheck, ArrowRight, Sparkles
} from 'lucide-react';
import { submitPostTripGratuity } from '../../services/api';

const PRESET_PERCENTAGES = [15, 18, 20, 25];

const PostTripGratuityPanel = ({
  referenceCode,
  bookingStatus = 'Completed',
  transportationFare = 0,
  passengerName = '',
  pickupLocation = '',
  dropoffLocation = '',
  pickupDate = '',
  pickupTime = '',
  existingReceipt = null,
  onReceiptReady
}) => {
  const fare = Number(transportationFare) || 0;
  const isCompleted = String(bookingStatus || '').trim().toLowerCase() === 'completed';
  const [selectionMode, setSelectionMode] = useState('none'); // '15' | '18' | '20' | '25' | 'custom' | 'none'
  const [customAmount, setCustomAmount] = useState('');
  const [gratuityMethod, setGratuityMethod] = useState('card'); // 'card' | 'cash_to_driver' | 'none'
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' | 'cash'
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [receipt, setReceipt] = useState(existingReceipt);

  const computedGratuity = (() => {
    if (selectionMode === 'none') return 0;
    if (selectionMode === 'custom') {
      const val = parseFloat(customAmount);
      return Number.isFinite(val) && val > 0 ? Math.round(val * 100) / 100 : 0;
    }
    const pct = parseFloat(selectionMode);
    if (!Number.isFinite(pct) || fare <= 0) return 0;
    return Math.round(fare * (pct / 100) * 100) / 100;
  })();

  const handleSelectPreset = (pct) => {
    setSelectionMode(String(pct));
    if (gratuityMethod === 'none') setGratuityMethod('card');
    setError(null);
  };

  const handleSelectCustom = () => {
    setSelectionMode('custom');
    if (gratuityMethod === 'none') setGratuityMethod('card');
    setError(null);
  };

  const handleSelectNoGratuity = () => {
    setSelectionMode('none');
    setGratuityMethod('none');
    setCustomAmount('');
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    let redirecting = false;

    try {
      const isNone = selectionMode === 'none' || computedGratuity <= 0;
      const payload = {
        transportation_fare: fare,
        payment_method: paymentMethod,
        gratuity_method: isNone ? 'none' : gratuityMethod,
        gratuity_percentage: isNone
          ? 0
          : selectionMode === 'custom'
            ? (fare > 0 ? Math.round((computedGratuity / fare) * 10000) / 100 : 0)
            : parseFloat(selectionMode),
        custom_amount: selectionMode === 'custom' && !isNone ? computedGratuity : undefined
      };

      const res = await submitPostTripGratuity(referenceCode, payload);
      if (res?.checkout_url) {
        // Card gratuity: the customer approves the charge on Stripe. Nothing is charged before that.
        window.location.assign(res.checkout_url);
        redirecting = true;
        return;
      }
      setReceipt(res);
      if (onReceiptReady) onReceiptReady(res);
    } catch (err) {
      console.error('Gratuity submission error:', err);
      const detail = err?.response?.data?.detail;
      const known = [409, 503].includes(err?.response?.status) && typeof detail === 'string';
      setError(known ? detail : 'Could not save your preference right now. Please try again.');
    } finally {
      if (!redirecting) setSubmitting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (receipt) {
    const showCashNote = receipt.gratuity_method === 'cash_to_driver' && receipt.gratuity_amount > 0;
    return (
      <div className="bg-[#121216] border border-[#C5A46D]/50 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 text-left animate-fadeIn">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#24242C] pb-5">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A46D] font-bold block mb-1">
              Everest Executive Limo LLC • Official Payment Receipt
            </span>
            <h3 className="font-serif text-2xl text-white">
              Thank You for Riding With Us
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Reference: <strong className="text-[#C5A46D]">{receipt.reference_code}</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1A1A20] border border-[#C5A46D]/40 text-xs font-semibold text-[#C5A46D] hover:bg-[#C5A46D] hover:text-[#0B0B0C] transition-colors print:hidden"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save Receipt</span>
          </button>
        </div>

        {/* Trip Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#17171C] border border-[#24242C] rounded-xl p-4">
          <div>
            <span className="text-zinc-500 block text-[10px] uppercase tracking-wider">Passenger</span>
            <span className="text-white font-medium">{receipt.full_name || passengerName || 'Valued Client'}</span>
          </div>
          <div>
            <span className="text-zinc-500 block text-[10px] uppercase tracking-wider">Vehicle</span>
            <span className="text-white font-medium">{receipt.vehicle_preference}</span>
          </div>
          <div>
            <span className="text-zinc-500 block text-[10px] uppercase tracking-wider">Pickup</span>
            <span className="text-zinc-200">{receipt.pickup_location || pickupLocation}</span>
          </div>
          <div>
            <span className="text-zinc-500 block text-[10px] uppercase tracking-wider">Destination</span>
            <span className="text-zinc-200">{receipt.dropoff_location || dropoffLocation}</span>
          </div>
        </div>

        {/* Itemized Receipt: Fare & Gratuity Strictly Separate */}
        <div className="bg-[#0E0E11] border border-[#2A2A32] rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#C5A46D] pb-2 border-b border-[#24242C]">
            <Receipt className="w-4 h-4" />
            <span>Itemized Payment Breakdown</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div>
              <span className="text-white font-medium block">Company Transportation Fare</span>
              <span className="text-[11px] text-zinc-400">
                Payment Method: {receipt.payment_method === 'cash' ? 'Cash' : 'Credit / Debit Card'}
                {receipt.payment_reference ? ` • Ref: ${receipt.payment_reference}` : ''}
              </span>
            </div>
            <span className="text-white font-semibold">${Number(receipt.transportation_fare).toFixed(2)}</span>
          </div>

          {Number(receipt.garage_travel_charge) > 0 && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-300">Garage Travel Charge</span>
              <span className="text-zinc-200">${Number(receipt.garage_travel_charge).toFixed(2)}</span>
            </div>
          )}

          {(Number(receipt.tolls_amount) > 0 || Number(receipt.parking_amount) > 0) && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-300">Tolls &amp; Parking</span>
              <span className="text-zinc-200">
                ${(Number(receipt.tolls_amount || 0) + Number(receipt.parking_amount || 0)).toFixed(2)}
              </span>
            </div>
          )}

          {Number(receipt.additional_fees) > 0 && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-300">Other Applicable Fees</span>
              <span className="text-zinc-200">${Number(receipt.additional_fees).toFixed(2)}</span>
            </div>
          )}

          <div className="flex items-center justify-between text-sm pt-2 border-t border-[#1E1E24]">
            <div>
              <span className="text-white font-medium block">
                Driver Gratuity {receipt.gratuity_percentage > 0 ? `(${receipt.gratuity_percentage}%)` : '(Optional)'}
              </span>
              <span className="text-[11px] text-zinc-400">
                {receipt.gratuity_method === 'card'
                  ? 'Paid by Credit / Debit Card (Separate from company fare)'
                  : receipt.gratuity_method === 'cash_to_driver' || receipt.gratuity_method === 'cash'
                    ? 'Cash Gratuity (Paid directly to driver)'
                    : 'No gratuity added'}
                {receipt.gratuity_payment_reference ? ` • Ref: ${receipt.gratuity_payment_reference}` : ''}
              </span>
            </div>
            <span className="text-[#C5A46D] font-semibold">
              ${Number(receipt.gratuity_amount).toFixed(2)}
            </span>
          </div>

          <div className="pt-3 border-t border-[#C5A46D]/30 flex items-center justify-between">
            <div>
              <span className="text-xs uppercase tracking-wider font-bold text-white block">
                {showCashNote ? 'Total Card / Fare Amount' : 'Total Payment'}
              </span>
              {showCashNote && (
                <span className="text-[11px] text-zinc-400">
                  Plus ${Number(receipt.gratuity_amount).toFixed(2)} cash given directly to driver
                </span>
              )}
            </div>
            <span className="font-serif text-2xl font-bold text-[#C5A46D]">
              ${Number(receipt.total_card_charged).toFixed(2)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-zinc-400">
          <ShieldCheck className="w-4 h-4 text-[#C5A46D] shrink-0" />
          <span>Everest Executive Limo LLC • 1039 E Cherry Street, Palmyra, PA 17078 • (929) 403-7867</span>
        </div>
      </div>
    );
  }

  if (!isCompleted) {
    return (
      <div className="bg-[#121216] border border-[#C5A46D]/40 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-4 text-left">
        <span className="text-[10px] uppercase tracking-widest text-[#C5A46D] font-bold block">
          Reservation Status: {bookingStatus}
        </span>
        <h3 className="font-serif text-2xl text-white">
          Post-Trip Gratuity Available After Trip Completion
        </h3>
        <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
          Thank you for reserving with Everest Executive Limo LLC (Ref: <strong className="text-white">{referenceCode}</strong>). Once your trip is marked as <strong className="text-[#C5A46D]">Completed</strong>, you can return to this page to leave an optional gratuity for your chauffeur and download your itemized payment receipt.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#121216] border border-[#C5A46D]/40 rounded-2xl p-5 sm:p-8 shadow-2xl space-y-6 text-left"
    >
      <div className="border-b border-[#24242C] pb-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5A46D]/10 border border-[#C5A46D]/30 text-[10px] uppercase tracking-widest text-[#C5A46D] font-semibold mb-2">
          <Sparkles className="w-3 h-3" />
          <span>Thank You for Riding with Everest Executive!</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl text-white">
          Would you like to leave a gratuity for your chauffeur?
        </h3>
        <p className="text-xs sm:text-sm text-zinc-400 mt-1">
          Gratuity is always optional and never charged automatically without your approval. Driver gratuity is kept completely separate from company transportation revenue.
        </p>
      </div>

      {/* Transportation Fare Reference */}
      <div className="flex items-center justify-between bg-[#17171C] border border-[#24242C] rounded-xl p-4">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-zinc-400 block">
            Final Transportation Fare (Company)
          </span>
          <span className="text-xs text-zinc-300">Ref: {referenceCode}</span>
        </div>
        <span className="font-serif text-2xl font-bold text-white">
          ${fare.toFixed(2)}
        </span>
      </div>

      {/* Gratuity Options */}
      <div className="space-y-3">
        <label className="block text-xs uppercase tracking-wider font-semibold text-[#C5A46D]">
          Select Optional Driver Gratuity
        </label>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {PRESET_PERCENTAGES.map((pct) => {
            const amt = fare > 0 ? Math.round(fare * (pct / 100) * 100) / 100 : 0;
            const active = selectionMode === String(pct);
            return (
              <button
                key={pct}
                type="button"
                onClick={() => handleSelectPreset(pct)}
                className={`p-3.5 rounded-xl border text-center transition-all min-h-[60px] ${
                  active
                    ? 'bg-[#C5A46D] border-[#C5A46D] text-[#0B0B0C] shadow-lg'
                    : 'bg-[#17171C] border-[#2A2A32] text-white hover:border-[#C5A46D]/60'
                }`}
              >
                <span className="block text-sm font-bold">{pct}% Gratuity</span>
                {fare > 0 && (
                  <span className={`block text-xs mt-0.5 ${active ? 'text-[#0B0B0C]/80 font-semibold' : 'text-[#C5A46D]'}`}>
                    +${amt.toFixed(2)}
                  </span>
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={handleSelectCustom}
            className={`p-3.5 rounded-xl border text-center transition-all min-h-[60px] ${
              selectionMode === 'custom'
                ? 'bg-[#C5A46D] border-[#C5A46D] text-[#0B0B0C] shadow-lg'
                : 'bg-[#17171C] border-[#2A2A32] text-white hover:border-[#C5A46D]/60'
            }`}
          >
            <span className="block text-sm font-bold">Custom Amount</span>
            <span className={`block text-xs mt-0.5 ${selectionMode === 'custom' ? 'text-[#0B0B0C]/80' : 'text-zinc-400'}`}>
              Enter $ amount
            </span>
          </button>

          <button
            type="button"
            onClick={handleSelectNoGratuity}
            className={`p-3.5 rounded-xl border text-center transition-all min-h-[60px] ${
              selectionMode === 'none'
                ? 'bg-zinc-800 border-white text-white shadow-lg'
                : 'bg-[#17171C] border-[#2A2A32] text-zinc-300 hover:border-zinc-500'
            }`}
          >
            <span className="block text-sm font-bold">No Gratuity</span>
            <span className="block text-xs mt-0.5 text-zinc-400">$0.00</span>
          </button>
        </div>

        {selectionMode === 'custom' && (
          <div className="pt-2">
            <label className="block text-xs text-zinc-300 mb-1.5">Custom Gratuity Amount (USD)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              placeholder="e.g. 35.00"
              className="w-full sm:w-64 bg-[#17171C] border border-[#C5A46D]/60 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#C5A46D]"
            />
          </div>
        )}
      </div>

      {/* Payment Method for Fare & Gratuity */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#24242C]">
        <div>
          <label className="block text-xs uppercase tracking-wider font-semibold text-zinc-300 mb-2">
            Fare Payment Method
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setPaymentMethod('card')}
              className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl border text-xs font-semibold transition-all ${
                paymentMethod === 'card'
                  ? 'bg-[#C5A46D]/15 border-[#C5A46D] text-[#C5A46D]'
                  : 'bg-[#17171C] border-[#2A2A32] text-zinc-400 hover:text-white'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>Credit / Debit</span>
            </button>
            <button
              type="button"
              onClick={() => setPaymentMethod('cash')}
              className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl border text-xs font-semibold transition-all ${
                paymentMethod === 'cash'
                  ? 'bg-[#C5A46D]/15 border-[#C5A46D] text-[#C5A46D]'
                  : 'bg-[#17171C] border-[#2A2A32] text-zinc-400 hover:text-white'
              }`}
            >
              <Banknote className="w-4 h-4" />
              <span>Cash</span>
            </button>
          </div>
        </div>

        {selectionMode !== 'none' && computedGratuity > 0 && (
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-zinc-300 mb-2">
              How Would You Like to Give Gratuity?
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setGratuityMethod('card')}
                className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl border text-xs font-semibold transition-all ${
                  gratuityMethod === 'card'
                    ? 'bg-[#C5A46D]/15 border-[#C5A46D] text-[#C5A46D]'
                    : 'bg-[#17171C] border-[#2A2A32] text-zinc-400 hover:text-white'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>Credit / Debit Card</span>
              </button>
              <button
                type="button"
                onClick={() => setGratuityMethod('cash_to_driver')}
                className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl border text-xs font-semibold transition-all ${
                  gratuityMethod === 'cash_to_driver'
                    ? 'bg-[#C5A46D]/15 border-[#C5A46D] text-[#C5A46D]'
                    : 'bg-[#17171C] border-[#2A2A32] text-zinc-400 hover:text-white'
                }`}
              >
                <Banknote className="w-4 h-4" />
                <span>Cash to Driver</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Live Preview Summary */}
      <div className="bg-[#0B0B0C] border border-[#2A2A32] rounded-xl p-4 space-y-2 text-xs">
        <div className="flex justify-between text-zinc-300">
          <span>Transportation Fare (Company):</span>
          <span className="font-semibold text-white">${fare.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-zinc-300">
          <span>Driver Gratuity ({gratuityMethod === 'cash_to_driver' ? 'Cash to Driver' : gratuityMethod === 'card' && computedGratuity > 0 ? 'Card' : 'None'}):</span>
          <span className="font-semibold text-[#C5A46D]">${computedGratuity.toFixed(2)}</span>
        </div>
        <div className="flex justify-between pt-2 border-t border-[#24242C] text-sm font-bold text-white">
          <span>Total Card / Payment Receipt:</span>
          <span className="text-[#C5A46D]">
            ${(fare + (gratuityMethod === 'card' ? computedGratuity : 0)).toFixed(2)}
          </span>
        </div>
      </div>

      {error && (
        <p className="text-xs text-red-400">{error}</p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-4 rounded-xl bg-[#C5A46D] hover:bg-[#D5B982] text-[#0B0B0C] font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg disabled:opacity-60 min-h-[52px]"
      >
        <Heart className="w-4 h-4" />
        <span>{submitting ? (gratuityMethod === 'card' && computedGratuity > 0 ? 'Opening secure payment...' : 'Generating Receipt...') : (gratuityMethod === 'card' && computedGratuity > 0 && selectionMode !== 'none' ? 'Continue to Secure Card Payment' : 'Confirm & View Payment Receipt')}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
};

export default PostTripGratuityPanel;
