import React, { useState, useEffect } from 'react';
import { 
  Briefcase, Plus, Edit3, Trash2, CheckCircle, 
  RefreshCw, X, Star, Eye, EyeOff, Check, Image as ImageIcon
} from 'lucide-react';
import Button from '../../components/common/Button';
import { getServices, createService, updateService, deleteService } from '../../services/api';

const AdminServicesPage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Executive',
    serviceParam: '',
    price_display: 'Starting from $195',
    hourly_rate: '115',
    image: '/images/custom/service-corporate.webp',
    description: '',
    benefits: '',
    featured: false,
    is_active: true
  });

  const loadServices = async () => {
    setLoading(true);
    try {
      const data = await getServices();
      setServices(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error fetching services:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const showToast = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3500);
  };

  const handleOpenCreate = () => {
    setEditingService(null);
    setFormData({
      title: '',
      category: 'Executive',
      serviceParam: '',
      price_display: 'Starting from $195',
      hourly_rate: '115',
      image: '/images/custom/service-corporate.webp',
      description: '',
      benefits: 'Curbside or baggage claim meet and greet\nFlight schedule tracking\nDedicated luggage handling',
      featured: false,
      is_active: true
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (svc) => {
    setEditingService(svc);
    setFormData({
      title: svc.title || '',
      category: svc.category || 'Executive',
      serviceParam: svc.serviceParam || svc.title || '',
      price_display: svc.price_display || '',
      hourly_rate: svc.hourly_rate !== undefined ? String(svc.hourly_rate) : '',
      image: svc.image || '',
      description: svc.description || '',
      benefits: Array.isArray(svc.benefits) ? svc.benefits.join('\n') : '',
      featured: Boolean(svc.featured),
      is_active: svc.is_active !== false
    });
    setModalOpen(true);
  };

  const handleToggleActive = async (svc) => {
    try {
      const updated = await updateService(svc.id, { is_active: !svc.is_active });
      setServices(prev => prev.map(s => (s.id === svc.id ? updated : s)));
      showToast(`Updated status for "${svc.title}"`);
    } catch (err) {
      console.error('Toggle error:', err);
    }
  };

  const handleDelete = async (svc) => {
    if (window.confirm(`Are you sure you want to delete service "${svc.title}"?`)) {
      try {
        await deleteService(svc.id);
        setServices(prev => prev.filter(s => s.id !== svc.id));
        showToast(`Deleted service "${svc.title}"`);
      } catch (err) {
        console.error('Delete error:', err);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const benefitsArr = formData.benefits
        .split('\n')
        .map(b => b.trim())
        .filter(Boolean);

      const payload = {
        title: formData.title,
        category: formData.category,
        serviceParam: formData.serviceParam || formData.title,
        price_display: formData.price_display,
        hourly_rate: formData.hourly_rate ? parseFloat(formData.hourly_rate) : null,
        image: formData.image,
        description: formData.description,
        benefits: benefitsArr,
        featured: formData.featured,
        is_active: formData.is_active
      };

      if (editingService) {
        const updated = await updateService(editingService.id, payload);
        setServices(prev => prev.map(s => (s.id === updated.id ? updated : s)));
        showToast(`Saved updates for "${updated.title}"`);
      } else {
        const created = await createService(payload);
        setServices(prev => [...prev, created]);
        showToast(`Added service "${created.title}"`);
      }
      setModalOpen(false);
    } catch (err) {
      console.error('Save error:', err);
      alert('Failed to save service.');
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
            Service Portfolio
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal text-luxury-textPrimary">
            Transportation Services Management
          </h1>
          <p className="text-xs text-luxury-textSecondary mt-1">
            Manage all 7 executive ground transportation solutions, descriptions, benefits, and price guidance.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={loadServices}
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
            <Plus className="w-3.5 h-3.5 mr-1.5" /> Add Service
          </Button>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((svc) => (
          <div
            key={svc.id}
            className={`bg-luxury-surface border rounded-2xl overflow-hidden shadow-luxury transition-all flex flex-col justify-between group ${
              svc.is_active !== false ? 'border-luxury-border' : 'border-luxury-border/40 opacity-70'
            }`}
          >
            <div>
              {/* Photo */}
              <div className="relative aspect-video w-full bg-black overflow-hidden">
                <img
                  src={svc.image || '/images/custom/service-corporate.webp'}
                  alt={svc.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2 flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono tracking-wider uppercase bg-black/80 backdrop-blur-md text-luxury-gold border border-luxury-gold/30">
                    {svc.category}
                  </span>
                  {svc.featured && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono tracking-wider uppercase bg-luxury-gold text-luxury-bg font-bold flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" /> Featured
                    </span>
                  )}
                </div>
              </div>

              {/* Body */}
              <div className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-lg font-bold text-luxury-textPrimary">
                    {svc.title}
                  </h3>
                  <span className="text-xs font-mono font-medium text-luxury-gold whitespace-nowrap">
                    {svc.price_display}
                  </span>
                </div>

                <p className="text-xs text-luxury-textSecondary leading-relaxed line-clamp-3">
                  {svc.description}
                </p>

                {/* Key Benefits */}
                {Array.isArray(svc.benefits) && svc.benefits.length > 0 && (
                  <div className="pt-2 border-t border-luxury-border/60 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-luxury-textMuted font-semibold">
                      Key Inclusions:
                    </span>
                    <ul className="text-xs text-luxury-textSecondary space-y-1">
                      {svc.benefits.slice(0, 3).map((b, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <Check className="w-3 h-3 text-luxury-gold shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Actions Footer */}
            <div className="p-4 pt-0 border-t border-luxury-border/60 mt-3 flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => handleToggleActive(svc)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                  svc.is_active !== false
                    ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/50'
                    : 'bg-zinc-900 text-zinc-500 border-zinc-800'
                }`}
              >
                {svc.is_active !== false ? (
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
                  onClick={() => handleOpenEdit(svc)}
                  className="p-1.5 rounded-lg bg-luxury-card text-luxury-textSecondary hover:text-luxury-gold transition-colors"
                  title="Edit Service"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(svc)}
                  className="p-1.5 rounded-lg bg-luxury-card text-luxury-textSecondary hover:text-red-400 transition-colors"
                  title="Delete Service"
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
                {editingService ? `Edit Service: ${editingService.title}` : 'Add New Transportation Service'}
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
                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Service Title
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g. Airport Transfers"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div>
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Category Tag
                  </label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                    placeholder="Airport, Executive, Event, etc."
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div>
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Display Pricing Text
                  </label>
                  <input
                    type="text"
                    value={formData.price_display}
                    onChange={(e) => setFormData(prev => ({ ...prev, price_display: e.target.value }))}
                    placeholder="Starting from $195"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Service Photography URL
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.image}
                    onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                    placeholder="/images/custom/service-airport.webp"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Full Service Description
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Detailed explanation of the chauffeur service, passenger experience, and booking scope."
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Key Benefits / Inclusions (One per line)
                  </label>
                  <textarea
                    rows={4}
                    value={formData.benefits}
                    onChange={(e) => setFormData(prev => ({ ...prev, benefits: e.target.value }))}
                    placeholder="Curbside or inside baggage-claim meet and greet&#10;Complimentary 45-minute delay grace period&#10;FlightAware radar flight monitoring"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold font-mono"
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
                    <span className="text-luxury-textPrimary font-medium">Highlight on Homepage</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.is_active}
                      onChange={(e) => setFormData(prev => ({ ...prev, is_active: e.target.checked }))}
                      className="rounded border-luxury-border text-luxury-gold focus:ring-luxury-gold"
                    />
                    <span className="text-luxury-textPrimary font-medium">Active Service</span>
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
                  {editingService ? 'Save Updates' : 'Add Service'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminServicesPage;
