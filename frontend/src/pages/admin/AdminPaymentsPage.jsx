import React, { useCallback, useEffect, useState } from 'react';
import Badge from '../../components/common/Badge';
import BookingDetailModal from '../../components/admin/BookingDetailModal';
import { getPayments, getBooking } from '../../services/api';
import { PageHeader, Card, Stat, DataTable, FilterBar, Segmented, ErrorNote, EmptyState, RefCode, money, shortDate } from '../../components/admin/ui';

const AdminPaymentsPage = () => {
  const [status, setStatus] = useState('all');
  const [data, setData] = useState({ summary: {}, rows: [], events: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await getPayments({ status: status === 'all' ? undefined : status }));
    } catch {
      setError('Could not load payments.');
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    load();
  }, [load]);

  const s = data.summary || {};
  const open = async (r) => {
    try {
      setSelected(await getBooking(r.id));
    } catch {
      setError(`Could not open ${r.reference_code}.`);
    }
  };

  const columns = [
    { key: 'pickup_date', label: 'Trip date', render: (r) => <span className="tabular-nums">{shortDate(r.pickup_date)}</span> },
    { key: 'reference_code', label: 'Reference', render: (r) => <RefCode>{r.reference_code}</RefCode> },
    { key: 'full_name', label: 'Customer', render: (r) => <span className="block max-w-[200px] truncate">{r.full_name}</span> },
    { key: 'payment_method', label: 'Method', render: (r) => <span className="text-luxury-textSecondary">{r.payment_method || '—'}</span> },
    { key: 'fare', label: 'Fare', align: 'right', render: (r) => money(r.fare) },
    { key: 'gratuity_amount', label: 'Gratuity', align: 'right', render: (r) => money(r.gratuity_amount) },
    { key: 'total', label: 'Total', align: 'right', render: (r) => <span className="font-medium">{money(r.total)}</span> },
    { key: 'payment_status', label: 'Status', render: (r) => <Badge size="xs">{r.payment_status || 'pending'}</Badge> },
  ];

  return (
    <div>
      <PageHeader title="Payments" description="Fares and gratuities per trip. Card payments are only marked paid by a verified Stripe webhook." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Collected this month" value={money(s.collected_month, s.currency)} hint="Paid trips dated this month" tone="accent" />
        <Stat label="Outstanding" value={money(s.outstanding, s.currency)} hint={`${s.outstanding_count ?? 0} confirmed or completed trips unpaid`} />
        <Stat label="Gratuities this month" value={money(s.gratuity_month, s.currency)} hint={`${money(s.gratuity_card_month, s.currency)} card · ${money(s.gratuity_cash_month, s.currency)} cash`} />
        <Stat label="Average fare" value={money(s.avg_fare, s.currency)} hint="Completed trips, last 90 days" />
      </div>

      <div className="mt-6">
        <FilterBar>
          <Segmented
            value={status}
            onChange={setStatus}
            options={[
              { value: 'all', label: 'All' },
              { value: 'pending', label: 'Pending' },
              { value: 'paid', label: 'Paid' },
              { value: 'refunded', label: 'Refunded' },
              { value: 'failed', label: 'Failed' },
            ]}
          />
        </FilterBar>
        {error && <div className="mb-4"><ErrorNote onRetry={load}>{error}</ErrorNote></div>}
        <DataTable columns={columns} rows={data.rows || []} loading={loading && !(data.rows || []).length} onRowClick={open} empty={<EmptyState title="No payments match this filter" />} />
      </div>

      <Card title="Stripe webhook log" className="mt-6" action={<span className="text-xs text-luxury-textMuted">Each event is processed once</span>} bodyClassName="px-0 pb-0">
        {(data.events || []).length === 0 ? (
          <EmptyState title="No Stripe events received" body="Events appear here once Stripe is connected and sends webhooks." />
        ) : (
          <ul>
            {data.events.map((e) => (
              <li key={e.id} className="flex items-center gap-3 border-t border-luxury-border px-5 py-2.5 text-sm">
                <span className="w-40 shrink-0 font-mono text-xs text-luxury-textSecondary">{e.event_type}</span>
                <RefCode>{e.reference_code || '—'}</RefCode>
                <span className="ml-auto tabular-nums">{money(e.amount, e.currency || 'USD')}</span>
                <span className="w-28 text-right text-xs text-luxury-textMuted">{shortDate(e.received_at)}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {selected && (
        <BookingDetailModal
          booking={selected}
          onClose={() => setSelected(null)}
          onUpdated={(u) => { setSelected(u); load(); }}
          onDeleted={() => { setSelected(null); load(); }}
        />
      )}
    </div>
  );
};

export default AdminPaymentsPage;
