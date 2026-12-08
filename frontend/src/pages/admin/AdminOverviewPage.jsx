import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, Plane, RefreshCw, Users } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import Badge from '../../components/common/Badge';
import BookingDetailModal from '../../components/admin/BookingDetailModal';
import { getOverview, updateBookingStatus } from '../../services/api';
import { PageHeader, Card, Stat, Btn, EmptyState, ErrorNote, Skeleton, RefCode, money, shortDate } from '../../components/admin/ui';

const pct = (cur, prev) => {
  if (!prev) return cur ? 'No revenue last month' : 'Same as last month';
  const d = Math.round(((cur - prev) / prev) * 100);
  return `${d >= 0 ? '+' : ''}${d}% vs last month`;
};

const fmtTime = (t) => {
  if (!t) return '';
  const [h, m] = String(t).split(':').map(Number);
  const d = new Date();
  d.setHours(h || 0, m || 0);
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
};

// The moment: the next trip, set like a ticket.
const NextPickup = ({ b, onOpen }) => {
  if (!b) {
    return (
      <Card title="Next pickup" className="h-full">
        <EmptyState icon={Clock} title="No confirmed trips ahead" body="Confirmed and dispatched bookings show here." />
      </Card>
    );
  }
  return (
    <Card title="Next pickup" className="h-full" action={<RefCode>{b.reference_code}</RefCode>}>
      <div className="flex items-baseline gap-3">
        <div className="text-2xl font-semibold tabular-nums">{fmtTime(b.pickup_time)}</div>
        <div className="text-sm text-luxury-textSecondary">{shortDate(b.pickup_date)}</div>
      </div>
      <div className="mt-4 grid grid-cols-[16px_1fr] gap-x-3 gap-y-2 text-sm">
        <MapPin className="mt-0.5 h-4 w-4 text-luxury-textMuted" strokeWidth={1.5} />
        <div>
          <div className="text-luxury-textPrimary">{b.pickup_location}</div>
          <div className="text-luxury-textSecondary">to {b.dropoff_location}</div>
        </div>
        <Users className="mt-0.5 h-4 w-4 text-luxury-textMuted" strokeWidth={1.5} />
        <div className="text-luxury-textPrimary">
          {b.passenger_name || b.full_name}
          <span className="text-luxury-textSecondary"> · {b.passengers || 1} pax</span>
        </div>
        {b.flight_number && (
          <>
            <Plane className="mt-0.5 h-4 w-4 text-luxury-textMuted" strokeWidth={1.5} />
            <div className="text-luxury-textPrimary">{[b.airline, b.flight_number].filter(Boolean).join(' ')}</div>
          </>
        )}
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-dashed border-luxury-border pt-4">
        <Badge>{b.status}</Badge>
        <Btn size="sm" onClick={() => onOpen(b)}>Open booking</Btn>
      </div>
    </Card>
  );
};

const RevenueChart = ({ data, currency }) => {
  const rows = (data || []).map((w) => ({
    label: new Date(`${w.week_start}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    total: Number(w.total) || 0,
    trips: w.trips,
  }));
  const hasData = rows.some((r) => r.total > 0);
  return (
    <Card title="Revenue, last 12 weeks" action={<span className="text-xs text-luxury-textMuted">Completed trips by pickup week</span>} className="h-full">
      {!hasData ? (
        <EmptyState title="No completed trips in this period" body="Revenue appears once trips are marked completed." />
      ) : (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={rows} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
              <CartesianGrid stroke="rgb(var(--lx-border))" vertical={false} />
              <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: 'rgb(var(--lx-text-muted))', fontSize: 11, fontFamily: 'ui-monospace, monospace' }} interval="preserveStartEnd" />
              <YAxis tickLine={false} axisLine={false} width={56} tick={{ fill: 'rgb(var(--lx-text-muted))', fontSize: 11, fontFamily: 'ui-monospace, monospace' }} tickFormatter={(v) => money(v, currency)} />
              <Tooltip
                cursor={{ stroke: 'rgb(var(--lx-border-light))' }}
                contentStyle={{ borderRadius: 8, border: '1px solid rgb(var(--lx-border))', fontSize: 12 }}
                formatter={(v, _n, p) => [`${money(v, currency)} · ${p.payload.trips} trips`, 'Revenue']}
              />
              <Line type="monotone" dataKey="total" stroke="rgb(var(--lx-gold))" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
};

const AdminOverviewPage = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await getOverview());
    } catch {
      setError('Could not load the overview. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const quickStatus = async (b, status) => {
    setBusyId(b.id);
    try {
      await updateBookingStatus(b.id, { status });
      await load();
    } catch {
      setError(`Could not update ${b.reference_code}.`);
    } finally {
      setBusyId(null);
    }
  };

  const c = data?.counts || {};
  const r = data?.revenue || {};
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div>
      <PageHeader
        title="Overview"
        description={today}
        actions={<Btn size="sm" onClick={load} disabled={loading}><RefreshCw className="h-3.5 w-3.5" strokeWidth={1.5} /> Refresh</Btn>}
      />

      {error && <div className="mb-4"><ErrorNote onRetry={load}>{error}</ErrorNote></div>}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {loading && !data ? (
          [0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-[92px] rounded-xl" />)
        ) : (
          <>
            <Stat label="New requests" value={c.new_requests ?? 0} hint="Not yet reviewed" tone={c.new_requests ? 'accent' : undefined} />
            <Stat label="Awaiting action" value={c.awaiting_action ?? 0} hint="Reviewing, quoted or waiting on customer" />
            <Stat label="Trips in next 7 days" value={c.upcoming_7d ?? 0} hint="Confirmed or dispatched" />
            <Stat label="Revenue this month" value={money(r.month, r.currency)} hint={pct(r.month || 0, r.prev_month || 0)} />
          </>
        )}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2"><RevenueChart data={data?.weekly_revenue} currency={r.currency} /></div>
        <NextPickup b={data?.next_pickup} onOpen={setSelected} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card
          className="lg:col-span-2"
          title="Needs action"
          action={<Link to="/admin/bookings" className="inline-flex items-center gap-1 text-xs text-luxury-gold hover:text-luxury-goldHover">All bookings <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} /></Link>}
          bodyClassName="px-0 pb-0"
        >
          {(data?.needs_action || []).length === 0 ? (
            <EmptyState title="Nothing waiting" body="New and in-review requests appear here, soonest pickup first." />
          ) : (
            <ul>
              {data.needs_action.map((b) => (
                <li key={b.id} className="flex flex-wrap items-center gap-3 border-t border-luxury-border px-5 py-3">
                  <button type="button" onClick={() => setSelected(b)} className="min-w-0 flex-1 text-left">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm text-luxury-textPrimary">{b.full_name}</span>
                      <RefCode>{b.reference_code}</RefCode>
                    </div>
                    <div className="truncate text-xs text-luxury-textSecondary">
                      {shortDate(b.pickup_date)} {fmtTime(b.pickup_time)} · {b.service_type || b.trip_type} · {b.pickup_location}
                    </div>
                  </button>
                  <Badge>{b.status}</Badge>
                  <div className="flex gap-2">
                    {b.status === 'New Request' && (
                      <Btn size="sm" variant="ghost" disabled={busyId === b.id} onClick={() => quickStatus(b, 'Under Review')}>Review</Btn>
                    )}
                    <Btn size="sm" variant="primary" disabled={busyId === b.id} onClick={() => quickStatus(b, 'Confirmed')}>Confirm</Btn>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card
          title="Recent messages"
          action={<Link to="/admin/messages" className="inline-flex items-center gap-1 text-xs text-luxury-gold hover:text-luxury-goldHover">Inbox <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} /></Link>}
          bodyClassName="px-0 pb-0"
        >
          {(data?.recent_messages || []).length === 0 ? (
            <EmptyState title="No messages" />
          ) : (
            <ul>
              {data.recent_messages.map((m) => (
                <li key={m.id} className="border-t border-luxury-border px-5 py-3">
                  <div className="flex items-center gap-2">
                    {!m.is_read && <span className="h-1.5 w-1.5 rounded-full bg-luxury-gold" />}
                    <span className="truncate text-sm text-luxury-textPrimary">{m.name}</span>
                    <span className="ml-auto shrink-0 text-xs text-luxury-textMuted">{shortDate(m.created_at)}</span>
                  </div>
                  <div className="truncate text-xs text-luxury-textSecondary">{m.subject || 'No subject'}</div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {selected && (
        <BookingDetailModal
          booking={selected}
          onClose={() => setSelected(null)}
          onUpdated={(u) => {
            setSelected(u);
            load();
          }}
          onDeleted={() => {
            setSelected(null);
            load();
          }}
        />
      )}
    </div>
  );
};

export default AdminOverviewPage;
