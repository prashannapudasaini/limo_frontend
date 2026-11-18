import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  CalendarCheck, Clock, CheckCircle2, Send, 
  Car, MessageSquare, ArrowRight, Eye, RefreshCw,
  Briefcase, Activity, ShieldAlert, Sparkles, Check,
  Trash2, Users, MapPin, ExternalLink
} from 'lucide-react';
import StatCard from '../../components/admin/StatCard';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import BookingDetailModal from '../../components/admin/BookingDetailModal';
import { 
  getDashboardStats, 
  getBookings, 
  getFleet, 
  getServices, 
  updateBookingStatus, 
  deleteBooking 
} from '../../services/api';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [allBookings, setAllBookings] = useState([]);
  const [fleetList, setFleetList] = useState([]);
  const [servicesList, setServicesList] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Interactive Filter State: 'all' | 'new' | 'pending' | 'confirmed' | 'completed' | 'fleet' | 'services'
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [statsData, bookingsData, fleetData, servicesData] = await Promise.all([
        getDashboardStats(),
        getBookings(),
        getFleet(),
        getServices()
      ]);
      setStats(statsData);
      setAllBookings(Array.isArray(bookingsData) ? bookingsData : []);
      setFleetList(Array.isArray(fleetData) ? fleetData : []);
      setServicesList(Array.isArray(servicesData) ? servicesData : []);
    } catch (err) {
      console.error("Dashboard data load error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleQuickStatusChange = async (bookingId, newStatus, e) => {
    if (e) e.stopPropagation();
    try {
      await updateBookingStatus(bookingId, { status: newStatus });
      setAllBookings(prev => prev.map(b => (b.id === bookingId ? { ...b, status: newStatus } : b)));
      const target = allBookings.find(b => b.id === bookingId);
      showToast(`Request ${target?.reference_code || bookingId} status changed to "${newStatus}"`);
      // Refresh stats quietly
      getDashboardStats().then(s => setStats(s)).catch(() => {});
    } catch (err) {
      console.error("Failed to update status:", err);
      alert("Error updating booking status.");
    }
  };

  const handleDeleteBooking = async (bookingId, e) => {
    if (e) e.stopPropagation();
    const target = allBookings.find(b => b.id === bookingId);
    const ref = target ? target.reference_code : bookingId;
    if (window.confirm(`Are you sure you want to permanently delete enquiry ${ref}?`)) {
      try {
        await deleteBooking(bookingId);
        setAllBookings(prev => prev.filter(b => b.id !== bookingId));
        showToast(`Enquiry ${ref} deleted successfully.`);
        getDashboardStats().then(s => setStats(s)).catch(() => {});
      } catch (err) {
        console.error("Delete failed:", err);
        alert("Failed to delete booking.");
      }
    }
  };

  // Filter bookings based on the active selection
  const getFilteredBookings = () => {
    switch (activeFilter) {
      case 'new':
        return allBookings.filter(b => b.status === 'New Request');
      case 'pending':
        return allBookings.filter(b => 
          b.status === 'Under Review' || 
          b.status === 'Quote Sent' || 
          b.status === 'Awaiting Customer Response'
        );
      case 'confirmed':
        return allBookings.filter(b => b.status === 'Confirmed');
      case 'completed':
        return allBookings.filter(b => b.status === 'Completed');
      case 'all':
      default:
        return allBookings;
    }
  };

  const filteredBookings = getFilteredBookings();

  const getSectionTitle = () => {
    switch (activeFilter) {
      case 'new':
        return {
          title: 'New Quote Requests',
          subtitle: `Showing ${filteredBookings.length} requests awaiting initial review`,
          badge: 'New Requests'
        };
      case 'pending':
        return {
          title: 'Requests Under Review & Dispatched Quotes',
          subtitle: `Showing ${filteredBookings.length} pending quotation workflows`,
          badge: 'Pending Review'
        };
      case 'confirmed':
        return {
          title: 'Confirmed Reservations',
          subtitle: `Showing ${filteredBookings.length} scheduled chauffeur journeys`,
          badge: 'Confirmed Bookings'
        };
      case 'completed':
        return {
          title: 'Completed Charters',
          subtitle: `Showing ${filteredBookings.length} fulfilled client trips`,
          badge: 'Completed'
        };
      case 'fleet':
        return {
          title: 'Active Fleet Inventory',
          subtitle: `Showing ${fleetList.length} luxury vehicles active in the catalog`,
          badge: 'Fleet Vehicles'
        };
      case 'services':
        return {
          title: 'Active Transportation Services',
          subtitle: `Showing ${servicesList.length} executive ground travel solutions`,
          badge: 'Core Services'
        };
      case 'all':
      default:
        return {
          title: 'All Recorded Requests',
          subtitle: `Showing ${filteredBookings.length} total customer quote submissions`,
          badge: 'All Requests'
        };
    }
  };

  const sectionMeta = getSectionTitle();

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-950/90 text-emerald-300 border border-emerald-800 shadow-luxury text-xs font-medium animate-fade-in">
          <Check className="w-4 h-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Welcome & Refresh */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-luxury-border">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold block mb-1">
            Dispatch Center Overview
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal text-luxury-textPrimary">
            Executive Operations & CMS Console
          </h1>
          <p className="text-xs text-luxury-textSecondary mt-1">
            Click on any metric card below to immediately inspect and manage the corresponding items.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={loadDashboardData}
            loading={loading}
            className="text-xs"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Refresh Live Data
          </Button>
          <Link to="/admin/booking-requests">
            <Button variant="primary" size="sm" className="text-xs">
              View All Enquiries
            </Button>
          </Link>
        </div>
      </div>

      {/* 7 Interactive Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 sm:gap-4">
        <StatCard
          title="Total Requests"
          value={stats?.total_requests ?? allBookings.length}
          subtitle="All-time recorded"
          icon={CalendarCheck}
          color="gold"
          active={activeFilter === 'all'}
          onClick={() => setActiveFilter('all')}
        />
        <StatCard
          title="New Requests"
          value={stats?.new_requests ?? allBookings.filter(b => b.status === 'New Request').length}
          subtitle="Needs review"
          icon={Clock}
          color="blue"
          active={activeFilter === 'new'}
          onClick={() => setActiveFilter('new')}
        />
        <StatCard
          title="Pending Review"
          value={stats?.pending_requests ?? allBookings.filter(b => b.status === 'Under Review' || b.status === 'Quote Sent' || b.status === 'Awaiting Customer Response').length}
          subtitle="Quote dispatched"
          icon={Send}
          color="amber"
          active={activeFilter === 'pending'}
          onClick={() => setActiveFilter('pending')}
        />
        <StatCard
          title="Confirmed"
          value={stats?.confirmed_bookings ?? allBookings.filter(b => b.status === 'Confirmed').length}
          subtitle="Reserved journeys"
          icon={CheckCircle2}
          color="emerald"
          active={activeFilter === 'confirmed'}
          onClick={() => setActiveFilter('confirmed')}
        />
        <StatCard
          title="Completed"
          value={stats?.completed_bookings ?? allBookings.filter(b => b.status === 'Completed').length}
          subtitle="Fulfilled charters"
          icon={Check}
          color="purple"
          active={activeFilter === 'completed'}
          onClick={() => setActiveFilter('completed')}
        />
        <StatCard
          title="Fleet Vehicles"
          value={stats?.total_fleet ?? fleetList.length}
          subtitle="Active in catalog"
          icon={Car}
          color="cyan"
          active={activeFilter === 'fleet'}
          onClick={() => setActiveFilter('fleet')}
        />
        <StatCard
          title="Active Services"
          value={stats?.total_services ?? servicesList.length}
          subtitle="Published solutions"
          icon={Briefcase}
          color="rose"
          active={activeFilter === 'services'}
          onClick={() => setActiveFilter('services')}
        />
      </div>

      {/* Main Grid: Selected Items View + Quick Shortcuts & Feeds */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (8 cols): Dynamically renders based on activeFilter */}
        <div className="lg:col-span-8 bg-luxury-surface border border-luxury-border rounded-2xl p-6 shadow-luxury space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-luxury-border/60">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif text-lg sm:text-xl text-luxury-textPrimary">
                  {sectionMeta.title}
                </h2>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono tracking-wider uppercase bg-luxury-card border border-luxury-border text-luxury-gold">
                  {sectionMeta.badge}
                </span>
              </div>
              <span className="text-xs text-luxury-textSecondary mt-0.5 block">
                {sectionMeta.subtitle}
              </span>
            </div>

            {/* Clear filter or View All Button */}
            {activeFilter !== 'all' && (
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className="text-xs text-luxury-gold hover:underline font-medium self-start sm:self-auto"
              >
                Reset to All Requests
              </button>
            )}
          </div>

          {/* VIEW TYPE 1: FLEET VEHICLES SELECTED */}
          {activeFilter === 'fleet' ? (
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {fleetList.map((vehicle) => (
                  <div
                    key={vehicle.id}
                    className="bg-luxury-card border border-luxury-border hover:border-luxury-gold/50 rounded-xl overflow-hidden p-4 space-y-3 transition-all group"
                  >
                    <div className="aspect-video w-full rounded-lg overflow-hidden bg-black relative">
                      <img
                        src={vehicle.image || '/images/custom/fleet-sedan.webp'}
                        alt={vehicle.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-black/80 text-luxury-gold border border-luxury-gold/30">
                        {vehicle.category}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-serif text-sm font-bold text-luxury-textPrimary">
                        {vehicle.name}
                      </h4>
                      <p className="text-xs text-luxury-gold font-medium">
                        {vehicle.subtitle || vehicle.make_model}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-luxury-textSecondary pt-2 border-t border-luxury-border/60">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-luxury-gold" />
                        <span>{vehicle.passengers} Passengers</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-luxury-gold" />
                        <span>{vehicle.luggage} Luggage</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 text-right">
                <Link
                  to="/admin/fleet"
                  className="inline-flex items-center gap-1 text-xs text-luxury-gold hover:underline font-semibold"
                >
                  <span>Open Full Fleet Manager</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : activeFilter === 'services' ? (
            /* VIEW TYPE 2: ACTIVE SERVICES SELECTED */
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {servicesList.map((svc) => (
                  <div
                    key={svc.id}
                    className="bg-luxury-card border border-luxury-border hover:border-luxury-gold/50 rounded-xl p-4 space-y-2.5 transition-all group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-serif text-sm font-bold text-luxury-textPrimary">
                        {svc.title}
                      </h4>
                      <span className="text-[11px] font-mono font-medium text-luxury-gold whitespace-nowrap">
                        {svc.price_display}
                      </span>
                    </div>

                    <p className="text-xs text-luxury-textSecondary line-clamp-2 leading-relaxed">
                      {svc.description}
                    </p>

                    <div className="text-[10px] uppercase font-mono tracking-wider text-luxury-textMuted pt-1">
                      Category: <span className="text-luxury-textPrimary">{svc.category}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 text-right">
                <Link
                  to="/admin/services"
                  className="inline-flex items-center gap-1 text-xs text-luxury-gold hover:underline font-semibold"
                >
                  <span>Open Full Services Manager</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            /* VIEW TYPE 3: BOOKINGS LIST (ALL, NEW, PENDING, CONFIRMED, COMPLETED) */
            <>
              {filteredBookings.length === 0 ? (
                <div className="text-center py-12 text-xs text-luxury-textMuted bg-luxury-card/50 rounded-xl border border-luxury-border">
                  No requests found for this status. Click another card above to view records.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredBookings.map((booking) => (
                    <div
                      key={booking.id}
                      onClick={() => setSelectedBooking(booking)}
                      className="p-4 rounded-xl bg-luxury-card border border-luxury-border/80 hover:border-luxury-gold/50 transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-3 group"
                    >
                      <div className="space-y-1 flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-luxury-gold group-hover:underline">
                            {booking.reference_code}
                          </span>
                          <Badge variant={booking.status} size="xs">
                            {booking.status}
                          </Badge>
                          <span className="text-[11px] text-luxury-textMuted hidden sm:inline">
                            {booking.service_type}
                          </span>
                        </div>

                        <div className="text-xs font-semibold text-luxury-textPrimary">
                          {booking.full_name} &bull; <span className="font-normal text-luxury-textSecondary">{booking.phone}</span>
                        </div>

                        <div className="text-[11px] text-luxury-textMuted line-clamp-1">
                          {booking.pickup_location} &rarr; {booking.dropoff_location}
                        </div>
                      </div>

                      {/* Travel Date & Actions Bar */}
                      <div 
                        className="flex items-center justify-between md:justify-end gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-luxury-border/50"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="text-left md:text-right text-[11px] text-luxury-textSecondary pr-2">
                          <div className="font-medium text-luxury-textPrimary">{booking.pickup_date}</div>
                          <div>{booking.pickup_time}</div>
                        </div>

                        {/* Direct One-Click Accept Button */}
                        {booking.status !== 'Confirmed' ? (
                          <button
                            type="button"
                            onClick={(e) => handleQuickStatusChange(booking.id, 'Confirmed', e)}
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-700/60 text-emerald-300 font-semibold text-xs flex items-center gap-1 transition-all shadow-sm"
                            title="Accept & Confirm Request"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Accept</span>
                          </button>
                        ) : (
                          <span className="px-2 py-1 rounded-lg bg-emerald-950/40 text-emerald-400 font-mono text-[10px] uppercase border border-emerald-800/50">
                            Accepted
                          </span>
                        )}

                        {/* Direct One-Click Review Button */}
                        {booking.status === 'New Request' && (
                          <button
                            type="button"
                            onClick={(e) => handleQuickStatusChange(booking.id, 'Under Review', e)}
                            className="px-2.5 py-1.5 rounded-lg bg-amber-950/60 hover:bg-amber-900 border border-amber-700/60 text-amber-300 font-medium text-xs flex items-center gap-1 transition-all shadow-sm"
                            title="Mark Under Review"
                          >
                            <Clock className="w-3.5 h-3.5" />
                            <span>Review</span>
                          </button>
                        )}

                        {/* Details (Eye) */}
                        <button
                          type="button"
                          onClick={() => setSelectedBooking(booking)}
                          className="p-1.5 rounded-lg bg-luxury-elevated text-luxury-textSecondary hover:text-luxury-gold transition-colors"
                          title="View Complete Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        {/* Delete (Trash) */}
                        <button
                          type="button"
                          onClick={(e) => handleDeleteBooking(booking.id, e)}
                          className="p-1.5 rounded-lg bg-luxury-elevated text-luxury-textSecondary hover:text-red-400 transition-colors"
                          title="Delete Request"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Right Column (4 cols): Quick Shortcuts + Recent Messages & Feeds */}
        <div className="lg:col-span-4 space-y-6">
          {/* Quick Management Shortcuts */}
          <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-6 shadow-luxury space-y-4">
            <h3 className="font-serif text-base font-bold text-luxury-textPrimary">
              Quick Management Shortcuts
            </h3>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <Link
                to="/admin/booking-requests"
                className="p-3 rounded-xl bg-luxury-card border border-luxury-border hover:border-luxury-gold/50 text-luxury-textSecondary hover:text-luxury-gold transition-all text-center space-y-1 block"
              >
                <CalendarCheck className="w-4 h-4 mx-auto text-luxury-gold" />
                <span className="block font-medium">Bookings</span>
              </Link>

              <Link
                to="/admin/pages"
                className="p-3 rounded-xl bg-luxury-card border border-luxury-border hover:border-luxury-gold/50 text-luxury-textSecondary hover:text-luxury-gold transition-all text-center space-y-1 block"
              >
                <Sparkles className="w-4 h-4 mx-auto text-luxury-gold" />
                <span className="block font-medium">Pages CMS</span>
              </Link>

              <Link
                to="/admin/fleet"
                className="p-3 rounded-xl bg-luxury-card border border-luxury-border hover:border-luxury-gold/50 text-luxury-textSecondary hover:text-luxury-gold transition-all text-center space-y-1 block"
              >
                <Car className="w-4 h-4 mx-auto text-luxury-gold" />
                <span className="block font-medium">Fleet</span>
              </Link>

              <Link
                to="/admin/pricing"
                className="p-3 rounded-xl bg-luxury-card border border-luxury-border hover:border-luxury-gold/50 text-luxury-textSecondary hover:text-luxury-gold transition-all text-center space-y-1 block"
              >
                <Briefcase className="w-4 h-4 mx-auto text-luxury-gold" />
                <span className="block font-medium">Pricing</span>
              </Link>
            </div>
          </div>

          {/* Recent Inquiries Snippet */}
          <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-6 shadow-luxury space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-luxury-border/60">
              <h3 className="font-serif text-base font-bold text-luxury-textPrimary">
                Customer Inquiries
              </h3>
              <Link to="/admin/messages" className="text-xs text-luxury-gold hover:underline font-medium">
                View All
              </Link>
            </div>

            {stats?.recent_messages && stats.recent_messages.length > 0 ? (
              <div className="space-y-2 text-xs">
                {stats.recent_messages.slice(0, 3).map((m) => (
                  <div key={m.id} className="p-3 rounded-xl bg-luxury-card border border-luxury-border/60 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-luxury-textPrimary">{m.name}</span>
                      <span className="text-[10px] text-luxury-textMuted font-mono">
                        {new Date(m.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-luxury-textSecondary text-[11px] line-clamp-1">
                      {m.message}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-luxury-textMuted py-4 text-center">
                No new contact messages.
              </p>
            )}
          </div>

          {/* Recent Activity Mini-Feed */}
          <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-6 shadow-luxury space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-luxury-border/60">
              <h3 className="font-serif text-base font-bold text-luxury-textPrimary flex items-center gap-2">
                <Activity className="w-4 h-4 text-luxury-gold" />
                <span>Recent Admin Activity</span>
              </h3>
              <Link to="/admin/activity" className="text-xs text-luxury-gold hover:underline font-medium">
                Full Log
              </Link>
            </div>

            {stats?.recent_activity && stats.recent_activity.length > 0 ? (
              <div className="space-y-2 text-xs">
                {stats.recent_activity.slice(0, 4).map((act) => (
                  <div key={act.id} className="p-2.5 rounded-xl bg-luxury-card border border-luxury-border/40 space-y-0.5">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-luxury-gold text-[11px]">{act.action}</span>
                      <span className="text-[10px] text-luxury-textMuted font-mono">
                        {new Date(act.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-[11px] text-luxury-textSecondary truncate">
                      {act.details}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-luxury-textMuted py-3 text-center">
                No recent activity records.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Booking Detail Modal (Properly Fitted, Centered & Fully Responsive) */}
      {selectedBooking && (
        <BookingDetailModal
          booking={selectedBooking}
          onClose={() => setSelectedBooking(null)}
          onUpdated={(updated) => {
            setAllBookings(prev => prev.map(b => (b.id === updated.id ? updated : b)));
            setSelectedBooking(updated);
            getDashboardStats().then(s => setStats(s)).catch(() => {});
          }}
          onDeleted={(deletedId) => {
            setAllBookings(prev => prev.filter(b => b.id !== deletedId));
            setSelectedBooking(null);
            getDashboardStats().then(s => setStats(s)).catch(() => {});
          }}
        />
      )}
    </div>
  );
};

export default AdminDashboardPage;
