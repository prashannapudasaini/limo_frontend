import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react';
import { useCustomerAuth } from '../../context/CustomerAuthContext';
import { safeNext } from '../../components/auth/RequireCustomer';
import {
  apiErrorMessage,
  customerForgotPassword,
  customerRegister,
  customerResendVerification,
  customerResetPassword,
  customerVerifyEmail,
} from '../../services/api';

export const PASSWORD_MIN = 12;

const inputCls =
  'w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#C5A46D] focus:border-[#C5A46D]';
const btnCls =
  'w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#C5A46D] hover:bg-[#D5B982] disabled:opacity-60 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#0B0B0C] transition-colors';

export const AuthShell = ({ title, subtitle, children, footer }) => (
  <div className="bg-[#0B0B0C] min-h-[80vh] pt-28 pb-12 px-4">
    <div className="max-w-md mx-auto">
      <div className="text-center mb-6">
        <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.3em] font-semibold text-[#C5A46D]">
          <ShieldCheck className="w-3.5 h-3.5" /> Secure account
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-white mt-2">{title}</h1>
        {subtitle && <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{subtitle}</p>}
      </div>
      <div className="bg-[#F7F4EE] rounded-2xl p-5 sm:p-7 shadow-xl">{children}</div>
      {footer && <div className="text-center text-sm text-zinc-400 mt-5">{footer}</div>}
    </div>
  </div>
);

const Field = ({ label, id, children, hint }) => (
  <div className="space-y-1.5">
    <label htmlFor={id} className="block text-xs font-semibold text-zinc-700">{label}</label>
    {children}
    {hint && <p className="text-[11px] text-zinc-500">{hint}</p>}
  </div>
);

const Alert = ({ tone = 'error', children }) =>
  children ? (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`rounded-xl px-4 py-3 text-sm ${tone === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-emerald-50 text-emerald-800 border border-emerald-200'}`}
    >
      {children}
    </div>
  ) : null;

export const PasswordInput = ({ id, value, onChange, autoComplete, placeholder }) => {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        id={id}
        type={show ? 'text' : 'password'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        maxLength={128}
        required
        className={`${inputCls} pr-12`}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? 'Hide password' : 'Show password'}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-zinc-500 hover:text-zinc-800"
      >
        {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
      </button>
    </div>
  );
};

// Client-side check mirrors the server's length rule; the server stays the authority.
export const passwordProblem = (pw, confirm) => {
  if (pw.length < PASSWORD_MIN) return `Use at least ${PASSWORD_MIN} characters. A short phrase of a few words works well.`;
  if (pw.length > 128) return 'Use no more than 128 characters.';
  if (confirm !== undefined && pw !== confirm) return 'The two passwords do not match.';
  return null;
};

// ------------------------------------------------------------------ Sign in
export const LoginPage = () => {
  const { login } = useCustomerAuth();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const next = safeNext(params.get('next'));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const c = await login(email.trim(), password);
      navigate(c.email_verified ? next : `/verify-email?email=${encodeURIComponent(c.email)}&next=${encodeURIComponent(next)}`, { replace: true });
    } catch (err) {
      setError(apiErrorMessage(err, 'Email or password is incorrect.'));
    } finally {
      setBusy(false);
      setPassword('');
    }
  };

  return (
    <AuthShell
      title="Sign in"
      subtitle="Sign in to book your ride, pay and view your receipts."
      footer={<>New here? <Link to={`/register?next=${encodeURIComponent(next)}`} className="text-[#C5A46D] hover:underline">Create an account</Link></>}
    >
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Alert>{error}</Alert>
        <Field label="Email" id="login-email">
          <input id="login-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
        </Field>
        <Field label="Password" id="login-password">
          <PasswordInput id="login-password" value={password} onChange={setPassword} autoComplete="current-password" />
        </Field>
        <div className="text-right">
          <Link to="/forgot-password" className="text-xs text-zinc-600 hover:text-zinc-900 underline-offset-2 hover:underline">Forgot password?</Link>
        </div>
        <button type="submit" disabled={busy || !email || !password} className={btnCls}>
          <Lock className="w-4 h-4" /> {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </AuthShell>
  );
};

// ------------------------------------------------------------------ Register
export const RegisterPage = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const next = safeNext(params.get('next'), '/booking');
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', password: '', confirm: '', agree: false });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const problem = !form.full_name.trim() ? 'Please enter your full name.' : passwordProblem(form.password, form.confirm);
    if (problem) return setError(problem);
    if (!form.agree) return setError('Please accept the Terms and Passenger Rules to continue.');
    setBusy(true);
    setError('');
    try {
      await customerRegister({ full_name: form.full_name.trim(), email: form.email.trim(), phone: form.phone.trim() || null, password: form.password });
      navigate(`/verify-email?email=${encodeURIComponent(form.email.trim().toLowerCase())}&next=${encodeURIComponent(next)}&sent=1`, { replace: true });
    } catch (err) {
      setError(apiErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="You need an account to book and pay. It takes a minute."
      footer={<>Already have an account? <Link to={`/login?next=${encodeURIComponent(next)}`} className="text-[#C5A46D] hover:underline">Sign in</Link></>}
    >
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Alert>{error}</Alert>
        <Field label="Full name" id="reg-name">
          <input id="reg-name" autoComplete="name" required maxLength={150} value={form.full_name} onChange={set('full_name')} className={inputCls} />
        </Field>
        <Field label="Email" id="reg-email" hint="We send a 6-digit code to confirm it.">
          <input id="reg-email" type="email" autoComplete="email" required value={form.email} onChange={set('email')} className={inputCls} />
        </Field>
        <Field label="Mobile phone (optional)" id="reg-phone">
          <input id="reg-phone" type="tel" autoComplete="tel" maxLength={40} value={form.phone} onChange={set('phone')} className={inputCls} />
        </Field>
        <Field label="Password" id="reg-password" hint={`At least ${PASSWORD_MIN} characters. Passwords found in known data breaches are not allowed.`}>
          <PasswordInput id="reg-password" value={form.password} onChange={(v) => setForm((f) => ({ ...f, password: v }))} autoComplete="new-password" />
        </Field>
        <Field label="Confirm password" id="reg-confirm">
          <PasswordInput id="reg-confirm" value={form.confirm} onChange={(v) => setForm((f) => ({ ...f, confirm: v }))} autoComplete="new-password" />
        </Field>
        <label className="flex items-start gap-2 text-xs text-zinc-600">
          <input type="checkbox" checked={form.agree} onChange={set('agree')} className="mt-0.5 accent-[#C5A46D]" />
          <span>
            I agree to the <Link to="/terms-and-conditions" className="underline">Terms</Link> and{' '}
            <Link to="/passenger-rules" className="underline">Passenger Rules</Link>.
          </span>
        </label>
        <button type="submit" disabled={busy} className={btnCls}>{busy ? 'Creating account…' : 'Create account'}</button>
      </form>
    </AuthShell>
  );
};

// ------------------------------------------------------------------ Verify email
export const VerifyEmailPage = () => {
  const { setCustomer } = useCustomerAuth();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const next = safeNext(params.get('next'), '/booking');
  const [email, setEmail] = useState(params.get('email') || '');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState(params.get('sent') ? 'We sent a 6-digit code to your email. It expires in 15 minutes.' : '');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await customerVerifyEmail(email.trim(), code.trim());
      setCustomer(res.customer);
      navigate(next, { replace: true });
    } catch (err) {
      setError(apiErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const resend = async () => {
    setError('');
    try {
      const r = await customerResendVerification(email.trim());
      setInfo(r.message);
    } catch (err) {
      setError(apiErrorMessage(err));
    }
  };

  return (
    <AuthShell title="Check your email" subtitle="Enter the 6-digit code we sent you to confirm your email address.">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Alert>{error}</Alert>
        <Alert tone="info">{info}</Alert>
        <Field label="Email" id="ver-email">
          <input id="ver-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
        </Field>
        <Field label="6-digit code" id="ver-code">
          <input
            id="ver-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6}"
            maxLength={6}
            required
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            className={`${inputCls} text-center text-2xl tracking-[0.5em] font-mono`}
          />
        </Field>
        <button type="submit" disabled={busy || code.length !== 6 || !email} className={btnCls}>{busy ? 'Checking…' : 'Verify email'}</button>
        <button type="button" onClick={resend} disabled={!email} className="w-full text-sm text-zinc-600 hover:text-zinc-900 underline-offset-2 hover:underline">
          Send me a new code
        </button>
      </form>
    </AuthShell>
  );
};

// ------------------------------------------------------------------ Forgot password
export const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const r = await customerForgotPassword(email.trim());
      setDone(r.message);
    } catch (err) {
      setError(apiErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter your email and we will send you a secure link."
      footer={<Link to="/login" className="text-[#C5A46D] hover:underline">Back to sign in</Link>}
    >
      {done ? (
        <Alert tone="info">{done}</Alert>
      ) : (
        <form onSubmit={submit} className="space-y-4" noValidate>
          <Alert>{error}</Alert>
          <Field label="Email" id="fp-email">
            <input id="fp-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
          </Field>
          <button type="submit" disabled={busy || !email} className={btnCls}><Mail className="w-4 h-4" /> {busy ? 'Sending…' : 'Send reset link'}</button>
        </form>
      )}
    </AuthShell>
  );
};

// ------------------------------------------------------------------ Reset password (from email link)
export const ResetPasswordPage = () => {
  const { setCustomer } = useCustomerAuth();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [email] = useState(() => params.get('email') || '');
  const [token] = useState(() => params.get('token') || '');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    // Keep the one-time token out of the address bar and browser history once read.
    if (token) window.history.replaceState(null, '', '/reset-password');
  }, [token]);

  const submit = async (e) => {
    e.preventDefault();
    const problem = passwordProblem(password, confirm);
    if (problem) return setError(problem);
    setBusy(true);
    setError('');
    try {
      const res = await customerResetPassword(email, token, password);
      setCustomer(res.customer);
      navigate('/account', { replace: true });
    } catch (err) {
      setError(apiErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  if (!email || !token) {
    return (
      <AuthShell title="Link not valid" footer={<Link to="/forgot-password" className="text-[#C5A46D] hover:underline">Request a new link</Link>}>
        <Alert>This reset link is incomplete or has expired.</Alert>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Choose a new password" subtitle={`For ${email}. All other devices will be signed out.`}>
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Alert>{error}</Alert>
        <Field label="New password" id="rp-password" hint={`At least ${PASSWORD_MIN} characters.`}>
          <PasswordInput id="rp-password" value={password} onChange={setPassword} autoComplete="new-password" />
        </Field>
        <Field label="Confirm new password" id="rp-confirm">
          <PasswordInput id="rp-confirm" value={confirm} onChange={setConfirm} autoComplete="new-password" />
        </Field>
        <button type="submit" disabled={busy} className={btnCls}>{busy ? 'Saving…' : 'Save new password'}</button>
      </form>
    </AuthShell>
  );
};
