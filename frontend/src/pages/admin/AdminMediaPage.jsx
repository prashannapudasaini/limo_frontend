import React, { useState, useEffect } from 'react';
import { 
  Image as ImageIcon, Upload, Search, Filter, Trash2, 
  Edit3, Copy, Check, Eye, X, RefreshCw, AlertCircle
} from 'lucide-react';
import Button from '../../components/common/Button';
import { getMedia, uploadMedia, updateMedia, deleteMedia } from '../../services/api';

const CATEGORIES = [
  'All',
  'Homepage',
  'About Us',
  'Services',
  'Fleet',
  'Airport Transportation',
  'General Media'
];

const AdminMediaPage = () => {
  const [mediaList, setMediaList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  // Upload / Edit Modal
  const [modalMode, setModalMode] = useState(null); // 'upload' | 'edit' | 'preview'
  const [activeMedia, setActiveMedia] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    alt: '',
    category: 'General Media',
    url: '',
    name: ''
  });
  const [saving, setSaving] = useState(false);

  const loadMedia = async () => {
    setLoading(true);
    try {
      const params = {};
      if (selectedCategory !== 'All') params.category = selectedCategory;
      if (searchTerm.trim()) params.search = searchTerm.trim();
      const data = await getMedia(params);
      setMediaList(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load media:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMedia();
  }, [selectedCategory]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadMedia();
  };

  const handleCopyUrl = (item) => {
    navigator.clipboard.writeText(item.url);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleDelete = async (item) => {
    if (window.confirm(`Are you sure you want to delete "${item.title || item.name}" from the media library?`)) {
      try {
        await deleteMedia(item.id);
        setMediaList(prev => prev.filter(m => m.id !== item.id));
      } catch (err) {
        console.error('Delete failed:', err);
        alert('Could not delete media item.');
      }
    }
  };

  const openUploadModal = () => {
    setFormData({
      title: '',
      alt: '',
      category: selectedCategory === 'All' ? 'General Media' : selectedCategory,
      url: '',
      name: ''
    });
    setModalMode('upload');
  };

  const openEditModal = (item) => {
    setActiveMedia(item);
    setFormData({
      title: item.title || '',
      alt: item.alt || '',
      category: item.category || 'General Media',
      url: item.url || '',
      name: item.name || ''
    });
    setModalMode('edit');
  };

  const openPreviewModal = (item) => {
    setActiveMedia(item);
    setModalMode('preview');
  };

  const handleSaveModal = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (modalMode === 'upload') {
        const payload = {
          ...formData,
          name: formData.name || `photo-${Date.now()}.jpg`,
          size: '650 KB',
          format: 'JPG'
        };
        const created = await uploadMedia(payload);
        setMediaList(prev => [created, ...prev]);
      } else if (modalMode === 'edit' && activeMedia) {
        const updated = await updateMedia(activeMedia.id, formData);
        setMediaList(prev => prev.map(m => (m.id === updated.id ? updated : m)));
      }
      setModalMode(null);
    } catch (err) {
      console.error('Save error:', err);
      alert('Failed to save media metadata.');
    } finally {
      setSaving(false);
    }
  };

  // Support local file selection to data URL preview
  const handleLocalFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setFormData(prev => ({
        ...prev,
        url: event.target.result,
        name: file.name,
        title: prev.title || file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ")
      }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-luxury-border">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold block mb-1">
            Digital Asset Management
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal text-luxury-textPrimary">
            Centralized Media Library
          </h1>
          <p className="text-xs text-luxury-textSecondary mt-1">
            Manage high-resolution vehicle, service, and lifestyle photographs across all website pages.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={loadMedia}
            loading={loading}
            className="text-xs"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Refresh
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={openUploadModal}
            className="text-xs"
          >
            <Upload className="w-3.5 h-3.5 mr-1.5" /> Upload Media
          </Button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-luxury-surface border border-luxury-border rounded-xl p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 shadow-luxury">
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-luxury-textMuted absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by photo title, alt text, or file name..."
            className="w-full bg-luxury-card border border-luxury-border rounded-xl pl-10 pr-4 py-2 text-xs text-luxury-textPrimary placeholder-luxury-textMuted focus:outline-none focus:border-luxury-gold min-h-[40px]"
          />
        </form>

        {/* Categories Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-luxury-gold text-luxury-bg font-semibold'
                  : 'bg-luxury-card border border-luxury-border text-luxury-textSecondary hover:text-luxury-textPrimary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Media Gallery Grid */}
      {mediaList.length === 0 ? (
        <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-12 text-center text-xs text-luxury-textMuted shadow-luxury">
          No photographs found matching the selected criteria. Click "Upload Media" to add images.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {mediaList.map((item) => (
            <div
              key={item.id}
              className="bg-luxury-surface border border-luxury-border hover:border-luxury-gold/50 rounded-2xl overflow-hidden shadow-luxury transition-all flex flex-col justify-between group"
            >
              {/* Image Preview Box */}
              <div 
                className="relative aspect-video bg-black overflow-hidden cursor-pointer"
                onClick={() => openPreviewModal(item)}
              >
                <img
                  src={item.url}
                  alt={item.alt || item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = '/images/custom/hero-jet-limo.webp';
                  }}
                />
                <div className="absolute top-2 left-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono tracking-wider uppercase bg-black/75 backdrop-blur-md text-luxury-gold border border-luxury-gold/30">
                    {item.category}
                  </span>
                </div>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openPreviewModal(item);
                    }}
                    className="p-1.5 rounded-lg bg-black/80 text-white hover:text-luxury-gold"
                    title="Zoom View"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Meta details */}
              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-semibold text-luxury-textPrimary truncate" title={item.title}>
                    {item.title || item.name}
                  </h4>
                  <p className="text-[11px] text-luxury-textMuted line-clamp-1 mt-0.5" title={item.alt}>
                    Alt: {item.alt || "None"}
                  </p>
                </div>

                <div className="pt-3 border-t border-luxury-border/60 flex items-center justify-between text-[11px] text-luxury-textMuted">
                  <span className="font-mono">{item.size || '700 KB'}</span>
                  
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(item)}
                      className="p-1.5 rounded-lg bg-luxury-card text-luxury-textSecondary hover:text-luxury-gold transition-colors"
                      title="Copy Public URL"
                    >
                      {copiedId === item.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditModal(item)}
                      className="p-1.5 rounded-lg bg-luxury-card text-luxury-textSecondary hover:text-luxury-gold transition-colors"
                      title="Edit Metadata"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      className="p-1.5 rounded-lg bg-luxury-card text-luxury-textSecondary hover:text-red-400 transition-colors"
                      title="Delete Image"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload or Edit Modal */}
      {(modalMode === 'upload' || modalMode === 'edit') && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-luxury-surface border border-luxury-border rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-scale-up">
            <div className="p-5 border-b border-luxury-border flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-luxury-textPrimary">
                {modalMode === 'upload' ? 'Upload New Photograph' : 'Edit Photograph Details'}
              </h3>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="p-1 text-luxury-textSecondary hover:text-luxury-textPrimary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="p-6 space-y-4 text-xs">
              {/* Image Source */}
              <div>
                <label className="block text-luxury-textSecondary font-medium mb-1">
                  Image Path / URL
                </label>
                <input
                  type="text"
                  required
                  value={formData.url}
                  onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
                  placeholder="/images/custom/your-photo.jpg"
                  className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                />
              </div>

              {/* Local File Selector shortcut */}
              {modalMode === 'upload' && (
                <div className="p-3 rounded-xl bg-luxury-card border border-luxury-border/60">
                  <span className="text-[11px] text-luxury-textMuted block mb-1.5">
                    Or select a local file to upload:
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLocalFileSelect}
                    className="text-xs text-luxury-textSecondary file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-luxury-gold file:text-luxury-bg hover:file:opacity-90"
                  />
                </div>
              )}

              {/* Category */}
              <div>
                <label className="block text-luxury-textSecondary font-medium mb-1">
                  Target Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                >
                  {CATEGORIES.filter(c => c !== 'All').map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Title */}
              <div>
                <label className="block text-luxury-textSecondary font-medium mb-1">
                  Photograph Title
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g. Mercedes S-Class Executive Sedan"
                  className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                />
              </div>

              {/* Alt Text */}
              <div>
                <label className="block text-luxury-textSecondary font-medium mb-1">
                  Accessibility & SEO Alt Text
                </label>
                <input
                  type="text"
                  required
                  value={formData.alt}
                  onChange={(e) => setFormData(prev => ({ ...prev, alt: e.target.value }))}
                  placeholder="Descriptive alt text for screen readers and SEO"
                  className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                />
              </div>

              {/* Live Preview */}
              {formData.url && (
                <div className="aspect-video w-full rounded-xl overflow-hidden border border-luxury-border bg-black">
                  <img src={formData.url} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}

              <div className="pt-4 border-t border-luxury-border flex items-center justify-end gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => setModalMode(null)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  loading={saving}
                >
                  {modalMode === 'upload' ? 'Add Photograph' : 'Save Updates'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Full Preview Modal */}
      {modalMode === 'preview' && activeMedia && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          onClick={() => setModalMode(null)}
        >
          <div 
            className="max-w-4xl w-full bg-luxury-surface border border-luxury-border rounded-2xl overflow-hidden shadow-2xl space-y-4 p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-base text-luxury-textPrimary">
                  {activeMedia.title}
                </h3>
                <span className="text-xs text-luxury-gold font-mono">
                  {activeMedia.url}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="p-1 text-luxury-textSecondary hover:text-luxury-textPrimary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-hidden rounded-xl bg-black flex items-center justify-center">
              <img src={activeMedia.url} alt={activeMedia.alt} className="max-h-[65vh] w-auto object-contain" />
            </div>

            <div className="text-xs text-luxury-textSecondary flex items-center justify-between pt-2 border-t border-luxury-border">
              <span>Category: <strong className="text-luxury-textPrimary">{activeMedia.category}</strong></span>
              <span>Alt: <strong className="text-luxury-textPrimary">{activeMedia.alt}</strong></span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMediaPage;

