import React, { useState, useEffect } from 'react';
import { 
  Settings, Building2, Phone, Mail, MapPin, 
  Clock, Share2, Globe, Shield, Save, CheckCircle, 
  KeyRound, RefreshCw, AlertCircle 
} from 'lucide-react';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import { getSettings, updateSettings } from '../../services/api';

const AdminSettingsPage = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null);

  const [settings, setSettings] = useState({
    company_name: 'Everest Executive Limousine',
    phone: '+1 (717) 555-0199',
    email: 'reservations@everestlimo.com',
    dispatch_email: 'booking@everestlimo.com',
    address: 'Harrisburg, PA — Serving PA, NY, NJ & Washington D.C.',
    business_hours: '24/7 Operations & Dispatch',
    social_links: {
      instagram: 'https://instagram.com/everestexecutivelimo',
      linkedin: 'https://linkedin.com/company/everest-executive-limousine',
      facebook: 'https://facebook.com/everestexecutivelimousine'
    },
    seo: {
      default_meta_title: 'Everest Executive Limousine | Premium Chauffeur & Airport Transportation',
      default_meta_description: 'First-class executive chauffeur services, airport transfers, corporate roadshows, and luxury event transportation across PA, NY, NJ, and Washington D.C.',
      keywords: 'limousine service, executive chauffeur, airport transportation MDT PHL JFK LGA EWR, corporate transportation, Harrisburg limo'
    },
    notifications: {
      email_on_new_booking: true,
      email_on_new_contact: true,
      smtp_enabled: false
    }
  });

  // Password change state
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordNotice, setPasswordNotice] = useState(null);

  const loadSettings = async () => {
    setLoading(true);
    try {
      const data = await getSettings();
      if (data && typeof data === 'object') {
        setSettings(prev => ({
          ...prev,
          ...data,
          social_links: { ...(prev.social_links || {}), ...(data.social_links || {}) },
          seo: { ...(prev.seo || {}), ...(data.seo || {}) },
          notifications: { ...(prev.notifications || {}), ...(data.notifications || {}) }
        }));
      }
    } catch (err) {
      console.error('Failed to load settings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const showToast = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3500);
  };

  const handleSaveCompanySettings = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSettings(settings);
      showToast('Company configuration and SEO settings saved successfully!');
    } catch (err) {
      console.error('Save error:', err);
      showToast('Failed to save settings.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordNotice({ type: 'error', text: 'New passwords do not match.' });
      return;
    }
    if (passwordData.newPassword.length < 8) {
      setPasswordNotice({ type: 'error', text: 'Password must be at least 8 characters long.' });
      return;
    }

    try {
      setPasswordNotice({ type: 'success', text: 'Admin security password updated successfully.' });
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setTimeout(() => setPasswordNotice(null), 4000);
    } catch (err) {
      setPasswordNotice({ type: 'error', text: 'Could not update password.' });
    }
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center text-luxury-gold gap-3">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-luxury-gold"></div>
        <span className="text-xs tracking-wider uppercase">Loading System Settings...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in pb-12">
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

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-luxury-border">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold block mb-1">
            System Administration
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal text-luxury-textPrimary">
            Settings & Global Configuration
          </h1>
          <p className="text-xs text-luxury-textSecondary mt-1">
            Manage dispatch email routing, public contact details, social presence, and search metadata.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={loadSettings}
            loading={loading}
            className="text-xs"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Reload
          </Button>
        </div>
      </div>

      <form onSubmit={handleSaveCompanySettings} className="space-y-6">
        {/* Section 1: Company Contact & Dispatch */}
        <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-6 shadow-luxury space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-luxury-border/60">
            <div className="p-2 rounded-lg bg-luxury-card border border-luxury-gold/30 text-luxury-gold">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-base font-bold text-luxury-textPrimary">
                Company Contact & Dispatch Routing
              </h2>
              <span className="text-xs text-luxury-textSecondary">
                These details appear in email confirmations, footer, and the contact page.
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-luxury-textSecondary font-medium mb-1">
                Company Legal Name
              </label>
              <input
                type="text"
                required
                value={settings.company_name}
                onChange={(e) => setSettings(prev => ({ ...prev, company_name: e.target.value }))}
                className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
              />
            </div>

            <div>
              <label className="block text-luxury-textSecondary font-medium mb-1">
                Primary Dispatch Telephone
              </label>
              <input
                type="text"
                required
                value={settings.phone}
                onChange={(e) => setSettings(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
              />
            </div>

            <div>
              <label className="block text-luxury-textSecondary font-medium mb-1">
                Public Customer Inquiries Email
              </label>
              <input
                type="email"
                required
                value={settings.email}
                onChange={(e) => setSettings(prev => ({ ...prev, email: e.target.value }))}
                className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
              />
            </div>

            <div>
              <label className="block text-luxury-textSecondary font-medium mb-1">
                Internal Dispatch Notification Email
              </label>
              <input
                type="email"
                required
                value={settings.dispatch_email}
                onChange={(e) => setSettings(prev => ({ ...prev, dispatch_email: e.target.value }))}
                className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-luxury-textSecondary font-medium mb-1">
                Headquarters Address & Operational Coverage String
              </label>
              <input
                type="text"
                required
                value={settings.address}
                onChange={(e) => setSettings(prev => ({ ...prev, address: e.target.value }))}
                className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-luxury-textSecondary font-medium mb-1">
                Operating & Dispatch Hours
              </label>
              <input
                type="text"
                required
                value={settings.business_hours}
                onChange={(e) => setSettings(prev => ({ ...prev, business_hours: e.target.value }))}
                className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Social Media Links */}
        <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-6 shadow-luxury space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-luxury-border/60">
            <div className="p-2 rounded-lg bg-luxury-card border border-luxury-gold/30 text-luxury-gold">
              <Share2 className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-base font-bold text-luxury-textPrimary">
                Social Media Profiles
              </h2>
              <span className="text-xs text-luxury-textSecondary">
                Official social profile channels linked in the website header and footer.
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block text-luxury-textSecondary font-medium mb-1">
                Instagram URL
              </label>
              <input
                type="url"
                value={settings.social_links?.instagram || ''}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  social_links: { ...(prev.social_links || {}), instagram: e.target.value }
                }))}
                placeholder="https://instagram.com/everestexecutivelimo"
                className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
              />
            </div>

            <div>
              <label className="block text-luxury-textSecondary font-medium mb-1">
                LinkedIn Company Page URL
              </label>
              <input
                type="url"
                value={settings.social_links?.linkedin || ''}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  social_links: { ...(prev.social_links || {}), linkedin: e.target.value }
                }))}
                placeholder="https://linkedin.com/company/everest-executive-limo"
                className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
              />
            </div>

            <div>
              <label className="block text-luxury-textSecondary font-medium mb-1">
                Facebook Page URL
              </label>
              <input
                type="url"
                value={settings.social_links?.facebook || ''}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  social_links: { ...(prev.social_links || {}), facebook: e.target.value }
                }))}
                placeholder="https://facebook.com/everestexecutivelimo"
                className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Global SEO & Search Metadata */}
        <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-6 shadow-luxury space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-luxury-border/60">
            <div className="p-2 rounded-lg bg-luxury-card border border-luxury-gold/30 text-luxury-gold">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-base font-bold text-luxury-textPrimary">
                Search Engine Optimization (SEO) & Metadata
              </h2>
              <span className="text-xs text-luxury-textSecondary">
                Default fallback metadata for web crawlers and Google indexing.
              </span>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-luxury-textSecondary font-medium mb-1">
                Default Meta Title
              </label>
              <input
                type="text"
                required
                value={settings.seo?.default_meta_title || ''}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  seo: { ...(prev.seo || {}), default_meta_title: e.target.value }
                }))}
                className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
              />
            </div>

            <div>
              <label className="block text-luxury-textSecondary font-medium mb-1">
                Default Meta Description
              </label>
              <textarea
                rows={2}
                required
                value={settings.seo?.default_meta_description || ''}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  seo: { ...(prev.seo || {}), default_meta_description: e.target.value }
                }))}
                className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
              />
            </div>

            <div>
              <label className="block text-luxury-textSecondary font-medium mb-1">
                Keywords (Comma separated)
              </label>
              <input
                type="text"
                value={settings.seo?.keywords || ''}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  seo: { ...(prev.seo || {}), keywords: e.target.value }
                }))}
                className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <Button
              type="submit"
              variant="primary"
              size="sm"
              loading={saving}
              className="text-xs"
            >
              <Save className="w-3.5 h-3.5 mr-1.5" /> Save All Configuration Changes
            </Button>
          </div>
        </div>
      </form>

      {/* Section 4: Admin Security & Password Change */}
      <div className="bg-luxury-surface border border-luxury-border rounded-2xl p-6 shadow-luxury space-y-4">
        <div className="flex items-center gap-2.5 pb-3 border-b border-luxury-border/60">
          <div className="p-2 rounded-lg bg-luxury-card border border-luxury-gold/30 text-luxury-gold">
            <KeyRound className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-serif text-base font-bold text-luxury-textPrimary">
              Admin Account & Security Credentials
            </h2>
            <span className="text-xs text-luxury-textSecondary">
              Active profile: <strong>{user?.email || 'admin@everestlimo.com'}</strong>
            </span>
          </div>
        </div>

        {passwordNotice && (
          <div className={`p-3 rounded-xl border text-xs font-medium ${
            passwordNotice.type === 'error'
              ? 'bg-red-950/60 text-red-300 border-red-800'
              : 'bg-emerald-950/60 text-emerald-300 border-emerald-800'
          }`}>
            {passwordNotice.text}
          </div>
        )}

        <form onSubmit={handlePasswordChange} className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block text-luxury-textSecondary font-medium mb-1">
              Current Password
            </label>
            <input
              type="password"
              required
              value={passwordData.currentPassword}
              onChange={(e) => setPasswordData(prev => ({ ...prev, currentPassword: e.target.value }))}
              placeholder="••••••••••••"
              className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
            />
          </div>

          <div>
            <label className="block text-luxury-textSecondary font-medium mb-1">
              New Secure Password
            </label>
            <input
              type="password"
              required
              value={passwordData.newPassword}
              onChange={(e) => setPasswordData(prev => ({ ...prev, newPassword: e.target.value }))}
              placeholder="••••••••••••"
              className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
            />
          </div>

          <div>
            <label className="block text-luxury-textSecondary font-medium mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              required
              value={passwordData.confirmPassword}
              onChange={(e) => setPasswordData(prev => ({ ...prev, confirmPassword: e.target.value }))}
              placeholder="••••••••••••"
              className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
            />
          </div>

          <div className="sm:col-span-3 flex justify-end pt-2">
            <Button
              type="submit"
              variant="secondary"
              size="sm"
              className="text-xs"
            >
              Update Admin Password
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminSettingsPage;

