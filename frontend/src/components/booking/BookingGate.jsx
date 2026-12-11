import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useCustomerAuth } from '../../context/CustomerAuthContext';

// Booking and paying need a signed-in, verified account. The page itself stays public for search engines.
const BookingGate = ({ children }) => {
  const { customer, loading } = useCustomerAuth();
  const location = useLocation();
  const next = encodeURIComponent(location.pathname + location.search);
  if (loading) return <div className="bg-white rounded-3xl p-8 min-h-[320px] animate-pulse" aria-label="Loading" />;
  if (customer?.email_verified) return children;
  const unverified = customer && !customer.email_verified;
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-4">
      <div className="mx-auto w-12 h-12 rounded-full bg-[#C5A46D]/15 flex items-center justify-center"><Lock className="w-5 h-5 text-[#9A7B48]" /></div>
      <h2 className="font-serif text-2xl text-zinc-900">{unverified ? 'Verify your email to book' : 'Sign in to book your ride'}</h2>
      <p className="text-sm text-zinc-600 leading-relaxed">
        {unverified
          ? 'Enter the 6-digit code we emailed you, then come back to finish your booking.'
          : 'A free account keeps your bookings, payments and receipts in one secure place. It takes a minute to set up.'}
      </p>
      {unverified ? (
        <Link to={`/verify-email?email=${encodeURIComponent(customer.email)}&next=${next}`} className="inline-flex w-full justify-center rounded-xl bg-[#C5A46D] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#0B0B0C]">Verify email</Link>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link to={`/login?next=${next}`} className="inline-flex justify-center rounded-xl bg-[#C5A46D] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#0B0B0C]">Sign in</Link>
          <Link to={`/register?next=${next}`} className="inline-flex justify-center rounded-xl border border-zinc-300 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-zinc-900 hover:border-zinc-500">Create account</Link>
        </div>
      )}
    </div>
  );
};

export default BookingGate;
