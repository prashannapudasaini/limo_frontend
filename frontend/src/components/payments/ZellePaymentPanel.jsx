import React, { useEffect, useState } from 'react';
import { AlertTriangle, Check, Copy, Clock } from 'lucide-react';
import { apiErrorMessage, getZelleInstructions, reportZelleSent } from '../../services/api';

const CopyRow = ({ label, value }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(String(value));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked: the value is still visible to copy by hand */
    }
  };
  return (
    <div className="flex items-center justify-between gap-3 py-3 border-b border-zinc-200 last:border-0">
      <div className="min-w-0">
        <span className="block text-[11px] uppercase tracking-wider text-zinc-500">{label}</span>
        <span className="block text-sm sm:text-base font-semibold text-zinc-900 break-all">{value}</span>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${label}`}
        className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-zinc-300 px-3 py-2 text-xs text-zinc-700 hover:border-zinc-500"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
};

// Zelle has no merchant API: the customer pays from their own bank app, then tells us.
// Staff confirm the money arrived before the booking is marked paid.
const ZellePaymentPanel = ({ referenceCode, onReported }) => {
  const [info, setInfo] = useState(null);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [busy, setBusy] = useState(false);
  const [reported, setReported] = useState(false);

  useEffect(() => {
    let alive = true;
    getZelleInstructions(referenceCode)
      .then((d) => {
        if (!alive) return;
        setInfo(d);
        setReported(d.payment_status === 'zelle_pending_verification');
      })
      .catch((err) => alive && setError(apiErrorMessage(err, 'Zelle details are not available right now.')));
    return () => {
      alive = false;
    };
  }, [referenceCode]);

  const markSent = async () => {
    setBusy(true);
    setError('');
    try {
      await reportZelleSent(referenceCode, confirmation.trim());
      setReported(true);
      onReported?.();
    } catch (err) {
      setError(apiErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  if (error && !info) return <div role="alert" className="rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm p-4">{error}</div>;
  if (!info) return <div className="text-sm text-zinc-500 p-4">Loading Zelle details…</div>;

  return (
    <div className="space-y-4">
      {info.demo_mode && (
        <div className="flex gap-2 rounded-xl bg-amber-50 border border-amber-300 p-3 text-sm text-amber-900">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span><strong>Demo mode.</strong> Zelle payments are being tested. Please do not send real money yet.</span>
        </div>
      )}

      <div className="rounded-xl bg-white border border-zinc-200 px-4">
        <CopyRow label="Amount" value={`$${Number(info.amount).toFixed(2)}`} />
        <CopyRow label={`Send to (${info.recipient_name})`} value={info.recipient} />
        <CopyRow label="Memo / note" value={info.memo} />
      </div>

      <ol className="space-y-2 text-sm text-zinc-700 list-decimal list-inside">
        {info.steps.map((s) => <li key={s}>{s}</li>)}
      </ol>

      {reported ? (
        <div role="status" className="flex gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-900">
          <Clock className="w-4 h-4 shrink-0 mt-0.5" />
          <span>Thank you. We are checking for your Zelle payment and will mark your booking as paid once it arrives.</span>
        </div>
      ) : (
        <div className="space-y-3">
          <label htmlFor="zelle-confirmation" className="block text-xs font-semibold text-zinc-700">
            Zelle confirmation number (optional)
          </label>
          <input
            id="zelle-confirmation"
            value={confirmation}
            onChange={(e) => setConfirmation(e.target.value.replace(/[^A-Za-z0-9-]/g, '').slice(0, 40))}
            placeholder="From your bank app"
            className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm"
          />
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button
            type="button"
            onClick={markSent}
            disabled={busy}
            className="w-full rounded-xl bg-[#C5A46D] hover:bg-[#D5B982] disabled:opacity-60 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#0B0B0C]"
          >
            {busy ? 'Saving…' : "I've sent the payment"}
          </button>
          <p className="text-[11px] text-zinc-500">Never share your bank login, card number or one-time bank codes with anyone, including us.</p>
        </div>
      )}
    </div>
  );
};

export default ZellePaymentPanel;
