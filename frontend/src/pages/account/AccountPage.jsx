import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, CreditCard, LogOut, MapPin, Plus, Receipt } from 'lucide-react';
import { useCustomerAuth } from '../../context/CustomerAuthContext';
import ZellePaymentPanel from '../../components/payments/ZellePaymentPanel';
import { PasswordInput, passwordProblem } from './AuthPages';
import {
  apiErrorMessage,
  createCardCheckout,
  customerBookings,
  customerChangePassword,
  customerUpdateProfile,
  getBookingReceipt,
} from '../../services/api';

const money = (v) => (v === null || v === undefined || Number(v) <= 0 ? null : `$${Number(v).toFixed(2)}`);

export const paymentLabel = (status) =>
  ({
    paid: 'Paid',
    zelle_pending_verification: 'Zelle sent, being checked',
    zelle_not_received: 'Zelle not received yet',
    refunded: 'Refunded',
  }[status] || 'Not paid');

const canPay = (b) =>
  !['paid', 'zelle_pending_verification', 'refunded'].includes(b.payment_status) &&
  !['Cancelled', 'Canceled'].includes(b.status);

const Card = ({ title, children }) => (
  <section className="bg-[#141418] border border-[#26262E] rounded-2xl p-5 sm:p-6">
    {title && <h2 className="font-serif text-xl text-white mb-4">{title}</h2>}
    {children}
  </section>
);

const ProfileForm = () => {
  const { customer, setCustomer } = useCustomerAuth();
  const [form, setForm] = useState({ full_name: customer.full_name || '', phone: customer.phone || '' });
  const [msg, setMsg] = useState('');
  const save = async (e) => {
    e.preventDefault();
    try {
      setCustomer(await customerUpdateProfile(form));
      setMsg('Saved.');
    } catch (err) {
      setMsg(apiErrorMessage(err));
    }
  };
  const cls = 'w-full rounded-xl border border-[#2A2A2E] bg-[#0B0B0C] px-4 py-3 text-sm text-white';
  return (
    <form onSubmit={save} className="space-y-3">
      <label className="block text-xs text-zinc-400">Full name<input className={`${cls} mt-1`} value={form.full_name} maxLength={150} onChange={(e) => setForm({ ...form, full_name: e.target.value })} /></label>
      <label className="block text-xs text-zinc-400">Phone<input className={`${cls} mt-1`} type="tel" value={form.phone} maxLength={40} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
      <p className="text-xs text-zinc-500">Email: {customer.email}</p>
      <button className="rounded-xl border border-[#C5A46D] text-[#C5A46D] px-5 py-2.5 text-xs uppercase tracking-wider hover:bg-[#C5A46D]/10">Save profile</button>
      {msg && <p role="status" className="text-xs text-zinc-300">{msg}</p>}
    </form>
  );
};

const PasswordForm = () => {
  const [cur, setCur] = useState('');
  const [pw, setPw] = useState('');
  const [msg, setMsg] = useState('');
  const save = async (e) => {
    e.preventDefault();
    const problem = passwordProblem(pw);
    if (problem) return setMsg(problem);
    try {
      await customerChangePassword(cur, pw);
      setMsg('Password changed. Other devices have been signed out.');
      setCur('');
      setPw('');
    } catch (err) {
      setMsg(apiErrorMessage(err));
    }
  };
  return (
    <form onSubmit={save} className="space-y-3">
      <PasswordInput id="cp-current" value={cur} onChange={setCur} autoComplete="current-password" placeholder="Current password" />
      <PasswordInput id="cp-new" value={pw} onChange={setPw} autoComplete="new-password" placeholder="New password (12+ characters)" />
      <button className="rounded-xl border border-[#C5A46D] text-[#C5A46D] px-5 py-2.5 text-xs uppercase tracking-wider hover:bg-[#C5A46D]/10">Change password</button>
      {msg && <p role="status" className="text-xs text-zinc-300">{msg}</p>}
    </form>
  );
};

const AccountPage = () => {
  const { customer, logout } = useCustomerAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    customerBookings().then(setBookings).catch((err) => setError(apiErrorMessage(err)));
  }, []);

  const signOut = async () => {
    await logout();
    navigate('/', { replace: true });
  };

  return (
    <div className="bg-[#0B0B0C] min-h-screen pt-28 pb-16 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#C5A46D]">My account</span>
            <h1 className="font-serif text-3xl sm:text-4xl text-white mt-1">Hello, {customer.full_name.split(' ')[0]}</h1>
          </div>
          <div className="flex gap-2">
            <Link to="/booking" className="inline-flex items-center gap-2 rounded-xl bg-[#C5A46D] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0B0B0C]"><Plus className="w-4 h-4" />Book My Ride</Link>
            <button onClick={signOut} className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-3 text-xs uppercase tracking-wider text-white hover:border-[#C5A46D]"><LogOut className="w-4 h-4" />Sign out</button>
          </div>
        </div>

        <Card title="My bookings">
          {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
          {!bookings && !error && <p className="text-sm text-zinc-400">Loading…</p>}
          {bookings && bookings.length === 0 && (
            <p className="text-sm text-zinc-400">No bookings yet. <Link to="/booking" className="text-[#C5A46D] hover:underline">Book your first ride</Link>.</p>
          )}
          <ul className="space-y-3">
            {(bookings || []).map((b) => {
              const fare = money(b.transportation_fare) || money(b.final_price) || money(b.estimated_quote);
              return (
                <li key={b.reference_code} className="rounded-xl border border-[#2A2A2E] bg-[#0E0E12] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-sm text-[#C5A46D]">{b.reference_code}</span>
                    <span className="text-[11px] uppercase tracking-wider text-zinc-400">{b.status} · {paymentLabel(b.payment_status)}</span>
                  </div>
                  <p className="mt-2 text-sm text-white flex items-start gap-1.5"><MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />{b.pickup_location} → {b.dropoff_location}</p>
                  <p className="mt-1 text-xs text-zinc-400 flex items-center gap-1.5"><CalendarDays className="w-3.5 h-3.5" />{b.pickup_date} at {String(b.pickup_time || '').slice(0, 5)} · {b.vehicle_preference}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-sm text-white font-semibold mr-auto">{fare || 'Price to be confirmed'}</span>
                    <Link to={`/receipt/${b.reference_code}`} className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs text-white hover:border-[#C5A46D]"><Receipt className="w-3.5 h-3.5" />Receipt</Link>
                    {canPay(b) && fare && (
                      <Link to={`/pay/${b.reference_code}`} className="inline-flex items-center gap-1.5 rounded-lg bg-[#C5A46D] px-3 py-2 text-xs font-bold text-[#0B0B0C]"><CreditCard className="w-3.5 h-3.5" />Pay now</Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="Profile"><ProfileForm /></Card>
          <Card title="Password"><PasswordForm /></Card>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;

// ------------------------------------------------------------------ Pay a booking
export const PayPage = () => {
  const { referenceCode } = useParams();
  const [booking, setBooking] = useState(null);
  const [method, setMethod] = useState('zelle');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    getBookingReceipt(referenceCode).then(setBooking).catch((err) => setError(apiErrorMessage(err, 'Booking not found.')));
  }, [referenceCode]);
  useEffect(load, [load]);

  const payByCard = async () => {
    setBusy(true);
    setError('');
    try {
      const res = await createCardCheckout(referenceCode);
      const url = res.checkout_url || res.url;
      if (url) window.location.assign(url);
      else setError('Card payment is not available right now. Please use Zelle.');
    } catch (err) {
      setError(apiErrorMessage(err, 'Card payment is not available right now. Please use Zelle.'));
    } finally {
      setBusy(false);
    }
  };

  const tab = (id, label) => (
    <button
      type="button"
      role="tab"
      aria-selected={method === id}
      onClick={() => setMethod(id)}
      className={`flex-1 rounded-lg py-2.5 text-xs font-bold uppercase tracking-wider ${method === id ? 'bg-[#121214] text-white' : 'text-zinc-600'}`}
    >
      {label}
    </button>
  );

  return (
    <div className="bg-[#0B0B0C] min-h-screen pt-28 pb-16 px-4">
      <div className="max-w-lg mx-auto space-y-4">
        <Link to="/account" className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white"><ArrowLeft className="w-4 h-4" />My bookings</Link>
        <h1 className="font-serif text-3xl text-white">Pay for your ride</h1>
        {booking && <p className="text-sm text-zinc-400">Booking <span className="font-mono text-[#C5A46D]">{referenceCode}</span> · {booking.pickup_location} → {booking.dropoff_location}</p>}
        {error && <div role="alert" className="rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm p-4">{error}</div>}
        <div className="bg-[#F7F4EE] rounded-2xl p-5 sm:p-6 space-y-4">
          <div role="tablist" aria-label="Payment method" className="flex gap-1 rounded-xl bg-zinc-200 p-1">
            {tab('zelle', 'Zelle')}
            {tab('card', 'Credit / debit card')}
          </div>
          {method === 'zelle' ? (
            <ZellePaymentPanel referenceCode={referenceCode} onReported={load} />
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-zinc-700">You will pay on Stripe's secure checkout page. We never see or store your card number.</p>
              <button onClick={payByCard} disabled={busy} className="w-full rounded-xl bg-[#C5A46D] hover:bg-[#D5B982] disabled:opacity-60 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#0B0B0C]">
                {busy ? 'Opening secure checkout…' : 'Pay by card'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
