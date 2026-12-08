import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, CalendarCheck, CalendarDays, Users, CreditCard, BarChart3,
  MessageSquare, Car, DollarSign, FileText, Briefcase, Plane, MapPin,
  Image as ImageIcon, ShieldCheck, Activity, Settings, LogOut, Menu, X,
  ExternalLink, Bell, Check,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { AdminScopeContext } from './AdminScope';
import useNotifications from './useNotifications';
import { cx } from './ui';

// Access levels mirror the backend: staff = superadmin/manager/dispatcher,
// admin = superadmin/manager, owner = superadmin only.
const ROLE_LEVEL = { superadmin: 3, manager: 2, dispatcher: 1, chauffeur: 0 };
const NEED = { staff: 1, admin: 2, owner: 3 };
const ROLE_LABEL = { superadmin: 'Owner', manager: 'Admin', dispatcher: 'Dispatcher', chauffeur: 'Chauffeur' };

const NAV = [
  {
    items: [
      { name: 'Overview', path: '/admin', icon: LayoutDashboard, need: 'staff', end: true },
      { name: 'Bookings', path: '/admin/bookings', icon: CalendarCheck, need: 'staff', badge: 'new_booking' },
      { name: 'Calendar', path: '/admin/calendar', icon: CalendarDays, need: 'staff' },
      { name: 'Customers', path: '/admin/customers', icon: Users, need: 'staff' },
      { name: 'Payments', path: '/admin/payments', icon: CreditCard, need: 'admin' },
      { name: 'Reports', path: '/admin/reports', icon: BarChart3, need: 'admin' },
      { name: 'Messages', path: '/admin/messages', icon: MessageSquare, need: 'staff', badge: 'contact_message' },
    ],
  },
  {
    label: 'Business',
    items: [
      { name: 'Fleet', path: '/admin/fleet', icon: Car, need: 'admin' },
      { name: 'Pricing', path: '/admin/pricing', icon: DollarSign, need: 'admin' },
    ],
  },
  {
    label: 'Website',
    items: [
      { name: 'Pages', path: '/admin/pages', icon: FileText, need: 'admin' },
      { name: 'Services', path: '/admin/services', icon: Briefcase, need: 'admin' },
      { name: 'Airports', path: '/admin/airports', icon: Plane, need: 'admin' },
      { name: 'Service areas', path: '/admin/service-areas', icon: MapPin, need: 'admin' },
      { name: 'Media', path: '/admin/media', icon: ImageIcon, need: 'admin' },
    ],
  },
  {
    label: 'Admin',
    items: [
      { name: 'Team & permissions', path: '/admin/team', icon: ShieldCheck, need: 'owner' },
      { name: 'Activity log', path: '/admin/activity', icon: Activity, need: 'staff' },
      { name: 'Settings', path: '/admin/settings', icon: Settings, need: 'admin' },
    ],
  },
];

const timeAgo = (iso) => {
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return '';
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const NavList = ({ groups, counts, onNavigate }) => (
  <nav className="flex flex-col gap-5">
    {groups.map((g, gi) => (
      <div key={g.label || gi}>
        {g.label && <div className="mb-1.5 px-3 text-xs text-luxury-textMuted">{g.label}</div>}
        <div className="flex flex-col gap-0.5">
          {g.items.map((item) => {
            const Icon = item.icon;
            const count = item.badge ? counts[item.badge] || 0 : 0;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  cx(
                    'flex h-8 items-center gap-2.5 rounded-lg px-3 text-sm transition-colors',
                    isActive
                      ? 'bg-luxury-card text-luxury-textPrimary font-medium shadow-[inset_0_0_0_1px_rgb(var(--lx-border))]'
                      : 'text-luxury-textSecondary hover:bg-luxury-elevated hover:text-luxury-textPrimary'
                  )
                }
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span className="flex-1 truncate">{item.name}</span>
                {count > 0 && (
                  <span className="min-w-[20px] rounded-full bg-luxury-gold px-1.5 text-center text-[11px] font-medium leading-5 text-white tabular-nums">
                    {count > 99 ? '99+' : count}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>
      </div>
    ))}
  </nav>
);

const NotificationBell = ({ n }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  if (!n.available) return null;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="relative flex h-9 w-9 items-center justify-center rounded-lg text-luxury-textSecondary hover:bg-luxury-elevated hover:text-luxury-textPrimary"
        aria-label={`Notifications${n.unread_total ? `, ${n.unread_total} unread` : ''}`}
      >
        <Bell className="h-4 w-4" strokeWidth={1.5} />
        {n.unread_total > 0 && <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-luxury-gold" />}
      </button>
      {open && (
        <div className="absolute right-0 top-11 z-40 w-80 overflow-hidden rounded-xl border border-luxury-border bg-luxury-card shadow-luxury">
          <div className="flex items-center justify-between border-b border-luxury-border px-4 py-3">
            <span className="text-sm font-medium">Notifications</span>
            {n.unread_total > 0 && (
              <button type="button" onClick={() => n.markRead({ all: true })} className="inline-flex items-center gap-1 text-xs text-luxury-gold hover:text-luxury-goldHover">
                <Check className="h-3.5 w-3.5" strokeWidth={1.5} /> Mark all read
              </button>
            )}
          </div>
          <div className="max-h-96 overflow-y-auto">
            {n.items.length === 0 && <div className="px-4 py-8 text-center text-sm text-luxury-textSecondary">You're all caught up</div>}
            {n.items.map((it) => (
              <button
                key={it.id}
                type="button"
                onClick={() => {
                  if (!it.read) n.markRead({ ids: [it.id] });
                  setOpen(false);
                  if (it.link) navigate(it.link);
                }}
                className="flex w-full gap-3 border-b border-luxury-border px-4 py-3 text-left last:border-0 hover:bg-luxury-elevated/60"
              >
                <span className={cx('mt-1.5 h-2 w-2 shrink-0 rounded-full', it.read ? 'bg-transparent' : 'bg-luxury-gold')} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-luxury-textPrimary">{it.title}</span>
                  {it.body && <span className="block truncate text-xs text-luxury-textSecondary">{it.body}</span>}
                  <span className="mt-0.5 block text-xs text-luxury-textMuted">{timeAgo(it.created_at)}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const AdminLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const notifications = useNotifications();

  const level = ROLE_LEVEL[user?.role] ?? 0;
  const groups = useMemo(
    () =>
      NAV.map((g) => ({ ...g, items: g.items.filter((i) => level >= NEED[i.need]) })).filter((g) => g.items.length),
    [level]
  );

  // Opening a list counts as having seen its new items.
  const { unread_by_type: byType, markRead } = notifications;
  useEffect(() => {
    if (location.pathname.startsWith('/admin/bookings') && byType.new_booking) markRead({ type: 'new_booking' });
    if (location.pathname.startsWith('/admin/messages') && byType.contact_message) markRead({ type: 'contact_message' });
  }, [location.pathname, byType.new_booking, byType.contact_message, markRead]);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const brand = (
    <Link to="/admin" className="flex h-8 items-center px-3 text-sm font-semibold text-luxury-textPrimary">
      Everest Executive
    </Link>
  );

  const account = (
    <div className="flex flex-col gap-1 border-t border-luxury-border pt-4">
      <div className="px-3 pb-2">
        <div className="truncate text-sm text-luxury-textPrimary" title={user?.email}>{user?.full_name || user?.email}</div>
        <div className="text-xs text-luxury-textMuted">{ROLE_LABEL[user?.role] || 'Staff'}</div>
      </div>
      <a href="/" target="_blank" rel="noopener noreferrer" className="flex h-8 items-center gap-2.5 rounded-lg px-3 text-sm text-luxury-textSecondary hover:bg-luxury-elevated hover:text-luxury-textPrimary">
        <ExternalLink className="h-4 w-4" strokeWidth={1.5} /> Live website
      </a>
      <button type="button" onClick={handleLogout} className="flex h-8 items-center gap-2.5 rounded-lg px-3 text-sm text-luxury-textSecondary hover:bg-luxury-elevated hover:text-luxury-textPrimary">
        <LogOut className="h-4 w-4" strokeWidth={1.5} /> Sign out
      </button>
    </div>
  );

  return (
    <AdminScopeContext.Provider value>
      <div className="admin-theme min-h-screen md:flex">
        <aside className="admin-no-print sticky top-0 hidden h-screen w-60 shrink-0 flex-col justify-between overflow-y-auto border-r border-luxury-border bg-luxury-surface px-3 py-5 md:flex">
          <div className="flex flex-col gap-6">
            {brand}
            <NavList groups={groups} counts={byType} />
          </div>
          {account}
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="admin-no-print sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-luxury-border bg-luxury-bg/90 px-4 backdrop-blur md:px-8">
            <div className="flex items-center gap-2 md:hidden">
              <button type="button" onClick={() => setMobileOpen(true)} className="flex h-9 w-9 items-center justify-center rounded-lg text-luxury-textSecondary hover:bg-luxury-elevated" aria-label="Open menu">
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <span className="text-sm font-medium">Everest Executive</span>
            </div>
            <div className="hidden md:block" />
            <NotificationBell n={notifications} />
          </header>

          <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 md:px-8 md:py-8">
            <Outlet context={{ notifications, role: user?.role, level }} />
          </main>
        </div>

        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true">
            <div className="absolute inset-0 bg-black/30" onClick={() => setMobileOpen(false)} />
            <div className="absolute inset-y-0 left-0 flex w-72 flex-col justify-between overflow-y-auto bg-luxury-surface px-3 py-5">
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  {brand}
                  <button type="button" onClick={() => setMobileOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-lg text-luxury-textSecondary hover:bg-luxury-elevated" aria-label="Close menu">
                    <X className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                </div>
                <NavList groups={groups} counts={byType} onNavigate={() => setMobileOpen(false)} />
              </div>
              {account}
            </div>
          </div>
        )}
      </div>
    </AdminScopeContext.Provider>
  );
};

export default AdminLayout;
