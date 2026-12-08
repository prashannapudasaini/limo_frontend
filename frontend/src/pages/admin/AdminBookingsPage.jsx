import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search, Filter, Eye, Trash2, Calendar,
  MapPin, Phone, Mail, RefreshCw, AlertCircle, X, Car, Download, Users, Check, Clock, Plus, FileText, Plane
} from 'lucide-react';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import BookingDetailModal from '../../components/admin/BookingDetailModal';
import { getBookings, deleteBooking, updateBookingStatus, createBooking, exportBookingsCsv } from '../../services/api';

const STATUS_FILTERS = [
  "All",
  "New Request",
  "Under Review",
  "Quote Sent",
  "Awaiting Customer Response",
  "Confirmed",
  "Completed",
  "Cancelled"
];

const AdminBookingsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialStatus = searchParams.get('status') || "All";

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState(initialStatus);
  const [dateFilter, setDateFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Manual Booking Creation State
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [manualForm, setManualForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    service_type: 'Airport Transportation',
    trip_type: 'one_way',
    pickup_location: '',
    dropoff_location: '',
    pickup_date: new Date().toISOString().split('T')[0],
    pickup_time: '12:00',
    return_date: '',
    return_time: '',
    passengers: 1,
    luggage: 1,
    vehicle_preference: '2025 Lincoln Navigator L (Black Luxury SUV)',
    airport_code: 'MDT',
    flight_type: 'arrival',
    airline: '',
    flight_number: '',
    special_requests: '',
    customer_notes: ''
  });

  // Sync if URL search param changes
  useEffect(() => {
    const urlStatus = searchParams.get('status');
    if (urlStatus && urlStatus !== statusFilter) {
      setStatusFilter(urlStatus);
    }
  }, [searchParams]);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const loadBookings = async () => {
    setLoading(true);
    try {
      const params = {};
      if (statusFilter && statusFilter !== "All") params.status = statusFilter;
      if (dateFilter) params.date = dateFilter;
      if (searchTerm.trim()) params.search = searchTerm.trim();
      const data = await getBookings(params);
      setBookings(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, [statusFilter, dateFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadBookings();
  };

  const handleClearFilters = () => {
    setStatusFilter("All");
    setDateFilter("");
    setSearchTerm("");
    setSearchParams({});
    setTimeout(() => loadBookings(), 0);
  };

  const handleQuickStatusChange = async (bookingId, newStatus, e) => {
    if (e) e.stopPropagation();
    try {
      await updateBookingStatus(bookingId, { status: newStatus });
      setBookings(prev => prev.map(b => (b.id === bookingId ? { ...b, status: newStatus } : b)));
      const target = bookings.find(b => b.id === bookingId);
      showToast(`Request ${target?.reference_code || bookingId} status changed to "${newStatus}"`);
    } catch (err) {
      console.error("Quick status change failed:", err);
      alert("Failed to update status.");
    }
  };

  const handleDelete = async (id, e) => {
    if (e) e.stopPropagation();
    const target = bookings.find(b => b.id === id);
    const ref = target ? target.reference_code : id;
    if (window.confirm(`Are you sure you want to permanently delete booking enquiry ${ref}? This action cannot be undone.`)) {
      try {
        await deleteBooking(id);
        setBookings(prev => prev.filter(b => b.id !== id));
        showToast(`Enquiry ${ref} deleted successfully.`);
      } catch (err) {
        console.error("Delete failed:", err);
        alert("Failed to delete booking.");
      }
    }
  };

  const handleBookingUpdated = (updated) => {
    setBookings(prev => prev.map(b => (b.id === updated.id ? updated : b)));
    setSelectedBooking(updated);
  };

  const handleBookingDeleted = (deletedId) => {
    setBookings(prev => prev.filter(b => b.id !== deletedId));
    setSelectedBooking(null);
  };

  const handleManualFormSubmit = async (e) => {
    e.preventDefault();
    if (!manualForm.full_name || !manualForm.email || !manualForm.phone || !manualForm.pickup_location || !manualForm.dropoff_location || !manualForm.pickup_date || !manualForm.pickup_time) {
      alert("Please fill in all required customer, route, and timing details.");
      return;
    }

    setCreateLoading(true);
    try {
      const created = await createBooking(manualForm);
      setBookings(prev => [created, ...prev]);
      setCreateModalOpen(false);
      showToast(`Manual booking ${created.reference_code} created successfully.`);
      // Reset form
      setManualForm({
        full_name: '',
        email: '',
        phone: '',
        service_type: 'Airport Transportation',
        trip_type: 'one_way',
        pickup_location: '',
        dropoff_location: '',
        pickup_date: new Date().toISOString().split('T')[0],
        pickup_time: '12:00',
        return_date: '',
        return_time: '',
        passengers: 1,
        luggage: 1,
        vehicle_preference: '2025 Lincoln Navigator L (Black Luxury SUV)',
        airport_code: 'MDT',
        flight_type: 'arrival',
        airline: '',
        flight_number: '',
        special_requests: '',
        customer_notes: ''
      });
    } catch (err) {
      console.error("Manual booking creation failed:", err);
      alert("Failed to create manual booking.");
    } finally {
      setCreateLoading(false);
    }
  };

  const hasActiveFilters = statusFilter !== "All" || Boolean(dateFilter) || Boolean(searchTerm);

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-950/90 text-emerald-300 border border-emerald-800 shadow-luxury text-xs font-medium animate-fade-in">
          <Check className="w-4 h-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-luxury-border">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold block mb-1">
            Dispatch Operations
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal text-luxury-textPrimary">
            Booking & Quote Requests
          </h1>
          <p className="text-xs text-luxury-textSecondary mt-1">
            Review customer journey itineraries, calculate quotations, and accept or manage reservations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={handleClearFilters}
              type="button"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-luxury-card border border-luxury-border text-xs text-luxury-textSecondary hover:text-luxury-textPrimary transition-colors"
            >
              <X className="w-3.5 h-3.5" /> Clear Filters
            </button>
          )}

          <button
            type="button"
            onClick={() => exportBookingsCsv().catch(() => alert('Export failed. Please try again.'))}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-luxury-card border border-luxury-border text-xs text-luxury-gold hover:bg-luxury-elevated transition-colors font-medium"
            title="Export all requests to CSV spreadsheet"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          <Button
            variant="secondary"
            size="sm"
            onClick={loadBookings}
            loading={loading}
            className="text-xs"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Refresh List
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setCreateModalOpen(true)}
            className="text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" /> New Manual Booking
          </Button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-luxury-surface border border-luxury-border rounded-xl p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 shadow-luxury">
        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-luxury-textMuted absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by client name, email, phone, reference, or address..."
            className="w-full bg-luxury-card border border-luxury-border rounded-xl pl-10 pr-4 py-2 text-xs text-luxury-textPrimary placeholder-luxury-textMuted focus:outline-none focus:border-luxury-gold min-h-[40px]"
          />
        </form>

        {/* Date Filter & Status Dropdown */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Date Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-luxury-textMuted whitespace-nowrap hidden sm:inline">
              Date:
            </span>
            <div className="relative">
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="bg-luxury-card border border-luxury-border rounded-xl px-3 py-2 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[40px]"
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-luxury-textMuted whitespace-nowrap hidden sm:inline">
              Status:
            </span>
            <select
              value={statusFilter}
              onChange={(e) => {
                const val = e.target.value;
                setStatusFilter(val);
                setSearchParams(val !== "All" ? { status: val } : {});
              }}
              className="bg-luxury-card border border-luxury-border rounded-xl px-3 py-2 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold min-h-[40px]"
            >
              {STATUS_FILTERS.map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Booking List Container */}
      {bookings.length === 0 ? (
        <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-12 text-center text-xs text-luxury-textMuted shadow-luxury">
          {hasActiveFilters ? "No booking requests match your search or filter criteria." : "No booking enquiries in dispatch log."}
        </div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden lg:block bg-luxury-surface border border-luxury-border rounded-2xl overflow-x-auto shadow-luxury">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-luxury-card/90 border-b border-luxury-border text-luxury-textSecondary uppercase tracking-wider font-semibold text-[11px]">
                  <th className="py-3.5 px-3 whitespace-nowrap">Ref Code</th>
                  <th className="py-3.5 px-3 whitespace-nowrap">Customer Name</th>
                  <th className="py-3.5 px-3">Pickup Location</th>
                  <th className="py-3.5 px-3">Destination</th>
                  <th className="py-3.5 px-3 whitespace-nowrap">Travel Date & Time</th>
                  <th className="py-3.5 px-2 text-center whitespace-nowrap">Pax</th>
                  <th className="py-3.5 px-3 whitespace-nowrap">Vehicle Preference</th>
                  <th className="py-3.5 px-3 whitespace-nowrap">Submission Date</th>
                  <th className="py-3.5 px-3 whitespace-nowrap">Actions</th>
                  <th className="py-3.5 px-4 text-right whitespace-nowrap">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-luxury-border/60">
                {bookings.map((booking) => (
                  <tr
                    key={booking.id}
                    onClick={() => setSelectedBooking(booking)}
                    className="hover:bg-luxury-card/40 transition-colors cursor-pointer group"
                  >
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span className="font-mono font-bold text-luxury-gold group-hover:underline">
                        {booking.reference_code}
                      </span>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="font-semibold text-luxury-textPrimary">{booking.full_name}</div>
                      <div className="text-luxury-textMuted text-[11px]">{booking.phone}</div>
                    </td>
                    <td className="py-3 px-3 max-w-[130px]">
                      <div className="text-luxury-textPrimary font-medium truncate" title={booking.pickup_location}>
                        {booking.pickup_location}
                      </div>
                    </td>
                    <td className="py-3 px-3 max-w-[130px]">
                      <div className="text-luxury-textPrimary font-medium truncate" title={booking.dropoff_location}>
                        {booking.dropoff_location}
                      </div>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="text-luxury-textPrimary font-medium">{booking.pickup_date}</div>
                      <div className="text-[11px] text-luxury-textMuted">{booking.pickup_time}</div>
                    </td>
                    <td className="py-3 px-2 font-mono text-luxury-textPrimary font-medium text-center whitespace-nowrap">
                      {booking.passengers || 1}
                    </td>
                    <td className="py-3 px-3 max-w-[130px]">
                      <div className="text-luxury-gold font-medium truncate" title={booking.vehicle_preference}>
                        {booking.vehicle_preference || 'Executive Sedan'}
                      </div>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-luxury-textSecondary text-[11px]">
                      {new Date(booking.created_at).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <div
                        className="inline-flex items-center gap-1.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {/* Direct Accept Button */}
                        {booking.status !== 'Confirmed' ? (
                          <button
                            type="button"
                            onClick={(e) => handleQuickStatusChange(booking.id, 'Confirmed', e)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-sm transition-all active:scale-95"
                            title="Accept & Confirm Request"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Accept</span>
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-950/60 text-emerald-400 font-mono text-[10px] uppercase border border-emerald-800/60 font-semibold tracking-wider">
                            <Check className="w-3 h-3" /> Accepted
                          </span>
                        )}

                        {/* Direct Review Button */}
                        {booking.status === 'New Request' && (
                          <button
                            type="button"
                            onClick={(e) => handleQuickStatusChange(booking.id, 'Under Review', e)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-medium text-xs shadow-sm transition-all active:scale-95"
                            title="Mark Under Review"
                          >
                            <Clock className="w-3.5 h-3.5" />
                            <span>Review</span>
                          </button>
                        )}

                        {/* Details Eye Button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedBooking(booking);
                          }}
                          className="p-1.5 rounded-lg bg-luxury-card hover:bg-luxury-gold hover:text-luxury-bg border border-luxury-border text-luxury-textSecondary transition-all"
                          title="View Complete Journey Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        {/* Delete Trash Button */}
                        <button
                          type="button"
                          onClick={(e) => handleDelete(booking.id, e)}
                          className="p-1.5 rounded-lg bg-luxury-card hover:bg-red-600 hover:text-white border border-luxury-border text-red-400 hover:border-red-500 transition-all"
                          title="Delete Request"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <Badge variant={booking.status} size="xs">
                        {booking.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile & Tablet Responsive Stacked Card View */}
          <div className="lg:hidden space-y-3">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                onClick={() => setSelectedBooking(booking)}
                className="bg-luxury-surface border border-luxury-border rounded-xl p-4 shadow-luxury hover:border-luxury-gold/40 transition-colors cursor-pointer space-y-3"
              >
                <div className="flex items-center justify-between pb-2 border-b border-luxury-border/60">
                  <span className="font-mono font-bold text-xs text-luxury-gold">
                    {booking.reference_code}
                  </span>
                  <Badge variant={booking.status} size="xs">
                    {booking.status}
                  </Badge>
                </div>

                <div className="text-xs">
                  <div className="font-semibold text-luxury-textPrimary text-sm">
                    {booking.full_name}
                  </div>
                  <div className="text-luxury-textSecondary text-[11px]">
                    {booking.phone} &bull; {booking.email}
                  </div>
                </div>

                <div className="text-xs bg-luxury-card p-2.5 rounded-lg space-y-1">
                  <div className="font-medium text-luxury-gold flex items-center gap-1.5">
                    <Car className="w-3.5 h-3.5 shrink-0" />
                    <span>{booking.vehicle_preference || booking.service_type}</span>
                  </div>
                  <div className="text-luxury-textMuted text-[11px] truncate">
                    <strong>Pickup:</strong> {booking.pickup_location}
                  </div>
                  <div className="text-luxury-textMuted text-[11px] truncate">
                    <strong>Destination:</strong> {booking.dropoff_location}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] pt-1">
                  <span className="text-luxury-textSecondary">
                    <strong>Travel:</strong> {booking.pickup_date} at {booking.pickup_time}
                  </span>

                  <div
                    className="flex items-center gap-1.5 ml-auto"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {booking.status !== 'Confirmed' ? (
                      <button
                        type="button"
                        onClick={(e) => handleQuickStatusChange(booking.id, 'Confirmed', e)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-sm transition-all"
                      >
                        <Check className="w-3 h-3" />
                        <span>Accept</span>
                      </button>
                    ) : (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-emerald-950/40 text-emerald-400 border border-emerald-800/50">
                        Accepted
                      </span>
                    )}

                    {booking.status === 'New Request' && (
                      <button
                        type="button"
                        onClick={(e) => handleQuickStatusChange(booking.id, 'Under Review', e)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-medium text-xs shadow-sm transition-all"
                      >
                        <Clock className="w-3 h-3" />
                        <span>Review</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedBooking(booking)}
                      className="p-1.5 rounded-lg bg-luxury-card hover:bg-luxury-gold hover:text-luxury-bg border border-luxury-border text-luxury-textSecondary transition-colors"
                      title="View Details"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleDelete(booking.id, e)}
                      className="p-1.5 rounded-lg bg-luxury-card hover:bg-red-600 hover:text-white border border-luxury-border text-red-400 transition-colors"
                      title="Delete Request"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Booking Detail Modal */}
      {selectedBooking && (
        <BookingDetailModal
          booking={selectedBooking}
          onClose={() => setSelectedBooking(null)}
          onUpdated={handleBookingUpdated}
          onDeleted={handleBookingDeleted}
        />
      )}

      {/* Manual Booking Creation Modal */}
      {createModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
          onClick={() => setCreateModalOpen(false)}
        >
          <div
            className="bg-luxury-surface border border-luxury-border rounded-2xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="shrink-0 p-4 sm:p-5 border-b border-luxury-border flex items-center justify-between bg-luxury-surface">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-luxury-gold/10 border border-luxury-gold/30 flex items-center justify-center text-luxury-gold">
                  <Plus className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-luxury-textPrimary">
                    Create Manual Booking Request
                  </h3>
                  <span className="text-[11px] text-luxury-textSecondary">
                    Record telephone or walk-in executive journey reservation directly into dispatch log.
                  </span>
                </div>
              </div>

              <button
                onClick={() => setCreateModalOpen(false)}
                className="p-1.5 rounded-lg text-luxury-textSecondary hover:text-luxury-textPrimary hover:bg-luxury-card"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handleManualFormSubmit} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 text-xs">
              {/* Customer Contact */}
              <div className="bg-luxury-card border border-luxury-border rounded-xl p-4 space-y-3">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-luxury-gold block">
                  1. Customer Contact Details
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] text-luxury-textSecondary mb-1 font-medium">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={manualForm.full_name}
                      onChange={(e) => setManualForm(prev => ({ ...prev, full_name: e.target.value }))}
                      placeholder="e.g. John Doe"
                      className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-3 py-2 text-xs text-luxury-textPrimary focus:border-luxury-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-luxury-textSecondary mb-1 font-medium">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={manualForm.email}
                      onChange={(e) => setManualForm(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="client@domain.com"
                      className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-3 py-2 text-xs text-luxury-textPrimary focus:border-luxury-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-luxury-textSecondary mb-1 font-medium">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={manualForm.phone}
                      onChange={(e) => setManualForm(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="+1 (717) 555-0100"
                      className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-3 py-2 text-xs text-luxury-textPrimary focus:border-luxury-gold focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Journey Itinerary */}
              <div className="bg-luxury-card border border-luxury-border rounded-xl p-4 space-y-3">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-luxury-gold block">
                  2. Journey Itinerary & Timing
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-luxury-textSecondary mb-1 font-medium">
                      Service Type
                    </label>
                    <select
                      value={manualForm.service_type}
                      onChange={(e) => setManualForm(prev => ({ ...prev, service_type: e.target.value }))}
                      className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-3 py-2 text-xs text-luxury-textPrimary focus:border-luxury-gold focus:outline-none"
                    >
                      <option value="Airport Transportation">Airport Transportation</option>
                      <option value="Corporate & Executive Travel">Corporate & Executive Travel</option>
                      <option value="Private Hourly Chauffeur">Private Hourly Chauffeur</option>
                      <option value="Hotel Transfers">Hotel Transfers</option>
                      <option value="Weddings">Weddings & Special Events</option>
                      <option value="Long-Distance Travel">Long-Distance Travel</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] text-luxury-textSecondary mb-1 font-medium">
                      Trip Type
                    </label>
                    <select
                      value={manualForm.trip_type}
                      onChange={(e) => setManualForm(prev => ({ ...prev, trip_type: e.target.value }))}
                      className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-3 py-2 text-xs text-luxury-textPrimary focus:border-luxury-gold focus:outline-none"
                    >
                      <option value="one_way">One-Way Journey</option>
                      <option value="round_trip">Round-Trip Itinerary</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-luxury-textSecondary mb-1 font-medium">
                      Pickup Address *
                    </label>
                    <input
                      type="text"
                      required
                      value={manualForm.pickup_location}
                      onChange={(e) => setManualForm(prev => ({ ...prev, pickup_location: e.target.value }))}
                      placeholder="e.g. 100 Hotel Rd, Hershey, PA"
                      className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-3 py-2 text-xs text-luxury-textPrimary focus:border-luxury-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-luxury-textSecondary mb-1 font-medium">
                      Destination Address *
                    </label>
                    <input
                      type="text"
                      required
                      value={manualForm.dropoff_location}
                      onChange={(e) => setManualForm(prev => ({ ...prev, dropoff_location: e.target.value }))}
                      placeholder="e.g. Philadelphia International Airport (PHL)"
                      className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-3 py-2 text-xs text-luxury-textPrimary focus:border-luxury-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[11px] text-luxury-textSecondary mb-1 font-medium">
                      Pickup Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={manualForm.pickup_date}
                      onChange={(e) => setManualForm(prev => ({ ...prev, pickup_date: e.target.value }))}
                      className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-2.5 py-2 text-xs text-luxury-textPrimary focus:border-luxury-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-luxury-textSecondary mb-1 font-medium">
                      Pickup Time *
                    </label>
                    <input
                      type="time"
                      required
                      value={manualForm.pickup_time}
                      onChange={(e) => setManualForm(prev => ({ ...prev, pickup_time: e.target.value }))}
                      className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-2.5 py-2 text-xs text-luxury-textPrimary focus:border-luxury-gold focus:outline-none"
                    />
                  </div>

                  {manualForm.trip_type === 'round_trip' && (
                    <>
                      <div>
                        <label className="block text-[11px] text-luxury-textSecondary mb-1 font-medium">
                          Return Date *
                        </label>
                        <input
                          type="date"
                          required
                          value={manualForm.return_date}
                          onChange={(e) => setManualForm(prev => ({ ...prev, return_date: e.target.value }))}
                          className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-2.5 py-2 text-xs text-luxury-textPrimary focus:border-luxury-gold focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-luxury-textSecondary mb-1 font-medium">
                          Return Time *
                        </label>
                        <input
                          type="time"
                          required
                          value={manualForm.return_time}
                          onChange={(e) => setManualForm(prev => ({ ...prev, return_time: e.target.value }))}
                          className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-2.5 py-2 text-xs text-luxury-textPrimary focus:border-luxury-gold focus:outline-none"
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Vehicle & Specs */}
              <div className="bg-luxury-card border border-luxury-border rounded-xl p-4 space-y-3">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-luxury-gold block">
                  3. Vehicle & Passenger Capacity
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] text-luxury-textSecondary mb-1 font-medium">
                      Preferred Vehicle
                    </label>
                    <select
                      value={manualForm.vehicle_preference}
                      onChange={(e) => setManualForm(prev => ({ ...prev, vehicle_preference: e.target.value }))}
                      className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-3 py-2 text-xs text-luxury-textPrimary focus:border-luxury-gold focus:outline-none"
                    >
                      <option value="Executive Luxury Sedan">Executive Luxury Sedan (3 Pax)</option>
                      <option value="Executive Luxury SUV">Executive Luxury SUV (6 Pax)</option>
                      <option value="Executive Jet Sprinter">Executive Jet Sprinter (14 Pax)</option>
                      <option value="Executive Stretch Limousine">Executive Stretch Limousine (10 Pax)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-luxury-textSecondary mb-1 font-medium">
                      Passengers
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={manualForm.passengers}
                      onChange={(e) => setManualForm(prev => ({ ...prev, passengers: parseInt(e.target.value) || 1 }))}
                      className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-3 py-2 text-xs text-luxury-textPrimary focus:border-luxury-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-luxury-textSecondary mb-1 font-medium">
                      Luggage Items
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="30"
                      value={manualForm.luggage}
                      onChange={(e) => setManualForm(prev => ({ ...prev, luggage: parseInt(e.target.value) || 0 }))}
                      className="w-full bg-luxury-surface border border-luxury-border rounded-lg px-3 py-2 text-xs text-luxury-textPrimary focus:border-luxury-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-luxury-textSecondary mb-1 font-medium">
                    Special Chauffeur / Itinerary Requests
                  </label>
                  <textarea
                    rows="2"
                    value={manualForm.special_requests}
                    onChange={(e) => setManualForm(prev => ({ ...prev, special_requests: e.target.value }))}
                    placeholder="Child seats, meet & greet, intermediate stops, toll preferences..."
                    className="w-full bg-luxury-surface border border-luxury-border rounded-lg p-2.5 text-xs text-luxury-textPrimary focus:border-luxury-gold focus:outline-none"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-2 flex items-center justify-end gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setCreateModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  loading={createLoading}
                  className="font-bold text-xs"
                >
                  Create & Record Booking
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBookingsPage;
