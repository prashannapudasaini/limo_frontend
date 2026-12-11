// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';

vi.mock('../services/api', () => ({
  customerMe: vi.fn(),
  customerLogin: vi.fn(),
  customerLogout: vi.fn(),
  customerRegister: vi.fn(),
  customerVerifyEmail: vi.fn(),
  customerResendVerification: vi.fn(),
  customerForgotPassword: vi.fn(),
  customerResetPassword: vi.fn(),
  getZelleInstructions: vi.fn(),
  reportZelleSent: vi.fn(),
  apiErrorMessage: (err, fb = 'Something went wrong. Please try again.') => err?.response?.data?.detail || fb,
}));

import * as api from '../services/api';
import { CustomerAuthProvider } from '../context/CustomerAuthContext';
import RequireCustomer, { safeNext } from '../components/auth/RequireCustomer';
import { LoginPage, RegisterPage, passwordProblem } from '../pages/account/AuthPages';
import ZellePaymentPanel from '../components/payments/ZellePaymentPanel';

const renderAt = (path, routes) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <CustomerAuthProvider>
        <Routes>{routes}</Routes>
      </CustomerAuthProvider>
    </MemoryRouter>
  );

beforeEach(() => vi.clearAllMocks());
afterEach(cleanup);

describe('safeNext', () => {
  it('only allows internal paths', () => {
    expect(safeNext('/booking?x=1')).toBe('/booking?x=1');
    expect(safeNext('https://evil.example')).toBe('/account');
    expect(safeNext('//evil.example')).toBe('/account');
    expect(safeNext('/\\evil.example')).toBe('/account');
    expect(safeNext(null, '/booking')).toBe('/booking');
  });
});

describe('passwordProblem', () => {
  it('enforces length and confirmation', () => {
    expect(passwordProblem('short')).toMatch(/at least 12/);
    expect(passwordProblem('a'.repeat(129))).toMatch(/no more than 128/);
    expect(passwordProblem('long enough phrase', 'different phrase')).toMatch(/do not match/);
    expect(passwordProblem('long enough phrase', 'long enough phrase')).toBeNull();
  });
});

describe('RequireCustomer', () => {
  const routes = [
    <Route key="a" path="/account" element={<RequireCustomer><p>secret area</p></RequireCustomer>} />,
    <Route key="l" path="/login" element={<p>login screen</p>} />,
    <Route key="v" path="/verify-email" element={<p>verify screen</p>} />,
  ];

  it('sends signed-out visitors to sign in', async () => {
    api.customerMe.mockRejectedValue({ response: { status: 401 } });
    renderAt('/account', routes);
    expect(await screen.findByText('login screen')).toBeTruthy();
    expect(screen.queryByText('secret area')).toBeNull();
  });

  it('sends unverified customers to verify their email', async () => {
    api.customerMe.mockResolvedValue({ id: 1, email: 'a@b.co', full_name: 'A B', email_verified: false });
    renderAt('/account', routes);
    expect(await screen.findByText('verify screen')).toBeTruthy();
  });

  it('lets verified customers in', async () => {
    api.customerMe.mockResolvedValue({ id: 1, email: 'a@b.co', full_name: 'A B', email_verified: true });
    renderAt('/account', routes);
    expect(await screen.findByText('secret area')).toBeTruthy();
  });
});

describe('LoginPage', () => {
  it('shows the server message and clears the password on failure', async () => {
    api.customerMe.mockRejectedValue({});
    api.customerLogin.mockRejectedValue({ response: { data: { detail: 'Email or password is incorrect.' } } });
    renderAt('/login', [<Route key="l" path="/login" element={<LoginPage />} />]);
    fireEvent.change(await screen.findByLabelText('Email'), { target: { value: 'a@b.co' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'wrong password here' } });
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));
    expect(await screen.findByRole('alert')).toBeTruthy();
    expect(screen.getByRole('alert').textContent).toMatch(/incorrect/);
    expect(screen.getByLabelText('Password').value).toBe('');
  });

  it('goes to the next page after a verified login', async () => {
    api.customerMe.mockRejectedValue({});
    api.customerLogin.mockResolvedValue({ customer: { id: 1, email: 'a@b.co', full_name: 'A', email_verified: true } });
    renderAt('/login?next=/booking', [
      <Route key="l" path="/login" element={<LoginPage />} />,
      <Route key="b" path="/booking" element={<p>booking form</p>} />,
    ]);
    fireEvent.change(await screen.findByLabelText('Email'), { target: { value: 'a@b.co' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'right password ok' } });
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));
    expect(await screen.findByText('booking form')).toBeTruthy();
  });
});

describe('RegisterPage', () => {
  it('blocks short passwords before calling the server', async () => {
    api.customerMe.mockRejectedValue({});
    renderAt('/register', [<Route key="r" path="/register" element={<RegisterPage />} />]);
    fireEvent.change(await screen.findByLabelText('Full name'), { target: { value: 'Ana B' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ana@b.co' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'short' } });
    fireEvent.change(screen.getByLabelText('Confirm password'), { target: { value: 'short' } });
    fireEvent.click(screen.getByRole('button', { name: /create account/i }));
    expect((await screen.findByRole('alert')).textContent).toMatch(/at least 12/);
    expect(api.customerRegister).not.toHaveBeenCalled();
  });
});

describe('ZellePaymentPanel', () => {
  it('shows amount, recipient and memo, then reports the payment', async () => {
    api.getZelleInstructions.mockResolvedValue({
      reference_code: 'EEL-2026-ABCD1234', amount: 375, recipient: 'pay@example.com', recipient_name: 'Everest Executive Limo LLC',
      memo: 'EEL-2026-ABCD1234', demo_mode: true, payment_status: 'pending', steps: ['Open your bank app.'],
    });
    api.reportZelleSent.mockResolvedValue({ payment_status: 'zelle_pending_verification' });
    render(<ZellePaymentPanel referenceCode="EEL-2026-ABCD1234" />);
    expect(await screen.findByText('$375.00')).toBeTruthy();
    expect(screen.getByText('pay@example.com')).toBeTruthy();
    expect(screen.getByText(/Demo mode/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /i've sent the payment/i }));
    await waitFor(() => expect(api.reportZelleSent).toHaveBeenCalledWith('EEL-2026-ABCD1234', ''));
    expect(await screen.findByRole('status')).toBeTruthy();
  });
});
