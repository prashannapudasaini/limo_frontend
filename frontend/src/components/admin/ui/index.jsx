// Shared admin UI kit. Light ledger theme: neutral ramp, one brass accent,
// 4px spacing grid, controls r-8, cards r-12, weights 400–600, sentence case.
import React, { useEffect } from 'react';
import { X, Inbox } from 'lucide-react';

export const cx = (...c) => c.filter(Boolean).join(' ');

export const PageHeader = ({ title, description, actions, children }) => (
  <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-6">
    <div className="min-w-0">
      <h1 className="text-xl font-semibold text-luxury-textPrimary">{title}</h1>
      {description && <p className="mt-1 text-sm text-luxury-textSecondary">{description}</p>}
      {children}
    </div>
    {actions && <div className="flex flex-wrap items-center gap-2 admin-no-print">{actions}</div>}
  </div>
);

export const Card = ({ title, action, className, bodyClassName, children }) => (
  <section className={cx('rounded-xl border border-luxury-border bg-luxury-card', className)}>
    {(title || action) && (
      <header className="flex items-center justify-between gap-3 px-5 pt-4 pb-3">
        {title && <h2 className="text-sm font-medium text-luxury-textPrimary">{title}</h2>}
        {action}
      </header>
    )}
    <div className={cx(title || action ? 'px-5 pb-5' : 'p-5', bodyClassName)}>{children}</div>
  </section>
);

// A stat is a label, a figure, and a change that says what it compares to.
export const Stat = ({ label, value, hint, tone }) => (
  <div className="rounded-xl border border-luxury-border bg-luxury-card px-5 py-4">
    <div className="text-xs text-luxury-textSecondary">{label}</div>
    <div className={cx('mt-1 text-2xl font-semibold tabular-nums', tone === 'accent' ? 'text-luxury-gold' : 'text-luxury-textPrimary')}>
      {value}
    </div>
    {hint && <div className="mt-1 text-xs text-luxury-textMuted tabular-nums">{hint}</div>}
  </div>
);

export const Btn = ({ variant = 'secondary', size = 'md', className, children, ...props }) => {
  const v = {
    primary: 'bg-luxury-gold text-white border-luxury-gold hover:bg-luxury-goldHover',
    secondary: 'bg-luxury-card text-luxury-textPrimary border-luxury-border hover:bg-luxury-elevated',
    ghost: 'bg-transparent text-luxury-textSecondary border-transparent hover:bg-luxury-elevated hover:text-luxury-textPrimary',
    danger: 'bg-luxury-card text-red-700 border-red-200 hover:bg-red-50',
  }[variant];
  const s = { sm: 'h-8 px-3 text-xs', md: 'h-9 px-4 text-sm' }[size];
  return (
    <button
      type="button"
      className={cx('inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed', v, s, className)}
      {...props}
    >
      {children}
    </button>
  );
};

export const inputCls =
  'h-9 w-full rounded-lg border border-luxury-border bg-luxury-card px-3 text-sm text-luxury-textPrimary placeholder:text-luxury-textMuted focus:border-luxury-gold focus:outline-none';

export const Field = ({ label, hint, children }) => (
  <label className="block">
    <span className="mb-1 block text-xs font-medium text-luxury-textSecondary">{label}</span>
    {children}
    {hint && <span className="mt-1 block text-xs text-luxury-textMuted">{hint}</span>}
  </label>
);

export const FilterBar = ({ children }) => (
  <div className="mb-4 flex flex-wrap items-center gap-2 admin-no-print">{children}</div>
);

export const Segmented = ({ options, value, onChange }) => (
  <div className="inline-flex rounded-lg border border-luxury-border bg-luxury-card p-0.5">
    {options.map((o) => (
      <button
        key={o.value}
        type="button"
        onClick={() => onChange(o.value)}
        className={cx(
          'h-8 rounded-md px-3 text-xs font-medium transition-colors',
          value === o.value ? 'bg-luxury-elevated text-luxury-textPrimary' : 'text-luxury-textSecondary hover:text-luxury-textPrimary'
        )}
      >
        {o.label}
      </button>
    ))}
  </div>
);

export const EmptyState = ({ title = 'Nothing here yet', body, icon: Icon = Inbox, action }) => (
  <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
    <Icon className="h-5 w-5 text-luxury-textMuted" strokeWidth={1.5} />
    <div className="mt-3 text-sm font-medium text-luxury-textPrimary">{title}</div>
    {body && <p className="mt-1 max-w-sm text-sm text-luxury-textSecondary">{body}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>
);

export const ErrorNote = ({ children, onRetry }) => (
  <div className="flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
    <span>{children}</span>
    {onRetry && <Btn size="sm" variant="secondary" onClick={onRetry}>Retry</Btn>}
  </div>
);

export const Skeleton = ({ className }) => <div className={cx('rounded-md bg-luxury-elevated', className)} />;

// Data table: header, rows of one height, numbers right-aligned in their column.
export const DataTable = ({ columns, rows, rowKey = 'id', onRowClick, empty, loading }) => (
  <div className="overflow-x-auto rounded-xl border border-luxury-border bg-luxury-card">
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-luxury-border text-left">
          {columns.map((c) => (
            <th key={c.key} className={cx('h-10 px-4 text-xs font-medium text-luxury-textSecondary whitespace-nowrap', c.align === 'right' && 'text-right')}>
              {c.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {loading &&
          [0, 1, 2, 3].map((i) => (
            <tr key={i} className="border-b border-luxury-border last:border-0">
              {columns.map((c) => (
                <td key={c.key} className="h-12 px-4"><Skeleton className="h-3 w-24" /></td>
              ))}
            </tr>
          ))}
        {!loading &&
          rows.map((r, i) => (
            <tr
              key={r[rowKey] ?? i}
              onClick={onRowClick ? () => onRowClick(r) : undefined}
              className={cx('border-b border-luxury-border last:border-0', onRowClick && 'cursor-pointer hover:bg-luxury-elevated/60')}
            >
              {columns.map((c) => (
                <td key={c.key} className={cx('h-12 px-4 text-luxury-textPrimary whitespace-nowrap', c.align === 'right' && 'text-right tabular-nums', c.className)}>
                  {c.render ? c.render(r) : r[c.key] ?? '—'}
                </td>
              ))}
            </tr>
          ))}
      </tbody>
    </table>
    {!loading && rows.length === 0 && (empty || <EmptyState />)}
  </div>
);

const useEscape = (open, onClose) => {
  useEffect(() => {
    if (!open) return undefined;
    const h = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);
};

export const Drawer = ({ open, onClose, title, children, footer, width = 'max-w-lg' }) => {
  useEscape(open, onClose);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 admin-no-print" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className={cx('absolute inset-y-0 right-0 flex w-full flex-col bg-luxury-card shadow-luxury', width)}>
        <div className="flex h-14 items-center justify-between border-b border-luxury-border px-5">
          <h2 className="text-sm font-medium text-luxury-textPrimary">{title}</h2>
          <button type="button" onClick={onClose} className="rounded-md p-1.5 text-luxury-textSecondary hover:bg-luxury-elevated" aria-label="Close">
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-luxury-border px-5 py-3">{footer}</div>}
      </div>
    </div>
  );
};

export const Dialog = ({ open, onClose, title, children, footer }) => {
  useEscape(open, onClose);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 admin-no-print" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-xl border border-luxury-border bg-luxury-card shadow-luxury">
        <div className="px-5 pt-5">
          <h2 className="text-base font-medium text-luxury-textPrimary">{title}</h2>
        </div>
        <div className="px-5 py-4 text-sm text-luxury-textSecondary">{children}</div>
        {footer && <div className="flex justify-end gap-2 px-5 pb-5">{footer}</div>}
      </div>
    </div>
  );
};

// Signature: booking references set like a ticket stub.
export const RefCode = ({ children }) => (
  <span className="font-mono text-xs tracking-normal text-luxury-textSecondary">{children}</span>
);

export const money = (v, currency = 'USD') => {
  const n = Number(v);
  if (v === null || v === undefined || Number.isNaN(n)) return '—';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(n);
};

export const shortDate = (d) => {
  if (!d) return '—';
  const dt = new Date(String(d).length === 10 ? `${d}T00:00:00` : d);
  if (Number.isNaN(dt.getTime())) return String(d);
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};
