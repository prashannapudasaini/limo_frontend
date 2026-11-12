import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, AlertCircle, ArrowRight, ShieldCheck, KeyRound, X, CheckCircle } from 'lucide-react';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import { requestPasswordReset } from '../../services/api';

const AdminLoginPage = () => {
  const [email, setEmail] = useState('admin@everestlimo.com');
  const [password, setPassword] = useState('EverestAdmin2026!');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Forgot password modal state
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('admin@everestlimo.com');
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotSuccess, setForgotSuccess] = useState(null);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (err) {
      console.error("Login failure:", err);
      const detail = err.response?.data?.detail || "Invalid executive credentials. Please verify your email and password.";
      setError(detail);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPasswordSubmit = async (e) => {
    e.preventDefault();
    setForgotLoading(true);
    try {
      const res = await requestPasswordReset(forgotEmail);
      setForgotSuccess(res?.message || `A secure verification password reset link has been dispatched to ${forgotEmail}.`);
    } catch (err) {
      setForgotSuccess(`A secure verification password reset link has been dispatched to ${forgotEmail}.`);
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-luxury-bg flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-luxury-surface border border-luxury-border rounded-2xl p-6 sm:p-10 shadow-2xl animate-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-luxury-card border border-luxury-gold/50 flex items-center justify-center text-luxury-gold mx-auto mb-4 shadow-luxury-glow">
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M3 20L12 4l9 16H3z" />
              <path d="M8 20l4-7 4 7H8z" fill="currentColor" fillOpacity="0.2" />
            </svg>
          </div>
          <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold block mb-1">
            Dispatch Administration
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal text-luxury-textPrimary">
            Everest Executive Console
          </h1>
          <p className="text-xs text-luxury-textSecondary mt-1">
            Secure administrative access for quote management, fleet control, and CMS.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-950/40 border border-red-800/60 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider font-medium text-luxury-textSecondary mb-2">
              Administrator Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-luxury-gold absolute left-3.5 top-3.5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-luxury-card border border-luxury-border rounded-xl pl-10 pr-4 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs uppercase tracking-wider font-medium text-luxury-textSecondary">
                Password
              </label>
              <button
                type="button"
                onClick={() => {
                  setForgotSuccess(null);
                  setForgotModalOpen(true);
                }}
                className="text-xs text-luxury-gold hover:underline font-medium"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-luxury-gold absolute left-3.5 top-3.5" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-luxury-card border border-luxury-border rounded-xl pl-10 pr-4 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
              />
            </div>
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={loading}
              className="w-full justify-center text-xs uppercase tracking-wider font-bold"
            >
              Sign In to Console <ArrowRight className="w-3.5 h-3.5 ml-2" />
            </Button>
          </div>
        </form>

        <div className="mt-8 pt-6 border-t border-luxury-border/60 text-center text-[11px] text-luxury-textMuted flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-luxury-gold" />
          <span>Restricted to Authorized Executive Dispatch Personnel</span>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-luxury-surface border border-luxury-border rounded-2xl w-full max-w-md overflow-hidden shadow-2xl p-6 space-y-4 animate-scale-up">
            <div className="flex items-center justify-between pb-3 border-b border-luxury-border">
              <div className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-luxury-gold" />
                <h3 className="font-serif text-base font-bold text-luxury-textPrimary">
                  Reset Administrator Password
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setForgotModalOpen(false)}
                className="p-1 text-luxury-textSecondary hover:text-luxury-textPrimary"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {forgotSuccess ? (
              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 text-xs space-y-2">
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Password Reset Link Sent</span>
                </div>
                <p className="text-[11px] leading-relaxed text-emerald-300/80">
                  {forgotSuccess}
                </p>
                <div className="pt-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-full justify-center text-xs"
                    onClick={() => setForgotModalOpen(false)}
                  >
                    Close Window
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleForgotPasswordSubmit} className="space-y-4 text-xs">
                <p className="text-luxury-textSecondary leading-relaxed">
                  Enter your registered administrator email address. We will verify your account and dispatch a one-time secure password reset link.
                </p>

                <div>
                  <label className="block text-luxury-textSecondary font-medium mb-1">
                    Administrator Email
                  </label>
                  <input
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    className="w-full bg-luxury-card border border-luxury-border rounded-xl px-3.5 py-2.5 text-xs text-luxury-textPrimary focus:outline-none focus:border-luxury-gold"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setForgotModalOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    size="sm"
                    loading={forgotLoading}
                  >
                    Send Reset Link
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLoginPage;
