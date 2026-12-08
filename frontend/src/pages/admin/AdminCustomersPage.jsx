import React, { useCallback, useEffect, useState } from 'react';
import { Search, Mail, Phone } from 'lucide-react';
import Badge from '../../components/common/Badge';
import { getCustomers, getCustomer } from '../../services/api';
import { PageHeader, DataTable, FilterBar, Segmented, Drawer, ErrorNote, EmptyState, RefCode, inputCls, money, shortDate } from '../../components/admin/ui';

// Customers are a view over bookings, grouped by lower-cased email. No separate table.
const AdminCustomersPage = () => {
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('recent');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCustomers({ q: q || undefined, sort });
      setRows(data.customers || []);
    } catch {
      setError('Could not load customers.');
    } finally {
      setLoading(false);
    }
  }, [q, sort]);

  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  const openCustomer = async (c) => {
    setDetail({ customer: c, bookings: [] });
    setDetailLoading(true);
    try {
      setDetail(await getCustomer(c.email));
    } catch {
      setError(`Could not load ${c.email}.`);
    } finally {
      setDetailLoading(false);
    }
  };

  const columns = [
    { key: 'name', label: 'Customer', render: (r) => (
      <div className="min-w-0">
        <div className="truncate">{r.name}</div>
        <div className="truncate text-xs text-luxury-textSecondary">{r.email}</div>
      </div>
    ) },
    { key: 'phone', label: 'Phone', render: (r) => <span className="text-luxury-textSecondary">{r.phone || '—'}</span> },
    { key: 'trips', label: 'Trips', align: 'right' },
    { key: 'completed', label: 'Completed', align: 'right' },
    { key: 'total_spend', label: 'Spend', align: 'right', render: (r) => money(r.total_spend) },
    { key: 'last_trip', label: 'Last trip', render: (r) => <span className="text-luxury-textSecondary">{shortDate(r.last_trip)}</span> },
    { key: 'next_trip', label: 'Next trip', render: (r) => <span className="text-luxury-textSecondary">{shortDate(r.next_trip)}</span> },
  ];

  const c = detail?.customer;

  return (
    <div>
      <PageHeader title="Customers" description="Everyone who has requested a trip, grouped by email address" />

      <FilterBar>
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-luxury-textMuted" strokeWidth={1.5} />
          <input className={`${inputCls} pl-9`} placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search customers" />
        </div>
        <Segmented
          value={sort}
          onChange={setSort}
          options={[
            { value: 'recent', label: 'Most recent' },
            { value: 'trips', label: 'Most trips' },
            { value: 'spend', label: 'Highest spend' },
          ]}
        />
      </FilterBar>

      {error && <div className="mb-4"><ErrorNote onRetry={load}>{error}</ErrorNote></div>}

      <DataTable
        columns={columns}
        rows={rows}
        rowKey="email"
        loading={loading && rows.length === 0}
        onRowClick={openCustomer}
        empty={<EmptyState title={q ? 'No customers match' : 'No customers yet'} body={q ? 'Try a name, email or phone number.' : 'Customers appear after their first booking request.'} />}
      />

      <Drawer open={!!detail} onClose={() => setDetail(null)} title={c?.name || 'Customer'}>
        {c && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2 text-sm">
              <a href={`mailto:${c.email}`} className="inline-flex items-center gap-2 text-luxury-gold hover:text-luxury-goldHover"><Mail className="h-4 w-4" strokeWidth={1.5} />{c.email}</a>
              {c.phone && <a href={`tel:${c.phone}`} className="inline-flex items-center gap-2 text-luxury-textPrimary"><Phone className="h-4 w-4 text-luxury-textMuted" strokeWidth={1.5} />{c.phone}</a>}
            </div>
            <dl className="grid grid-cols-3 gap-4 rounded-xl border border-luxury-border p-4">
              <div><dt className="text-xs text-luxury-textSecondary">Trips</dt><dd className="text-lg font-semibold tabular-nums">{c.trips}</dd></div>
              <div><dt className="text-xs text-luxury-textSecondary">Completed</dt><dd className="text-lg font-semibold tabular-nums">{c.completed}</dd></div>
              <div><dt className="text-xs text-luxury-textSecondary">Spend</dt><dd className="text-lg font-semibold tabular-nums">{money(c.total_spend)}</dd></div>
            </dl>
            <div>
              <h3 className="mb-2 text-sm font-medium">Trip history</h3>
              {detailLoading && <div className="text-sm text-luxury-textSecondary">Loading</div>}
              <ul className="flex flex-col divide-y divide-luxury-border rounded-xl border border-luxury-border">
                {(detail.bookings || []).map((b) => (
                  <li key={b.id} className="px-4 py-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm tabular-nums">{shortDate(b.pickup_date)}</span>
                      <Badge size="xs">{b.status}</Badge>
                    </div>
                    <div className="mt-0.5 truncate text-xs text-luxury-textSecondary">{b.pickup_location} to {b.dropoff_location}</div>
                    <div className="mt-1 flex items-center justify-between">
                      <RefCode>{b.reference_code}</RefCode>
                      <span className="text-xs tabular-nums text-luxury-textSecondary">{money(b.amount)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
};

export default AdminCustomersPage;
