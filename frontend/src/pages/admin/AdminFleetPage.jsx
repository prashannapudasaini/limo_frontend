import React, { useState, useEffect } from 'react';
import {
  Car, Users, Briefcase, Plus, Edit3, Trash2,
  CheckCircle, RefreshCw, X, Star, Eye, EyeOff, Image as ImageIcon
} from 'lucide-react';
import Button from '../../components/common/Button';
import { getFleet, createFleetVehicle, updateFleetVehicle, deleteFleetVehicle } from '../../services/api';

const AdminFleetPage = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null);

  const [formData, setFormData] = useState({
    name: '2025 Lincoln Navigator L',
    subtitle: 'Black Luxury SUV',
    category: 'SUV',
    passengers: 6,
    luggage: 6,
    base_rate: '375',
    hourly_rate: '125',
    price_display: '$125/hr (3-Hour Minimum)',
    image: '/images/custom/fleet-suv.webp',
    gallery: '/images/custom/fleet-suv.webp',
    description: 'Spacious black 2025 Lincoln Navigator L offering luxurious comfort for groups up to 6 passengers.',
    features: 'Extended wheelbase\nSecond-row heated & ventilated captain chairs\nPanoramic glass roof with power privacy blinds\nIntelligent all-wheel drive\nBespoke ambient interior illumination',
    featured: false,
    is_active: true
  });

  const loadVehicles = async () => {
    setLoading(true);
    try {
      const data = await getFleet();
      setVehicles(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error loading fleet:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  const showToast = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3500);
  };

  const handleOpenCreate = () => {
    setEditingVehicle(null);
    setFormData({
      name: '2025 Lincoln Navigator L',
      subtitle: 'Black Luxury SUV',
      category: 'SUV',
      passengers: 6,
      luggage: 6,
      base_rate: '375',
      hourly_rate: '125',
      price_display: '$125/hr (3-Hour Minimum)',
      image: '/images/custom/fleet-suv.webp',
      gallery: '/images/custom/fleet-suv.webp',
      description: 'Spacious black 2025 Lincoln Navigator L offering luxurious comfort for groups up to 6 passengers.',
      features: 'Extended wheelbase\nSecond-row heated & ventilated captain chairs\nPanoramic glass roof with power privacy blinds\nIntelligent all-wheel drive\nBespoke ambient interior illumination',
      featured: false,
      is_active: true
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (v) => {
    setEditingVehicle(v);
    setFormData({
      name: v.name || '2025 Lincoln Navigator L',
      subtitle: v.subtitle || 'Black Luxury SUV',
      category: v.category || 'SUV',
      passengers: v.passengers ?? 6,
      luggage: v.luggage ?? 6,
      base_rate: v.base_rate !== undefined ? String(v.base_rate) : '375',
      hourly_rate: v.hourly_rate !== undefined ? String(v.hourly_rate) : '125',
      price_display: v.price_display || '$125/hr (3-Hour Minimum)',
      image: v.image || '/images/custom/fleet-suv.webp',
      gallery: Array.isArray(v.gallery) ? v.gallery.join('\n') : (v.image || ''),
      description: v.description || 'Spacious black 2025 Lincoln Navigator L offering luxurious comfort for groups up to 6 passengers.',
      features: Array.isArray(v.features) ? v.features.join('\n') : 'Extended wheelbase\nSecond-row heated & ventilated captain chairs\nPanoramic glass roof with power privacy blinds\nIntelligent all-wheel drive\nBespoke ambient interior illumination',
      featured: Boolean(v.featured),
      is_active: v.is_active !== false
    });
    setModalOpen(true);
  };

  const handleToggleActive = async (v) => {
    try {
      const updated = await updateFleetVehicle(v.id, { is_active: !v.is_active });
      setVehicles(prev => prev.map(item => (item.id === v.id ? updated : item)));
      showToast(`Updated status for "${v.name}"`);
    } catch (err) {
      console.error('Error toggling vehicle active:', err);
    }
  };

  const handleDelete = async (v) => {
    if (window.confirm(`Are you sure you want to remove "${v.name}" from the active fleet catalog?`)) {
      try {
        await deleteFleetVehicle(v.id);
        setVehicles(prev => prev.filter(item => item.id !== v.id));
        showToast(`Vehicle "${v.name}" removed.`);
      } catch (err) {
        console.error('Delete error:', err);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const featuresArr = formData.features
        .split('\n')
        .map(f => f.trim())
        .filter(Boolean);

      const galleryArr = formData.gallery
        .split('\n')
        .map(g => g.trim())
        .filter(Boolean);

      const payload = {
        name: formData.name,
        subtitle: formData.subtitle,
        category: formData.category,
        passengers: parseInt(formData.passengers, 10) || 1,
        luggage: parseInt(formData.luggage, 10) || 0,
        base_rate: formData.base_rate ? parseFloat(formData.base_rate) : null,
        hourly_rate: formData.hourly_rate ? parseFloat(formData.hourly_rate) : null,
        price_display: formData.price_display,
        image: formData.image,
        gallery: galleryArr.length ? galleryArr : [formData.image],
        description: formData.description,
        features: featuresArr,
        featured: formData.featured,
        is_active: formData.is_active
      };

      if (editingVehicle) {
        const updated = await updateFleetVehicle(editingVehicle.id, payload);
        setVehicles(prev => prev.map(item => (item.id === updated.id ? updated : item)));
        showToast(`Saved updates for "${updated.name}"`);
      } else {
        const created = await createFleetVehicle(payload);
        setVehicles(prev => [...prev, created]);
        showToast(`Added new vehicle "${created.name}"`);
      }
      setModalOpen(false);
    } catch (err) {
      console.error('Save error:', err);
      alert('Failed to save fleet vehicle.');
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
            Automotive Catalog
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal text-luxury-textPrimary">
            Fleet Management
          </h1>
          <p className="text-xs text-luxury-textSecondary mt-1">
            Manage your luxury SUV fleet displayed across the website.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={loadVehicles}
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
            <Plus className="w-3.5 h-3.5 mr-1.5" /> Add Vehicle
          </Button>
        </div>
      </div>

      {/* Vehicles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {vehicles.map((v) => (
          <div
            key={v.id}
            className={`bg-luxury-surface border rounded-2xl overflow-hidden shadow-luxury transition-all flex flex-col justify-between ${
              v.is_active !== false ? 'border-luxury-border' : 'border-luxury-border/40 opacity-70'
            }`}
          >
            <div>
              {/* Photo */}
              <div className="relative aspect-video w-full bg-black overflow-hidden">
                <img
                  src={v.image || '/images/custom/fleet-suv.webp'}
                  alt={v.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2 flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono tracking-wider uppercase bg-black/80 backdrop-blur-md text-luxury-gold border border-luxury-gold/30">
                    {v.category}
                  </span>
                  {v.featured && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono tracking-wider uppercase bg-luxury-gold text-luxury-bg font-bold flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" /> Featured
                    </span>
                  )}
                </div>
              </div>

              {/* Body */}
              <div className="p-4 space-y-3">
                <div>
                  <h3 className="font-serif text-base font-bold text-luxury-textPrimary">
                    {v.name}
                  </h3>
                  <div className="text-xs text-luxury-gold/90 font-medium">
                    {v.subtitle || v.make_model}
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-luxury-textSecondary py-2 border-y border-luxury-border/60">
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-luxury-gold" />
                    <span>{v.passengers} Passengers</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-luxury-gold" />
                    <span>{v.luggage} Luggage</span>
                  </div>
                </div>

                <div className="text-xs font-mono text-luxury-textPrimary">
                  {v.price_display || (v.hourly_rate ? `$${v.hourly_rate}/hr` : 'Custom quote')}
                </div>

                <p className="text-xs text-luxury-textMuted line-clamp-2">
                  {v.description}
                </p>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="p-4 pt-0 border-t border-luxury-border/60 mt-2 flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => handleToggleActive(v)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                  v.is_active !== false
                    ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/50'
                    : 'bg-zinc-900 text-zinc-500 border-zinc-800'
                }`}
              >
                {v.is_active !== false ? (
                  <>
                    <Eye className="w-3 h-3" /> Active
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
                  onClick={() => handleOpenEdit(v)}
                  className="p-1.5 rounded-lg bg-luxury-card text-luxury-textSecondary hover:text-luxury-gold transition-colors"
                  title="Edit Vehicle"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(v)}
                  className="p-1.5 rounded-lg bg-luxury-card text-luxury-textSecondary hover:red-400 transition-colors"
                  title="Delete Vehicle"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="bg-luxury-surface border border-luxury-border rounded-2xl w-full max-w-xl my-8 overflow-hidden shadow-2xl animate-scale-up">
            <div className="p-5 border-b border-luxury-border flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-luxury-textPrimary">
                {editingVehicle ? `Edit Vehicle: ${editingVehicle.name}` : 'Add New Fleet Vehicle'}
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
                    Vehicle Display Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. 2025 Lincoln Navigator L"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div>
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Subtitle / Representative Models
                  </label>
                  <input
                    type="text"
                    value={formData.subtitle}
                    onChange={(e) => setFormData(prev => ({ ...prev, subtitle: e.target.value }))}
                    placeholder="e.g. Black Luxury SUV"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div>
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  >
                    <option value="SUV">Luxury SUV</option>
                    <option value="Stretch Limousine">Stretch Limousine</option>
                  </select>
                </div>

                <div>
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Display Price String
                  </label>
                  <input
                    type="text"
                    value={formData.price_display}
                    onChange={(e) => setFormData(prev => ({ ...prev, price_display: e.target.value }))}
                    placeholder="$125/hr (3-Hour Minimum)"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div>
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Passenger Capacity
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="30"
                    required
                    value={formData.passengers}
                    onChange={(e) => setFormData(prev => ({ ...prev, passengers: e.target.value }))}
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div>
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Luggage Capacity
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="30"
                    required
                    value={formData.luggage}
                    onChange={(e) => setFormData(prev => ({ ...prev, luggage: e.target.value }))}
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Featured Image URL
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.image}
                    onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                    placeholder="/images/custom/fleet-suv.webp"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus-border-luxury-gold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Vehicle Description
                  </label>
                  <textarea
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe vehicle cabin luxury, seating comfort, and ride smoothness."
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Features List (One feature per line)
                  </label>
                  <textarea
                    rows={4}
                    value={formData.features}
                    onChange={(e) => setFormData(prev => ({ ...prev, features: e.target.value }))}
                    placeholder="Extended wheelbase\nSecond-row heated & ventilated captain chairs\nPanoramic glass roof with power privacy blinds"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus-border-luxury-gold font-mono"
                  />
                </div>

                <div className="sm:col-span-2 flex items-center gap-6 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.featured}
                      onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
                      className="rounded border-luxury-border text-luxury-gold focus:ring-luxury-gold"
                    />
                    <span className="text-luxury-textPrimary font-medium">Highlight as Featured Vehicle</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.is_active}
                      onChange={(e) => setFormData(prev => ({ ...prev, is_active: e.target.checked }))}
                      className="rounded border-luxury-border text-luxury-gold focus:ring-luxury-gold"
                    />
                    <span className="text-luxury-textPrimary font-medium">Active in Fleet</span>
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
                  {editingVehicle ? 'Save Updates' : 'Add Vehicle'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminFleetPage;