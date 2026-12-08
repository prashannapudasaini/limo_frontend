import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, AlertTriangle } from 'lucide-react';
import Badge from '../../components/common/Badge';
import BookingDetailModal from '../../components/admin/BookingDetailModal';
import { getCalendar, getBooking } from '../../services/api';
import { PageHeader, Card, Btn, ErrorNote, EmptyState, RefCode, cx } from '../../components/admin/ui';

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fmtTime = (t) => {
  if (!t) return '';
  const [h, m] = String(t).split(':').map(Number);
  const d = new Date();
  d.setHours(h || 0, m || 0);
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
};
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const STATUS_DOT = {
  'New Request': 'bg-sky-500',
  'Under Review': 'bg-amber-500',
  'Quote Sent': 'bg-violet-500',
  'Awaiting Customer Response': 'bg-orange-500',
  Confirmed: 'bg-emerald-600',
  'Chauffeur Dispatched': 'bg-indigo-600',
  Completed: 'bg-teal-600',
};

const AdminCalendarPage = () => {
  const [month, setMonth] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [day, setDay] = useState(() => iso(new Date()));
  const [data, setData] = useState({ bookings: [], conflicts: [] });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  // Grid starts on the Monday on/before the 1st and spans 6 weeks.
  const cells = useMemo(() => {
    const start = new Date(month);
    start.setDate(1 - ((month.getDay() + 6) % 7));
    return Array.from({ length: 42 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  }, [month]);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await getCalendar(iso(cells[0]), iso(cells[41])));
    } catch {
      setError('Could not load the calendar.');
    } finally {
      setLoading(false);
    }
  }, [cells]);

  useEffect(() => {
    load();
  }, [load]);

  const byDay = useMemo(() => {
    const m = {};
    for (const b of data.bookings || []) (m[b.pickup_date] ||= []).push(b);
    Object.values(m).forEach((l) => l.sort((a, b) => String(a.pickup_time).localeCompare(String(b.pickup_time))));
    return m;
  }, [data]);

  const conflictIds = useMemo(() => new Set((data.conflicts || []).flat()), [data]);
  const today = iso(new Date());
  const dayList = byDay[day] || [];

  const open = async (b) => {
    try {
      setSelected(await getBooking(b.id));
    } catch {
      setError(`Could not open ${b.reference_code}.`);
    }
  };

  const shift = (n) => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + n, 1));

  return (
    <div>
      <PageHeader
        title="Calendar"
        description="Every trip that is not cancelled, by pickup date. One vehicle, so overlapping trips are flagged."
        actions={
          <>
            <Btn size="sm" variant="ghost" onClick={() => { const d = new Date(); setMonth(new Date(d.getFullYear(), d.getMonth(), 1)); setDay(iso(d)); }}>Today</Btn>
            <Btn size="sm" onClick={() => shift(-1)} aria-label="Previous month"><ChevronLeft className="h-4 w-4" strokeWidth={1.5} /></Btn>
            <span className="w-36 text-center text-sm font-medium tabular-nums">{month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
            <Btn size="sm" onClick={() => shift(1)} aria-label="Next month"><ChevronRight className="h-4 w-4" strokeWidth={1.5} /></Btn>
          </>
        }
      />

      {error && <div className="mb-4"><ErrorNote onRetry={load}>{error}</ErrorNote></div>}
      {(data.conflicts || []).length > 0 && (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <AlertTriangle className="h-4 w-4" strokeWidth={1.5} />
          {data.conflicts.length} overlapping {data.conflicts.length === 1 ? 'pair' : 'pairs'} of trips this view. The vehicle can't be in two places.
        </div>
      )}

      <div className="grid gap-4 xl:grid-cols-[1fr_340px]">
        <div className={cx('overflow-hidden rounded-xl border border-luxury-border bg-luxury-card', loading && 'opacity-60')}>
          <div className="grid grid-cols-7 border-b border-luxury-border">
            {WEEKDAYS.map((w) => <div key={w} className="px-2 py-2 text-xs text-luxury-textMuted">{w}</div>)}
          </div>
          <div className="grid grid-cols-7">
            {cells.map((d) => {
              const key = iso(d);
              const list = byDay[key] || [];
              const inMonth = d.getMonth() === month.getMonth();
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDay(key)}
                  className={cx(
                    'flex min-h-[96px] flex-col items-stretch justify-start border-b border-r border-luxury-border p-1.5 text-left transition-colors [&:nth-child(7n)]:border-r-0',
                    key === day ? 'bg-luxury-gold/5 shadow-[inset_0_0_0_1px_rgb(var(--lx-gold)/0.35)]' : 'hover:bg-luxury-elevated/50',
                    !inMonth && 'bg-luxury-bg/60'
                  )}
                >
                  <div className={cx('mb-1 flex h-6 w-6 items-center justify-center rounded-full text-xs tabular-nums', key === today ? 'bg-luxury-gold text-white' : inMonth ? 'text-luxury-textPrimary' : 'text-luxury-textMuted')}>
                    {d.getDate()}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    {list.slice(0, 3).map((b) => (
                      <div key={b.id} className={cx('flex items-center gap-1 truncate rounded px-1 text-[11px] leading-5', conflictIds.has(b.id) ? 'bg-amber-50 text-amber-900' : 'text-luxury-textSecondary')}>
                        <span className={cx('h-1.5 w-1.5 shrink-0 rounded-full', STATUS_DOT[b.status] || 'bg-stone-400')} />
                        <span className="tabular-nums">{fmtTime(b.pickup_time)}</span>
                        <span className="truncate">{b.full_name}</span>
                      </div>
                    ))}
                    {list.length > 3 && <div className="px-1 text-[11px] text-luxury-textMuted">+{list.length - 3} more</div>}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <Card title={new Date(`${day}T00:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} bodyClassName="px-0 pb-0">
          {dayList.length === 0 ? (
            <EmptyState title="No trips this day" />
          ) : (
            <ul>
              {dayList.map((b) => (
                <li key={b.id}>
                  <button type="button" onClick={() => open(b)} className="block w-full border-t border-luxury-border px-5 py-3 text-left hover:bg-luxury-elevated/60">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium tabular-nums">{fmtTime(b.pickup_time)}</span>
                      <span className="truncate text-sm">{b.full_name}</span>
                      {conflictIds.has(b.id) && <AlertTriangle className="h-3.5 w-3.5 text-amber-700" strokeWidth={1.5} aria-label="Overlaps another trip" />}
                    </div>
                    <div className="mt-0.5 truncate text-xs text-luxury-textSecondary">{b.pickup_location} to {b.dropoff_location}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <Badge size="xs">{b.status}</Badge>
                      <RefCode>{b.reference_code}</RefCode>
                    </div>
                  </button>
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
          onUpdated={(u) => { setSelected(u); load(); }}
          onDeleted={() => { setSelected(null); load(); }}
        />
      )}
    </div>
  );
};

export default AdminCalendarPage;
