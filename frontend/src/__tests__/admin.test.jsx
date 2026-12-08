import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import Badge from '../components/common/Badge';
import { AdminScopeContext } from '../components/admin/AdminScope';
import { money, shortDate } from '../components/admin/ui';

afterEach(cleanup);

describe('Badge', () => {
  it('keeps the public dark palette outside the admin', () => {
    const { container } = render(<Badge variant="confirmed">Confirmed</Badge>);
    expect(container.firstChild.className).toContain('bg-emerald-950/50');
  });

  it('uses the light palette inside the admin', () => {
    const { container } = render(
      <AdminScopeContext.Provider value><Badge variant="confirmed">Confirmed</Badge></AdminScopeContext.Provider>
    );
    expect(container.firstChild.className).toContain('bg-emerald-50');
  });

  it('derives the colour from status text in the admin', () => {
    const { container } = render(
      <AdminScopeContext.Provider value><Badge>Quote Sent</Badge></AdminScopeContext.Provider>
    );
    expect(container.firstChild.className).toContain('bg-violet-50');
  });

  it('does not derive colour from text on the public site (unchanged behaviour)', () => {
    const { container } = render(<Badge>Quote Sent</Badge>);
    expect(container.firstChild.className).toContain('bg-luxury-elevated');
  });
});

describe('formatters', () => {
  it('formats money as whole dollars and dashes for missing values', () => {
    expect(money(1234.5)).toBe('$1,235');
    expect(money(null)).toBe('—');
    expect(money('abc')).toBe('—');
  });
  it('formats plain dates without timezone drift', () => {
    expect(shortDate('2026-12-08')).toBe('Dec 8, 2026');
    expect(shortDate(null)).toBe('—');
  });
});

describe('dashboard stats', () => {
  it('surfaces errors instead of returning made-up numbers', async () => {
    vi.resetModules();
    vi.doMock('axios', () => {
      const inst = { get: vi.fn().mockRejectedValue(new Error('down')), interceptors: { request: { use: vi.fn() }, response: { use: vi.fn() } } };
      return { default: { create: () => inst } };
    });
    const { getDashboardStats } = await import('../services/api');
    await expect(getDashboardStats()).rejects.toThrow('down');
    vi.doUnmock('axios');
  });
});
