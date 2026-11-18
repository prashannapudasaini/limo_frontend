import React, { useState, useEffect } from 'react';
import { 
  Plane, MapPin, Plus, Edit3, Trash2, CheckCircle, 
  RefreshCw, X, Eye, EyeOff, ShieldCheck, Info
} from 'lucide-react';
import Button from '../../components/common/Button';
import { getAirports, createAirport, updateAirport, deleteAirport } from '../../services/api';

const AdminAirportsPage = () => {
  const [airports, setAirports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingAirport, setEditingAirport] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null);

  const [formData, setFormData] = useState({
    code: '',
    name: '',
    city: '',
    hubType: 'Regional Gateway',
    serviceDetails: '',
    pickupInfo: 'Curbside or inside baggage-claim meet and greet.',
    dropoffInfo: 'Terminal ticketing doors unloading.',
    image: '/images/custom/service-airport.webp',
    is_active: true
  });

  const loadAirports = async () => {
    setLoading(true);
    try {
      const data = await getAirports();
      setAirports(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load airports:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAirports();
  }, []);

  const showToast = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3500);
  };

  const handleOpenCreate = () => {
    setEditingAirport(null);
    setFormData({
      code: '',
      name: '',
      city: '',
      hubType: 'Commercial & Regional Gateway',
      serviceDetails: '',
      pickupInfo: 'Inside baggage-claim meet and greet with executive placard.',
      dropoffInfo: 'Direct terminal departures curb drop-off adjacent to carrier check-in.',
      image: '/images/custom/service-airport.webp',
      is_active: true
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (airport) => {
    setEditingAirport(airport);
    setFormData({
      code: airport.code || '',
      name: airport.name || '',
      city: airport.city || '',
      hubType: airport.hubType || 'Regional Hub',
      serviceDetails: airport.serviceDetails || '',
      pickupInfo: airport.pickupInfo || '',
      dropoffInfo: airport.dropoffInfo || '',
      image: airport.image || '',
      is_active: airport.is_active !== false
    });
    setModalOpen(true);
  };

  const handleToggleActive = async (airport) => {
    try {
      const updated = await updateAirport(airport.id, { is_active: !airport.is_active });
      setAirports(prev => prev.map(a => (a.id === airport.id ? updated : a)));
      showToast(`Updated status for ${airport.code}`);
    } catch (err) {
      console.error('Toggle error:', err);
    }
  };

  const handleDelete = async (airport) => {
    if (window.confirm(`Are you sure you want to delete airport ${airport.code} (${airport.name})?`)) {
      try {
        await deleteAirport(airport.id);
        setAirports(prev => prev.filter(a => a.id !== airport.id));
        showToast(`Airport ${airport.code} deleted.`);
      } catch (err) {
        console.error('Delete error:', err);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        code: formData.code.toUpperCase().trim(),
        name: formData.name.trim(),
        city: formData.city.trim(),
        hubType: formData.hubType,
        serviceDetails: formData.serviceDetails,
        pickupInfo: formData.pickupInfo,
        dropoffInfo: formData.dropoffInfo,
        image: formData.image,
        is_active: formData.is_active
      };

      if (editingAirport) {
        const updated = await updateAirport(editingAirport.id, payload);
        setAirports(prev => prev.map(a => (a.id === updated.id ? updated : a)));
        showToast(`Saved updates for ${updated.code}`);
      } else {
        const created = await createAirport(payload);
        setAirports(prev => [...prev, created]);
        showToast(`Added airport hub: ${created.code}`);
      }
      setModalOpen(false);
    } catch (err) {
      console.error('Save error:', err);
      alert('Failed to save airport.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-950/90 text-emerald-300 border border-emerald-800 shadow-luxury text-xs font-medium animate-fade-in">
          <CheckCircle className="w-4 h-4 shrink-0" />
          <span>{notification}</span>
        </div>
      )}

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-luxury-border">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold block mb-1">
            Aviation Logistics
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal text-luxury-textPrimary">
            Airport Hubs & Terminal Procedures
          </h1>
          <p className="text-xs text-luxury-textSecondary mt-1">
            Configure confirmed commercial and private FBO airport gateways (MDT, PHL, JFK, LGA, EWR, BWI).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={loadAirports}
            loading={loading}
            className="text-xs"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Refresh
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={handleOpenCreate}
            className="text-xs"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" /> Add Airport
          </Button>
        </div>
      </div>

      {/* Airports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {airports.map((airport) => (
          <div
            key={airport.id}
            className={`bg-luxury-surface border rounded-2xl overflow-hidden shadow-luxury transition-all flex flex-col justify-between group ${
              airport.is_active !== false ? 'border-luxury-border' : 'border-luxury-border/40 opacity-70'
            }`}
          >
            <div>
              {/* Photo & Code Header */}
              <div className="relative aspect-video w-full bg-black overflow-hidden">
                <img
                  src={airport.image || '/images/custom/service-airport.webp'}
                  alt={airport.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2 flex items-center gap-2">
                  <span className="font-mono text-sm font-bold px-2.5 py-1 rounded-lg bg-black/85 backdrop-blur-md text-luxury-gold border border-luxury-gold/40">
                    {airport.code}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono tracking-wider uppercase bg-black/80 text-luxury-textSecondary">
                    {airport.hubType}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 space-y-3">
                <div>
                  <h3 className="font-serif text-lg font-bold text-luxury-textPrimary">
                    {airport.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-luxury-gold mt-0.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{airport.city}</span>
                  </div>
                </div>

                <p className="text-xs text-luxury-textSecondary leading-relaxed line-clamp-3">
                  {airport.serviceDetails}
                </p>

                {/* Pickup / Dropoff details */}
                <div className="space-y-2 pt-2 border-t border-luxury-border/60 text-xs">
                  <div className="p-2.5 rounded-xl bg-luxury-card border border-luxury-border/70 space-y-0.5">
                    <span className="font-semibold text-luxury-textPrimary block text-[11px]">
                      Arrivals / Pickup Procedure:
                    </span>
                    <p className="text-luxury-textMuted text-[11px] line-clamp-2">
                      {airport.pickupInfo}
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-luxury-card border border-luxury-border/70 space-y-0.5">
                    <span className="font-semibold text-luxury-textPrimary block text-[11px]">
                      Departures / Drop-off Procedure:
                    </span>
                    <p className="text-luxury-textMuted text-[11px] line-clamp-2">
                      {airport.dropoffInfo}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="p-4 pt-0 border-t border-luxury-border/60 mt-3 flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => handleToggleActive(airport)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                  airport.is_active !== false
                    ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/50'
                    : 'bg-zinc-900 text-zinc-500 border-zinc-800'
                }`}
              >
                {airport.is_active !== false ? (
                  <>
                    <Eye className="w-3 h-3" /> Active Hub
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3 h-3" /> Inactive
                  </>
                )}
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleOpenEdit(airport)}
                  className="p-1.5 rounded-lg bg-luxury-card text-luxury-textSecondary hover:text-luxury-gold transition-colors"
                  title="Edit Airport"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(airport)}
                  className="p-1.5 rounded-lg bg-luxury-card text-luxury-textSecondary hover:text-red-400 transition-colors"
                  title="Delete Airport"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Create / Edit */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="bg-luxury-surface border border-luxury-border rounded-2xl w-full max-w-xl my-8 overflow-hidden shadow-2xl animate-scale-up">
            <div className="p-5 border-b border-luxury-border flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-luxury-textPrimary">
                {editingAirport ? `Edit Airport: ${editingAirport.code} (${editingAirport.name})` : 'Add Supported Airport'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-luxury-textSecondary hover:text-luxury-textPrimary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    IATA Airport Code (3 Letters)
                  </label>
                  <input
                    type="text"
                    maxLength={4}
                    required
                    value={formData.code}
                    onChange={(e) => setFormData(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                    placeholder="e.g. MDT"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold font-mono uppercase"
                  />
                </div>

                <div>
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Hub Type
                  </label>
                  <input
                    type="text"
                    value={formData.hubType}
                    onChange={(e) => setFormData(prev => ({ ...prev, hubType: e.target.value }))}
                    placeholder="e.g. Commercial & Private FBO"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Airport Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Harrisburg International Airport"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Location (City & State)
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                    placeholder="Harrisburg, PA"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Airport Image URL
                  </label>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                    placeholder="/images/custom/service-airport.webp"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Service Description & Coverage Scope
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formData.serviceDetails}
                    onChange={(e) => setFormData(prev => ({ ...prev, serviceDetails: e.target.value }))}
                    placeholder="Direct executive ground transfers to this airport from Pennsylvania and Mid-Atlantic corridors."
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Arrival Pickup Instructions
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={formData.pickupInfo}
                    onChange={(e) => setFormData(prev => ({ ...prev, pickupInfo: e.target.value }))}
                    placeholder="Curbside or inside baggage claim meet and greet with digital name placard."
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Departure Drop-Off Instructions
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={formData.dropoffInfo}
                    onChange={(e) => setFormData(prev => ({ ...prev, dropoffInfo: e.target.value }))}
                    placeholder="Direct unloading at ticketing entrance adjacent to airline check-in gates."
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="sm:col-span-2 flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="is_active_airport"
                    checked={formData.is_active}
                    onChange={(e) => setFormData(prev => ({ ...prev, is_active: e.target.checked }))}
                    className="rounded border-luxury-border text-luxury-gold focus:ring-luxury-gold"
                  />
                  <label htmlFor="is_active_airport" className="text-luxury-textPrimary font-medium cursor-pointer">
                    Airport is confirmed and active for bookings
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-luxury-border flex items-center justify-end gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  loading={saving}
                >
                  {editingAirport ? 'Save Updates' : 'Add Airport'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminAirportsPage;
