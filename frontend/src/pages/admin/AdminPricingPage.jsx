import React, { useState, useEffect } from 'react';
import { 
  DollarSign, Plus, Edit3, Trash2, Eye, EyeOff, 
  CheckCircle, RefreshCw, X, ShieldAlert, AlertCircle
} from 'lucide-react';
import Button from '../../components/common/Button';
import { getPricing, createPricing, updatePricing, deletePricing } from '../../services/api';

const AdminPricingPage = () => {
  const [pricingList, setPricingList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    item_type: 'vehicle',
    base_rate: '',
    hourly_rate: '',
    minimum_hours: '3',
    display_text: '',
    custom_quote_note: '',
    is_visible: true
  });

  const loadPricingData = async () => {
    setLoading(true);
    try {
      const data = await getPricing();
      setPricingList(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error fetching pricing:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPricingData();
  }, []);

  const showToast = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3500);
  };

  const handleOpenCreate = () => {
    setEditingItem(null);
    setFormData({
      title: '',
      item_type: 'vehicle',
      base_rate: '195',
      hourly_rate: '115',
      minimum_hours: '3',
      display_text: '$115/hr or starting from $195',
      custom_quote_note: 'Includes professional chauffeur, fuel, and standard tolls.',
      is_visible: true
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title || '',
      item_type: item.item_type || 'vehicle',
      base_rate: item.base_rate !== null ? String(item.base_rate) : '',
      hourly_rate: item.hourly_rate !== null ? String(item.hourly_rate) : '',
      minimum_hours: item.minimum_hours !== null ? String(item.minimum_hours) : '',
      display_text: item.display_text || '',
      custom_quote_note: item.custom_quote_note || '',
      is_visible: item.is_visible !== false
    });
    setModalOpen(true);
  };

  const handleToggleVisibility = async (item) => {
    try {
      const updated = await updatePricing(item.id, { is_visible: !item.is_visible });
      setPricingList(prev => prev.map(p => (p.id === item.id ? updated : p)));
      showToast(`Updated visibility for ${item.title}`);
    } catch (err) {
      console.error('Visibility update error:', err);
    }
  };

  const handleDelete = async (item) => {
    if (window.confirm(`Are you sure you want to delete the price schedule for "${item.title}"?`)) {
      try {
        await deletePricing(item.id);
        setPricingList(prev => prev.filter(p => p.id !== item.id));
        showToast(`Deleted ${item.title}`);
      } catch (err) {
        console.error('Delete error:', err);
      }
    }
  };

  const handleSubmitModal = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...formData,
        base_rate: formData.base_rate ? parseFloat(formData.base_rate) : null,
        hourly_rate: formData.hourly_rate ? parseFloat(formData.hourly_rate) : null,
        minimum_hours: formData.minimum_hours ? parseInt(formData.minimum_hours) : null
      };

      if (editingItem) {
        const updated = await updatePricing(editingItem.id, payload);
        setPricingList(prev => prev.map(p => (p.id === updated.id ? updated : p)));
        showToast(`Saved updates for "${updated.title}"`);
      } else {
        const created = await createPricing(payload);
        setPricingList(prev => [...prev, created]);
        showToast(`Created new price rule "${created.title}"`);
      }
      setModalOpen(false);
    } catch (err) {
      console.error('Save error:', err);
      alert('Failed to save price rule.');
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
            Commercial Rates & Transparency
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal text-luxury-textPrimary">
            Website Pricing Management
          </h1>
          <p className="text-xs text-luxury-textSecondary mt-1">
            Configure publicly displayed starting rates, hourly minimums, and custom quotation notes.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={loadPricingData}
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
            <Plus className="w-3.5 h-3.5 mr-1.5" /> Add Price Rule
          </Button>
        </div>
      </div>

      {/* Explicit Architecture Scope Notice */}
      <div className="bg-luxury-card border border-luxury-gold/30 rounded-2xl p-4 flex items-start gap-3 text-xs text-luxury-textSecondary">
        <ShieldAlert className="w-5 h-5 text-luxury-gold shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-luxury-textPrimary block">
            Manual Pricing Display Architecture Notice:
          </span>
          <p className="text-luxury-textMuted mt-0.5 leading-relaxed">
            All prices managed here are exclusively for public website guidance and customer clarity. Everest Executive Limousine operates as a personalized quotation request system. There is <strong>no automated distance fare calculation or direct credit card processing</strong>.
          </p>
        </div>
      </div>

      {/* Pricing Data Table */}
      <div className="bg-luxury-surface border border-luxury-border rounded-2xl overflow-hidden shadow-luxury">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-luxury-card/80 border-b border-luxury-border text-luxury-textSecondary uppercase tracking-wider font-semibold">
                <th className="py-3.5 px-4">Service / Vehicle Title</th>
                <th className="py-3.5 px-4">Type</th>
                <th className="py-3.5 px-4">Base Starting Rate</th>
                <th className="py-3.5 px-4">Hourly Rate</th>
                <th className="py-3.5 px-4">Min. Hours</th>
                <th className="py-3.5 px-4">Display Label</th>
                <th className="py-3.5 px-4">Visibility</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-border/60">
              {pricingList.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-luxury-textMuted">
                    No pricing rules configured.
                  </td>
                </tr>
              ) : (
                pricingList.map((item) => (
                  <tr key={item.id} className="hover:bg-luxury-card/40 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-luxury-textPrimary">{item.title}</div>
                      {item.custom_quote_note && (
                        <div className="text-[11px] text-luxury-textMuted mt-0.5 max-w-xs truncate" title={item.custom_quote_note}>
                          Note: {item.custom_quote_note}
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-luxury-card border border-luxury-border text-luxury-gold">
                        {item.item_type}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-medium text-luxury-textPrimary">
                      {item.base_rate ? `$${item.base_rate.toFixed(2)}` : 'Custom'}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-medium text-luxury-textPrimary">
                      {item.hourly_rate ? `$${item.hourly_rate.toFixed(2)}/hr` : '—'}
                    </td>
                    <td className="py-3.5 px-4 text-luxury-textSecondary">
                      {item.minimum_hours ? `${item.minimum_hours} Hours` : 'None'}
                    </td>
                    <td className="py-3.5 px-4 max-w-[200px]">
                      <span className="text-luxury-textSecondary truncate block" title={item.display_text}>
                        {item.display_text || 'Contact for quote'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => handleToggleVisibility(item)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                          item.is_visible !== false
                            ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/50 hover:bg-emerald-950/60'
                            : 'bg-zinc-900 text-zinc-500 border-zinc-800 hover:bg-zinc-850'
                        }`}
                      >
                        {item.is_visible !== false ? (
                          <>
                            <Eye className="w-3 h-3" /> Visible
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3 h-3" /> Hidden
                          </>
                        )}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(item)}
                          className="p-1.5 rounded-lg bg-luxury-card text-luxury-textSecondary hover:text-luxury-gold transition-colors"
                          title="Edit Pricing"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          className="p-1.5 rounded-lg bg-luxury-card text-luxury-textSecondary hover:text-red-400 transition-colors"
                          title="Delete Pricing Rule"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Create / Edit */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-luxury-surface border border-luxury-border rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-scale-up">
            <div className="p-5 border-b border-luxury-border flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-luxury-textPrimary">
                {editingItem ? 'Edit Price Schedule' : 'Create New Price Schedule'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-luxury-textSecondary hover:text-luxury-textPrimary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitModal} className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Rule Title / Vehicle / Service Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g. Executive Luxury Sedan"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div>
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Classification Type
                  </label>
                  <select
                    value={formData.item_type}
                    onChange={(e) => setFormData(prev => ({ ...prev, item_type: e.target.value }))}
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  >
                    <option value="vehicle">Fleet Vehicle</option>
                    <option value="service">Core Service</option>
                    <option value="airport">Airport Transfer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Hourly Minimum (Hours)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.minimum_hours}
                    onChange={(e) => setFormData(prev => ({ ...prev, minimum_hours: e.target.value }))}
                    placeholder="e.g. 3"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div>
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Starting Base Rate ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.base_rate}
                    onChange={(e) => setFormData(prev => ({ ...prev, base_rate: e.target.value }))}
                    placeholder="195.00"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div>
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Hourly Charter Rate ($/hr)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.hourly_rate}
                    onChange={(e) => setFormData(prev => ({ ...prev, hourly_rate: e.target.value }))}
                    placeholder="115.00"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Display String (Shown on Frontend Card)
                  </label>
                  <input
                    type="text"
                    value={formData.display_text}
                    onChange={(e) => setFormData(prev => ({ ...prev, display_text: e.target.value }))}
                    placeholder="e.g. $115/hr or starting from $195"
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Custom Quote Note / Disclaimer
                  </label>
                  <textarea
                    rows={2}
                    value={formData.custom_quote_note}
                    onChange={(e) => setFormData(prev => ({ ...prev, custom_quote_note: e.target.value }))}
                    placeholder="e.g. Includes fuel, taxes, and standard highway tolls."
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="sm:col-span-2 flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="is_visible"
                    checked={formData.is_visible}
                    onChange={(e) => setFormData(prev => ({ ...prev, is_visible: e.target.checked }))}
                    className="rounded border-luxury-border text-luxury-gold focus:ring-luxury-gold"
                  />
                  <label htmlFor="is_visible" className="text-luxury-textPrimary font-medium cursor-pointer">
                    Display this price guidance publicly on the website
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
                  {editingItem ? 'Save Updates' : 'Create Price Rule'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPricingPage;

