import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Printer } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import { getReportSummary } from '../../services/api';
import { PageHeader, Card, Stat, Btn, Segmented, ErrorNote, EmptyState, money } from '../../components/admin/ui';

const iso = (d) => d.toISOString().slice(0, 10);
const PERIODS = {
  '30d': { label: 'Last 30 days', from: () => { const d = new Date(); d.setDate(d.getDate() - 29); return d; } },
  '90d': { label: 'Last 90 days', from: () => { const d = new Date(); d.setDate(d.getDate() - 89); return d; } },
  ytd: { label: 'Year to date', from: () => new Date(new Date().getFullYear(), 0, 1) },
  '12m': { label: 'Last 12 months', from: () => { const d = new Date(); d.setMonth(d.getMonth() - 11, 1); return d; } },
};

// Ranked list with thin bars: secondary data, smaller and different in kind from the main chart.
const Ranked = ({ rows, value = 'trips', fmt = (v) => v }) => {
  const max = Math.max(1, ...rows.map((r) => Number(r[value]) || 0));
  if (!rows.length) return <EmptyState title="No data for this period" />;
  return (
    <ul className="flex flex-col gap-3">
      {rows.map((r) => (
        <li key={r.label}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="truncate">{r.label}</span>
            <span className="shrink-0 tabular-nums text-luxury-textSecondary">{fmt(r[value])}</span>
          </div>
          <div className="mt-1 h-1 rounded-full bg-luxury-elevated">
            <div className="h-1 rounded-full bg-luxury-textMuted" style={{ width: `${(Number(r[value]) / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
};

const AdminReportsPage = () => {
  const [period, setPeriod] = useState('90d');
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const range = useMemo(() => ({ from: iso(PERIODS[period].from()), to: iso(new Date()) }), [period]);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await getReportSummary(range));
    } catch {
      setError('Could not load the report.');
    } finally {
      setLoading(false);
    }
  }, [range]);

  useEffect(() => {
    load();
  }, [load]);

  const t = data?.totals || {};
  const months = (data?.revenue_by_month || []).map((m) => ({
    ...m,
    label: new Date(`${m.month}-01T00:00:00`).toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
    revenue: Number(m.revenue) || 0,
  }));
  const lastIdx = months.length - 1;

  return (
    <div>
      <PageHeader
        title="Reports"
        description={`${PERIODS[period].label} · ${range.from} to ${range.to}`}
        actions={
          <>
            <Segmented value={period} onChange={setPeriod} options={Object.entries(PERIODS).map(([value, p]) => ({ value, label: p.label }))} />
            <Btn size="sm" onClick={() => window.print()}><Printer className="h-3.5 w-3.5" strokeWidth={1.5} /> Print or save PDF</Btn>
          </>
        }
      />

      {error && <div className="mb-4"><ErrorNote onRetry={load}>{error}</ErrorNote></div>}

      <div className={loading ? 'opacity-60' : ''}>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Stat label="Revenue" value={money(t.revenue)} hint={`${t.completed ?? 0} completed trips`} tone="accent" />
          <Stat label="Requests" value={t.requests ?? 0} hint={`${t.cancelled ?? 0} cancelled`} />
          <Stat label="Conversion" value={`${Math.round((t.conversion_rate || 0) * 100)}%`} hint="Requests that reached confirmed or later" />
          <Stat label="Average fare" value={money(t.avg_fare)} hint={`${money(t.gratuity)} in gratuities`} />
        </div>

        <Card title="Revenue by month" className="mt-4" action={<span className="text-xs text-luxury-textMuted">Completed trips by pickup month</span>}>
          {months.every((m) => !m.revenue) ? (
            <EmptyState title="No completed trips in this period" />
          ) : (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={months} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
                  <CartesianGrid stroke="rgb(var(--lx-border))" vertical={false} />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: 'rgb(var(--lx-text-muted))', fontSize: 11, fontFamily: 'ui-monospace, monospace' }} />
                  <YAxis tickLine={false} axisLine={false} width={60} tick={{ fill: 'rgb(var(--lx-text-muted))', fontSize: 11, fontFamily: 'ui-monospace, monospace' }} tickFormatter={(v) => money(v)} />
                  <Tooltip cursor={{ fill: 'rgb(var(--lx-elevated))' }} contentStyle={{ borderRadius: 8, border: '1px solid rgb(var(--lx-border))', fontSize: 12 }} formatter={(v, _n, p) => [`${money(v)} · ${p.payload.trips} trips`, 'Revenue']} />
                  <Bar dataKey="revenue" radius={[4, 4, 0, 0]} maxBarSize={40}>
                    {months.map((m, i) => <Cell key={m.month} fill={i === lastIdx ? 'rgb(var(--lx-gold))' : 'rgb(var(--lx-border-light))'} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <Card title="Service mix"><Ranked rows={data?.by_service || []} /></Card>
          <Card title="Top pickup locations"><Ranked rows={data?.top_pickups || []} /></Card>
          <Card title="Request pipeline">
            <Ranked rows={(data?.status_breakdown || []).map((s) => ({ label: s.status, trips: s.count }))} />
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminReportsPage;
