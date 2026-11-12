import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, CalendarCheck, FileText, Briefcase, Car,
  Image as ImageIcon, DollarSign, Plane, MapPin, MessageSquare,
  Activity, Settings, LogOut, Menu, X, ExternalLink, Shield
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const adminNavItems = [
  { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Booking Requests', path: '/admin/booking-requests', icon: CalendarCheck },
  { name: 'Website Pages', path: '/admin/pages', icon: FileText },
  { name: 'Services', path: '/admin/services', icon: Briefcase },
  { name: 'Fleet Management', path: '/admin/fleet', icon: Car },
  { name: 'Media Library', path: '/admin/media', icon: ImageIcon },
  { name: 'Pricing Management', path: '/admin/pricing', icon: DollarSign },
  { name: 'Airports', path: '/admin/airports', icon: Plane },
  { name: 'Service Areas', path: '/admin/service-areas', icon: MapPin },
  { name: 'Contact Messages', path: '/admin/messages', icon: MessageSquare },
  { name: 'Activity Log', path: '/admin/activity', icon: Activity },
  { name: 'Admin Settings', path: '/admin/settings', icon: Settings },
];

const AdminLayout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const isNavActive = (path) => {
    if (path === '/admin/dashboard' && (location.pathname === '/admin' || location.pathname === '/admin/dashboard')) {
      return true;
    }
    if (path === '/admin/booking-requests' && (location.pathname === '/admin/booking-requests' || location.pathname === '/admin/bookings')) {
      return true;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-luxury-bg text-luxury-textPrimary flex flex-col md:flex-row">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col justify-between w-64 bg-luxury-surface border-r border-luxury-border p-4 shrink-0 min-h-screen sticky top-0 h-screen overflow-y-auto">
        <div className="space-y-5">
          {/* Brand header */}
          <Link to="/admin/dashboard" className="flex items-center gap-3 px-2 py-1 group">
            <div className="w-9 h-9 rounded-xl bg-luxury-card border border-luxury-gold/50 flex items-center justify-center text-luxury-gold shadow-sm group-hover:border-luxury-gold transition-colors">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-sm font-bold tracking-wider text-luxury-textPrimary block">
                EVEREST LIMO
              </span>
              <span className="text-[9px] tracking-widest uppercase text-luxury-gold font-medium block">
                Control Center
              </span>
            </div>
          </Link>

          {/* Navigation Items */}
          <nav className="space-y-1 pt-2">
            {adminNavItems.map((item) => {
              const Icon = item.icon;
              const active = isNavActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium tracking-wide transition-all ${
                    active
                      ? 'bg-luxury-gold text-luxury-bg font-semibold shadow-luxury-gold'
                      : 'text-luxury-textSecondary hover:text-luxury-textPrimary hover:bg-luxury-card/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-luxury-bg' : 'text-luxury-gold/70'}`} />
                  <span className="truncate">{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Info & Footer Actions */}
        <div className="pt-4 border-t border-luxury-border space-y-2.5 mt-4">
          <div className="px-2">
            <span className="text-[10px] uppercase tracking-wider text-luxury-textMuted block">
              Dispatcher Account
            </span>
            <span className="text-xs font-semibold text-luxury-textPrimary truncate block" title={user?.email}>
              {user?.full_name || user?.email || "Executive Admin"}
            </span>
            <span className="inline-block px-1.5 py-0.5 rounded text-[9px] font-mono tracking-widest uppercase bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/20 mt-1">
              Superadmin
            </span>
          </div>

          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3 py-2 rounded-lg bg-luxury-card border border-luxury-border text-xs text-luxury-textSecondary hover:text-luxury-gold transition-colors"
          >
            <span>Live Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-xs text-red-400 hover:bg-red-950/30 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header Bar */}
      <div className="md:hidden bg-luxury-surface border-b border-luxury-border p-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-luxury-card border border-luxury-gold/40 flex items-center justify-center text-luxury-gold">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <span className="font-serif text-sm font-bold text-luxury-textPrimary block">
              EVEREST LIMO
            </span>
            <span className="text-[9px] uppercase tracking-widest text-luxury-gold font-medium">
              Admin Portal
            </span>
          </div>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg bg-luxury-card border border-luxury-border text-luxury-textPrimary min-h-[44px] min-w-[44px] flex items-center justify-center"
          aria-label="Toggle admin menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5 text-luxury-gold" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden bg-black/80 backdrop-blur-md">
          <div className="absolute top-0 right-0 bottom-0 w-[82%] max-w-xs bg-luxury-surface p-5 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-luxury-border mb-4">
                <span className="font-serif text-sm font-bold text-luxury-textPrimary">
                  Admin Navigation
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-luxury-textSecondary hover:text-luxury-textPrimary min-h-[44px] min-w-[44px] flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="space-y-1">
                {adminNavItems.map((item) => {
                  const Icon = item.icon;
                  const active = isNavActive(item.path);
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium tracking-wide transition-colors ${
                        active
                          ? 'bg-luxury-gold text-luxury-bg font-semibold shadow-luxury-gold'
                          : 'text-luxury-textSecondary hover:text-luxury-textPrimary hover:bg-luxury-card'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t border-luxury-border space-y-2 mt-4">
              <Link
                to="/"
                target="_blank"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2 rounded-lg bg-luxury-card border border-luxury-border text-xs text-luxury-textSecondary hover:text-luxury-gold"
              >
                <span>Live Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-xs text-red-400 hover:bg-red-950/30"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Admin Content Canvas */}
      <main className="flex-1 min-w-0 p-4 md:p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
