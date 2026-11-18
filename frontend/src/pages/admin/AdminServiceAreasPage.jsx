import React, { useState, useEffect } from 'react';
import { 
  MapPin, Plus, Edit3, Trash2, CheckCircle, RefreshCw, 
  X, Plane, Building2, Check, AlertCircle 
} from 'lucide-react';
import Button from '../../components/common/Button';
import { getServiceAreas, createServiceArea, updateServiceArea, deleteServiceArea } from '../../services/api';

const AdminServiceAreasPage = () => {
  const [areas, setAreas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingArea, setEditingArea] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null);

  const [formData, setFormData] = useState({
    state: '',
    status: 'Confirmed Service Corridor',
    description: '',
    cities: '',
    airports: '',
    is_active: true
  });

  const loadAreas = async () => {
    setLoading(true);
    try {
      const data = await getServiceAreas();
      setAreas(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load service areas:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAreas();
  }, []);

  const showToast = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3500);
  };

  const handleOpenCreate = () => {
    setEditingArea(null);
    setFormData({
      state: '',
      status: 'Confirmed Service Corridor',
      description: '',
      cities: '',
      airports: '',
      is_active: true
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (area) => {
    setEditingArea(area);
    setFormData({
      state: area.state || '',
      status: area.status || 'Active Region',
      description: area.description || '',
      cities: Array.isArray(area.cities) ? area.cities.join('\n') : '',
      airports: Array.isArray(area.airports) ? area.airports.join('\n') : '',
      is_active: area.is_active !== false
    });
    setModalOpen(true);
  };

  const handleToggleActive = async (area) => {
    try {
      const updated = await updateServiceArea(area.id, { is_active: !area.is_active });
      setAreas(prev => prev.map(a => (a.id === area.id ? updated : a)));
      showToast(`Updated status for ${area.state}`);
    } catch (err) {
      console.error('Toggle error:', err);
    }
  };

  const handleDelete = async (area) => {
    if (window.confirm(`Are you sure you want to delete service territory "${area.state}"?`)) {
      try {
        await deleteServiceArea(area.id);
        setAreas(prev => prev.filter(a => a.id !== area.id));
        showToast(`Deleted ${area.state}`);
      } catch (err) {
        console.error('Delete error:', err);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const citiesList = formData.cities
        .split('\n')
        .map(c => c.trim())
        .filter(Boolean);

      const airportsList = formData.airports
        .split('\n')
        .map(a => a.trim())
        .filter(Boolean);

      const payload = {
        state: formData.state,
        status: formData.status,
        description: formData.description,
        cities: citiesList,
        airports: airportsList,
        is_active: formData.is_active
      };

      if (editingArea) {
        const updated = await updateServiceArea(editingArea.id, payload);
        setAreas(prev => prev.map(a => (a.id === updated.id ? updated : a)));
        showToast(`Saved updates for ${updated.state}`);
      } else {
        const created = await createServiceArea(payload);
        setAreas(prev => [...prev, created]);
        showToast(`Added new territory: ${created.state}`);
      }
      setModalOpen(false);
    } catch (err) {
      console.error('Save error:', err);
      alert('Failed to save service area.');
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
            Regional Coverage Management
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal text-luxury-textPrimary">
            Service Areas & Territories
          </h1>
          <p className="text-xs text-luxury-textSecondary mt-1">
            Manage confirmed operational states, served cities, and regional airport hubs.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={loadAreas}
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
            <Plus className="w-3.5 h-3.5 mr-1.5" /> Add Region
          </Button>
        </div>
      </div>

      {/* Territories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {areas.map((area) => (
          <div
            key={area.id}
            className={`bg-luxury-surface border rounded-2xl p-6 shadow-luxury transition-all flex flex-col justify-between ${
              area.is_active !== false ? 'border-luxury-border' : 'border-luxury-border/40 opacity-75'
            }`}
          >
            <div className="space-y-4">
              {/* Card Header */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 rounded-lg bg-luxury-card border border-luxury-gold/30 text-luxury-gold">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <h2 className="font-serif text-xl font-bold text-luxury-textPrimary">
                      {area.state}
                    </h2>
                  </div>
                  <span className="inline-block mt-2 px-2.5 py-0.5 rounded text-[10px] font-mono tracking-wider uppercase bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/30">
                    {area.status}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleToggleActive(area)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                      area.is_active !== false
                        ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/50'
                        : 'bg-zinc-900 text-zinc-500 border-zinc-800'
                    }`}
                  >
                    {area.is_active !== false ? 'Active' : 'Inactive'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(area)}
                    className="p-1.5 rounded-lg bg-luxury-card text-luxury-textSecondary hover:text-luxury-gold transition-colors"
                    title="Edit Territory"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(area)}
                    className="p-1.5 rounded-lg bg-luxury-card text-luxury-textSecondary hover:text-red-400 transition-colors"
                    title="Delete Territory"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-luxury-textSecondary leading-relaxed">
                {area.description}
              </p>

              {/* Confirmed Cities */}
              {Array.isArray(area.cities) && area.cities.length > 0 && (
                <div className="pt-3 border-t border-luxury-border/60 space-y-1.5">
                  <span className="text-[11px] uppercase tracking-wider text-luxury-gold font-semibold flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" /> Confirmed Key Cities & Corridors:
                  </span>
                  <ul className="text-xs text-luxury-textSecondary space-y-1 pl-1">
                    {area.cities.map((city, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-luxury-gold mt-1">&bull;</span>
                        <span>{city}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Airports */}
              {Array.isArray(area.airports) && area.airports.length > 0 && (
                <div className="pt-2 flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] text-luxury-textMuted flex items-center gap-1">
                    <Plane className="w-3 h-3 text-luxury-gold" /> Airports:
                  </span>
                  {area.airports.map((ap, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-mono bg-luxury-card border border-luxury-border text-luxury-textPrimary">
                      {ap}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal Create / Edit */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-luxury-surface border border-luxury-border rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-scale-up">
            <div className="p-5 border-b border-luxury-border flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-luxury-textPrimary">
                {editingArea ? `Edit Territory: ${editingArea.state}` : 'Add New Service Region'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-luxury-textSecondary hover:text-luxury-textPrimary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    State / Region Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.state}
                    onChange={(e) => setFormData(prev => ({ ...prev, state: e.target.value }))}
                    placeholder="e.g. Pennsylvania"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div>
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Status Label
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.status}
                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                    placeholder="e.g. Primary Operations Base"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Territory Overview & Coverage Description
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe dispatch operations and service corridors in this territory."
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Confirmed Cities & Corridors (One per line)
                  </label>
                  <textarea
                    rows={4}
                    value={formData.cities}
                    onChange={(e) => setFormData(prev => ({ ...prev, cities: e.target.value }))}
                    placeholder="Harrisburg (State Capitol & Central PA Operations)&#10;Hershey (The Hotel Hershey & Medical Center)"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold font-mono"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Airport Connections (One per line)
                  </label>
                  <input
                    type="text"
                    value={formData.airports}
                    onChange={(e) => setFormData(prev => ({ ...prev, airports: e.target.value }))}
                    placeholder="MDT (Harrisburg), PHL (Philadelphia)"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold font-mono"
                  />
                </div>

                <div className="sm:col-span-2 flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="is_active_area"
                    checked={formData.is_active}
                    onChange={(e) => setFormData(prev => ({ ...prev, is_active: e.target.checked }))}
                    className="rounded border-luxury-border text-luxury-gold focus:ring-luxury-gold"
                  />
                  <label htmlFor="is_active_area" className="text-luxury-textPrimary font-medium cursor-pointer">
                    Territory is currently active and open for quote requests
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
                  {editingArea ? 'Save Updates' : 'Add Territory'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminServiceAreasPage;

