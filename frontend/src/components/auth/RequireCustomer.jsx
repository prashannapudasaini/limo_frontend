import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useCustomerAuth } from '../../context/CustomerAuthContext';

// Only allows internal paths, so a crafted ?next= cannot send people to another site.
export const safeNext = (value, fallback = '/account') =>
  typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') && !value.startsWith('/\\') ? value : fallback;

const RequireCustomer = ({ children }) => {
  const { customer, loading } = useCustomerAuth();
  const location = useLocation();
  const next = location.pathname + location.search;

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#0B0B0C]">
        <div className="w-10 h-10 border-2 border-[#C5A46D]/30 border-t-[#C5A46D] rounded-full animate-spin" aria-label="Loading" />
      </div>
    );
  }
  if (!customer) return <Navigate to={`/login?next=${encodeURIComponent(next)}`} replace />;
  if (!customer.email_verified) {
    return <Navigate to={`/verify-email?email=${encodeURIComponent(customer.email)}&next=${encodeURIComponent(next)}`} replace />;
  }
  return children || <Outlet />;
};

export default RequireCustomer;
