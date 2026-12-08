import React from 'react';
import { useInAdmin } from '../admin/AdminScope';

const Badge = ({ children, variant = 'default', size = 'sm', className = '' }) => {
  const inAdmin = useInAdmin();
  const variants = {
    default: "bg-luxury-elevated text-luxury-textSecondary border-luxury-border",
    gold: "bg-luxury-gold/15 text-luxury-gold border-luxury-gold/30",
    
    // 7 Standard Booking & Quote Request Statuses
    new_request: "bg-blue-950/50 text-blue-300 border-blue-700/50",
    under_review: "bg-amber-950/50 text-amber-300 border-amber-700/50",
    quote_sent: "bg-purple-950/50 text-purple-300 border-purple-700/50",
    awaiting_customer_response: "bg-sky-950/50 text-sky-300 border-sky-700/50",
    confirmed: "bg-emerald-950/50 text-emerald-300 border-emerald-700/50",
    completed: "bg-teal-950/50 text-teal-300 border-teal-700/50",
    cancelled: "bg-zinc-800/60 text-zinc-400 border-zinc-700/50",

    // Aliases & fallback matches
    new: "bg-blue-950/50 text-blue-300 border-blue-700/50",
    reviewing: "bg-amber-950/50 text-amber-300 border-amber-700/50",
    pending: "bg-amber-950/50 text-amber-300 border-amber-700/50",
    rejected: "bg-red-950/50 text-red-300 border-red-800/50",
  };

  // Light palette used inside the admin panel (toned-down semantic colors)
  const adminVariants = {
    default: "bg-stone-100 text-stone-700 border-stone-200",
    gold: "bg-luxury-gold/10 text-luxury-gold border-luxury-gold/25",
    new_request: "bg-sky-50 text-sky-800 border-sky-200",
    under_review: "bg-amber-50 text-amber-800 border-amber-200",
    quote_sent: "bg-violet-50 text-violet-800 border-violet-200",
    awaiting_customer_response: "bg-orange-50 text-orange-800 border-orange-200",
    confirmed: "bg-emerald-50 text-emerald-800 border-emerald-200",
    chauffeur_dispatched: "bg-indigo-50 text-indigo-800 border-indigo-200",
    completed: "bg-teal-50 text-teal-800 border-teal-200",
    cancelled: "bg-stone-100 text-stone-500 border-stone-200",
    new: "bg-sky-50 text-sky-800 border-sky-200",
    reviewing: "bg-amber-50 text-amber-800 border-amber-200",
    pending: "bg-amber-50 text-amber-800 border-amber-200",
    paid: "bg-emerald-50 text-emerald-800 border-emerald-200",
    refunded: "bg-stone-100 text-stone-600 border-stone-200",
    failed: "bg-red-50 text-red-800 border-red-200",
    rejected: "bg-red-50 text-red-800 border-red-200",
  };

  const sizes = {
    xs: "text-[10px] px-2 py-0.5 rounded",
    sm: "text-xs px-2.5 py-1 rounded-md",
    md: "text-sm px-3 py-1.5 rounded-md",
  };

  // Map backend status strings cleanly
  // In the admin, a default badge takes its colour from its status text
  const key = inAdmin && variant === 'default' && typeof children === 'string' ? children : variant;
  const rawKey = String(key || children || '').toLowerCase().trim();
  const normalizedKey = rawKey.replace(/[^a-z0-9]/g, '_');
  const palette = inAdmin ? adminVariants : variants;
  const selectedVariant = palette[normalizedKey] || palette.default;

  return (
    <span className={`inline-flex items-center font-medium border ${selectedVariant} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
