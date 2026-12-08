import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AdminScopeContext } from '../../components/admin/AdminScope';
import { resetPassword } from '../../services/api';
import { Btn, Field, inputCls } from '../../components/admin/ui';

// Opened from the emailed link: /admin/reset-password?token=...
// The token is single-use, stored hashed, and expires after 15 minutes.
const AdminResetPasswordPage = () => {
  const [params] = useSearchParams();
  const token = params.get('token') || '';
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [state, setState] = useState({ busy: false, done: false, error: null });

  const tooShort = pw.length > 0 && pw.length < 12;
  const mismatch = pw2.length > 0 && pw !== pw2;

  const submit = async (e) => {
    e.preventDefault();
    setState({ busy: true, done: false, error: null });
    try {
      await resetPassword(token, pw);
      setState({ busy: false, done: true, error: null });
    } catch (err) {
      setState({ busy: false, done: false, error: err?.response?.data?.detail || 'This link is invalid or has expired. Request a new one from the sign-in page.' });
    }
  };

  return (
    <AdminScopeContext.Provider value>
      <div className="admin-theme flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-sm rounded-xl border border-luxury-border bg-luxury-card p-6">
          <h1 className="text-lg font-semibold">Set a new password</h1>
          {!token ? (
            <p className="mt-3 text-sm text-luxury-textSecondary">This link is missing its token. Request a new reset link from the sign-in page.</p>
          ) : state.done ? (
            <>
              <p className="mt-3 text-sm text-luxury-textSecondary">Your password has been changed. Every other session has been signed out.</p>
              <Link to="/admin/login" className="mt-5 inline-flex h-9 items-center rounded-lg bg-luxury-gold px-4 text-sm font-medium text-white hover:bg-luxury-goldHover">Sign in</Link>
            </>
          ) : (
            <form onSubmit={submit} className="mt-5 flex flex-col gap-4">
              <Field label="New password" hint={tooShort ? 'Use at least 12 characters' : 'At least 12 characters'}>
                <input type="password" autoComplete="new-password" className={inputCls} value={pw} onChange={(e) => setPw(e.target.value)} required />
              </Field>
              <Field label="Repeat password" hint={mismatch ? 'Passwords do not match' : undefined}>
                <input type="password" autoComplete="new-password" className={inputCls} value={pw2} onChange={(e) => setPw2(e.target.value)} required />
              </Field>
              {state.error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{state.error}</p>}
              <Btn type="submit" variant="primary" disabled={state.busy || pw.length < 12 || pw !== pw2}>Change password</Btn>
            </form>
          )}
        </div>
      </div>
    </AdminScopeContext.Provider>
  );
};

export default AdminResetPasswordPage;
