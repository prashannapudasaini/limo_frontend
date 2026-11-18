import React, { useState, useEffect } from 'react';
import { 
  FileText, ExternalLink, Save, CheckCircle, RefreshCw, 
  Eye, Globe, Clock, AlertCircle, ArrowLeft, Image as ImageIcon
} from 'lucide-react';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { getPages, updatePage } from '../../services/api';

const AdminPagesPage = () => {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPage, setSelectedPage] = useState(null);
  const [formData, setFormData] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null);

  const loadPagesList = async () => {
    setLoading(true);
    try {
      const data = await getPages();
      setPages(Array.isArray(data) ? data : []);
      if (selectedPage) {
        const found = data.find(p => p.id === selectedPage.id);
        if (found) {
          setSelectedPage(found);
          setFormData(JSON.parse(JSON.stringify(found)));
        }
      }
    } catch (err) {
      console.error("Error loading pages:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPagesList();
  }, []);

  const handleSelectPage = (page) => {
    setSelectedPage(page);
    setFormData(JSON.parse(JSON.stringify(page)));
  };

  const showToast = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleFieldChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSectionFieldChange = (sectionKey, fieldKey, value) => {
    setFormData(prev => {
      const sections = { ...(prev.sections || {}) };
      sections[sectionKey] = {
        ...(sections[sectionKey] || {}),
        [fieldKey]: value
      };
      return { ...prev, sections };
    });
  };

  const handleSave = async (statusOverride = null) => {
    setSaving(true);
    try {
      const payload = {
        ...formData,
        status: statusOverride || formData.status || 'published',
        last_updated: new Date().toISOString()
      };
      const updated = await updatePage(payload.id, payload);
      setSelectedPage(updated);
      setFormData(JSON.parse(JSON.stringify(updated)));
      setPages(prev => prev.map(p => (p.id === updated.id ? updated : p)));
      showToast(`Page "${updated.name}" saved successfully!`);
    } catch (err) {
      console.error("Error updating page:", err);
      showToast("Failed to save page changes.", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading && pages.length === 0) {
    return (
      <div className="py-20 flex flex-col items-center justify-center text-luxury-gold gap-3">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-luxury-gold"></div>
        <span className="text-xs tracking-wider uppercase">Loading CMS Pages...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Toast Notification */}
      {notification && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl border shadow-luxury text-xs font-medium animate-fade-in ${
          notification.type === 'error'
            ? 'bg-red-950/90 text-red-300 border-red-800'
            : 'bg-emerald-950/90 text-emerald-300 border-emerald-800'
        }`}>
          <CheckCircle className="w-4 h-4 shrink-0" />
          <span>{notification.message}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-luxury-border">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold block mb-1">
            Content Management System
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal text-luxury-textPrimary">
            Website Pages CMS
          </h1>
          <p className="text-xs text-luxury-textSecondary mt-1">
            Edit page metadata, hero sections, copywriting, and promotional CTAs without code modification.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {selectedPage && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setSelectedPage(null)}
              className="text-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1" /> All Pages
            </Button>
          )}
          <Button
            variant="secondary"
            size="sm"
            onClick={loadPagesList}
            loading={loading}
            className="text-xs"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Refresh
          </Button>
        </div>
      </div>

      {/* Mode 1: List all 9 Pages */}
      {!selectedPage ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pages.map((page) => (
            <div
              key={page.id}
              onClick={() => handleSelectPage(page)}
              className="bg-luxury-surface border border-luxury-border hover:border-luxury-gold/50 rounded-2xl p-5 shadow-luxury transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-lg bg-luxury-card border border-luxury-border flex items-center justify-center text-luxury-gold group-hover:border-luxury-gold/50">
                    <FileText className="w-4 h-4" />
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono tracking-wider uppercase border ${
                    page.status === 'published' 
                      ? 'bg-emerald-950/50 text-emerald-400 border-emerald-800/60'
                      : 'bg-amber-950/50 text-amber-400 border-amber-800/60'
                  }`}>
                    {page.status}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-base font-semibold text-luxury-textPrimary group-hover:text-luxury-gold transition-colors">
                    {page.name}
                  </h3>
                  <div className="font-mono text-xs text-luxury-gold/80 mt-0.5">
                    {page.slug}
                  </div>
                  <p className="text-xs text-luxury-textSecondary line-clamp-2 mt-2">
                    {page.meta_description || page.title}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-luxury-border/60 mt-4 flex items-center justify-between text-xs text-luxury-textMuted">
                <div className="flex items-center gap-1.5 text-[11px]">
                  <Clock className="w-3.5 h-3.5 text-luxury-gold/60" />
                  <span>{new Date(page.last_updated).toLocaleDateString()}</span>
                </div>
                <span className="text-luxury-gold font-medium group-hover:underline flex items-center gap-1">
                  Edit Page &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Mode 2: Structured Page Editor */
        <div className="space-y-6">
          {/* Top Bar for Selected Page */}
          <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-5 shadow-luxury flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-luxury-card border border-luxury-gold/40 flex items-center justify-center text-luxury-gold shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-serif text-lg font-bold text-luxury-textPrimary">
                    Editing: {formData.name}
                  </h2>
                  <span className="font-mono text-xs text-luxury-gold">
                    ({formData.slug})
                  </span>
                </div>
                <span className="text-xs text-luxury-textMuted">
                  Last modified on {new Date(formData.last_updated).toLocaleString()}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={formData.slug}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-luxury-card border border-luxury-border text-xs text-luxury-textSecondary hover:text-luxury-gold transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Live Preview</span>
              </a>

              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleSave('draft')}
                loading={saving}
                className="text-xs"
              >
                Save as Draft
              </Button>

              <Button
                variant="primary"
                size="sm"
                onClick={() => handleSave('published')}
                loading={saving}
                className="text-xs"
              >
                <Save className="w-3.5 h-3.5 mr-1" /> Publish Changes
              </Button>
            </div>
          </div>

          {/* Form Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Main Section Editor */}
            <div className="lg:col-span-2 space-y-6">
              {/* Page Identity & Meta */}
              <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-6 shadow-luxury space-y-4">
                <h3 className="font-serif text-base font-semibold text-luxury-gold flex items-center gap-2">
                  <Globe className="w-4 h-4" /> SEO & Browser Metadata
                </h3>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-luxury-textSecondary mb-1 font-medium">
                      Browser Tab Title (SEO Title Tag)
                    </label>
                    <input
                      type="text"
                      value={formData.title || ''}
                      onChange={(e) => handleFieldChange('title', e.target.value)}
                      className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-luxury-textSecondary mb-1 font-medium">
                      Meta Description (Search Engines)
                    </label>
                    <textarea
                      rows={2}
                      value={formData.meta_description || ''}
                      onChange={(e) => handleFieldChange('meta_description', e.target.value)}
                      className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                    />
                  </div>
                </div>
              </div>

              {/* Dynamic Section Editors */}
              {formData.sections && Object.entries(formData.sections).map(([secKey, secData]) => (
                <div key={secKey} className="bg-luxury-surface border border-luxury-border rounded-2xl p-6 shadow-luxury space-y-4">
                  <div className="flex items-center justify-between border-b border-luxury-border/60 pb-3">
                    <h3 className="font-serif text-base font-semibold text-luxury-textPrimary capitalize">
                      Section: {secKey.replace(/_/g, ' ')}
                    </h3>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-luxury-gold bg-luxury-card px-2 py-0.5 rounded border border-luxury-border">
                      Editable CMS Section
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    {Object.entries(secData).map(([fKey, fVal]) => {
                      const isLongText = fKey.includes('description') || fKey.includes('paragraph') || fKey.includes('quote') || fKey.includes('subtitle');
                      const isImage = fKey.includes('image');

                      if (isLongText) {
                        return (
                          <div key={fKey} className="sm:col-span-2 space-y-1">
                            <label className="block text-luxury-textSecondary font-medium capitalize">
                              {fKey.replace(/_/g, ' ')}
                            </label>
                            <textarea
                              rows={3}
                              value={fVal || ''}
                              onChange={(e) => handleSectionFieldChange(secKey, fKey, e.target.value)}
                              className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                            />
                          </div>
                        );
                      }

                      return (
                        <div key={fKey} className={isImage ? "sm:col-span-2 space-y-1" : "space-y-1"}>
                          <label className="block text-luxury-textSecondary font-medium capitalize">
                            {fKey.replace(/_/g, ' ')}
                          </label>
                          <div className="relative">
                            <input
                              type="text"
                              value={fVal || ''}
                              onChange={(e) => handleSectionFieldChange(secKey, fKey, e.target.value)}
                              className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                            />
                            {isImage && (
                              <ImageIcon className="w-4 h-4 text-luxury-gold absolute right-3 top-2.5 pointer-events-none" />
                            )}
                          </div>
                          {isImage && fVal && (
                            <div className="mt-2 w-32 h-20 rounded-lg overflow-hidden border border-luxury-border bg-black">
                              <img src={fVal} alt="Preview" className="w-full h-full object-cover" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Right 1 Col: Publishing Status & Navigation Help */}
            <div className="space-y-6">
              <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-6 shadow-luxury space-y-4 text-xs">
                <h3 className="font-serif text-base font-semibold text-luxury-textPrimary">
                  Publishing Status
                </h3>

                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-luxury-card border border-luxury-border flex items-center justify-between">
                    <span className="text-luxury-textSecondary">Current Status:</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono tracking-wider uppercase border ${
                      formData.status === 'published' 
                        ? 'bg-emerald-950/50 text-emerald-400 border-emerald-800/60'
                        : 'bg-amber-950/50 text-amber-400 border-amber-800/60'
                    }`}>
                      {formData.status}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleFieldChange('status', 'published')}
                      className={`flex-1 py-2 px-3 rounded-xl text-xs font-medium border transition-colors ${
                        formData.status === 'published'
                          ? 'bg-luxury-gold text-luxury-bg border-luxury-gold font-semibold'
                          : 'bg-luxury-card text-luxury-textSecondary border-luxury-border'
                      }`}
                    >
                      Published
                    </button>
                    <button
                      type="button"
                      onClick={() => handleFieldChange('status', 'draft')}
                      className={`flex-1 py-2 px-3 rounded-xl text-xs font-medium border transition-colors ${
                        formData.status === 'draft'
                          ? 'bg-amber-600 text-white border-amber-600 font-semibold'
                          : 'bg-luxury-card text-luxury-textSecondary border-luxury-border'
                      }`}
                    >
                      Draft
                    </button>
                  </div>
                </div>

                <div className="pt-3 border-t border-luxury-border space-y-2">
                  <Button
                    variant="primary"
                    className="w-full justify-center text-xs"
                    onClick={() => handleSave(formData.status)}
                    loading={saving}
                  >
                    <Save className="w-3.5 h-3.5 mr-1.5" /> Save Changes
                  </Button>
                </div>
              </div>

              {/* Instructions */}
              <div className="bg-luxury-card border border-luxury-border rounded-2xl p-5 text-xs text-luxury-textSecondary space-y-2">
                <span className="font-semibold text-luxury-textPrimary block">Structured CMS Architecture:</span>
                <p className="leading-relaxed text-luxury-textMuted">
                  Edits made here are immediately saved into the database and synchronized with the public front-end components. You do not need to edit JSX source code or restart any servers.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPagesPage;

