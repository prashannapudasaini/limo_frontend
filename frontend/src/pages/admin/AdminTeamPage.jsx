import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Check, Minus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Badge from '../../components/common/Badge';
import { getTeam, createTeamMember, updateTeamMember } from '../../services/api';
import { PageHeader, Card, DataTable, Btn, Drawer, Field, ErrorNote, inputCls, shortDate } from '../../components/admin/ui';

const ROLE_LABEL = { superadmin: 'Owner', manager: 'Admin', dispatcher: 'Dispatcher', chauffeur: 'Chauffeur' };
const ASSIGNABLE = ['manager', 'dispatcher', 'chauffeur'];

const MATRIX = [
  ['View bookings, calendar, customers, messages', true, true, true, false],
  ['Change booking status, add notes', true, true, true, false],
  ['Delete bookings, export CSV', true, true, false, false],
  ['Payments and reports', true, true, false, false],
  ['Fleet, pricing, website content, settings', true, true, false, false],
  ['Team and permissions', true, false, false, false],
];

const emptyForm = { full_name: '', email: '', role: 'dispatcher', password: '' };

const AdminTeamPage = () => {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows((await getTeam()).members || []);
    } catch {
      setError('Could not load the team.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const save = async () => {
    setSaving(true);
    setError(null);
    try {
      await createTeamMember(form);
      setForm(null);
      await load();
    } catch (e) {
      setError(e?.response?.data?.detail || 'Could not add this person.');
    } finally {
      setSaving(false);
    }
  };

  const patch = async (m, data) => {
    setError(null);
    try {
      await updateTeamMember(m.id, data);
      await load();
    } catch (e) {
      setError(e?.response?.data?.detail || 'Could not update this person.');
    }
  };

  const columns = [
    { key: 'full_name', label: 'Name', render: (r) => (
      <div>
        <div>{r.full_name}{r.id === user?.id && <span className="ml-2 text-xs text-luxury-textMuted">You</span>}</div>
        <div className="text-xs text-luxury-textSecondary">{r.email}</div>
      </div>
    ) },
    { key: 'role', label: 'Role', render: (r) =>
      r.role === 'superadmin' || r.id === user?.id ? (
        <span>{ROLE_LABEL[r.role]}</span>
      ) : (
        <select className={`${inputCls} h-8 w-36`} value={r.role} onChange={(e) => patch(r, { role: e.target.value })} onClick={(e) => e.stopPropagation()} aria-label={`Role for ${r.full_name}`}>
          {ASSIGNABLE.map((ro) => <option key={ro} value={ro}>{ROLE_LABEL[ro]}</option>)}
        </select>
      ) },
    { key: 'status', label: 'Status', render: (r) => <Badge size="xs" variant={r.status === 'active' ? 'confirmed' : 'cancelled'}>{r.status}</Badge> },
    { key: 'last_login', label: 'Last sign-in', render: (r) => <span className="text-luxury-textSecondary">{r.last_login ? shortDate(r.last_login) : 'Never'}</span> },
    { key: 'actions', label: '', align: 'right', render: (r) =>
      r.role === 'superadmin' || r.id === user?.id ? null : r.status === 'active' ? (
        <Btn size="sm" variant="danger" onClick={() => window.confirm(`Suspend ${r.full_name}? They are signed out at their next request.`) && patch(r, { status: 'suspended' })}>Suspend</Btn>
      ) : (
        <Btn size="sm" onClick={() => patch(r, { status: 'active' })}>Reactivate</Btn>
      ) },
  ];

  return (
    <div>
      <PageHeader
        title="Team & permissions"
        description="Who can sign in to the admin panel and what each role can do"
        actions={<Btn variant="primary" size="sm" onClick={() => setForm(emptyForm)}><Plus className="h-3.5 w-3.5" strokeWidth={1.5} /> Add person</Btn>}
      />
      {error && <div className="mb-4"><ErrorNote>{error}</ErrorNote></div>}

      <DataTable columns={columns} rows={rows} loading={loading} />

      <Card title="What each role can do" className="mt-6" bodyClassName="px-0 pb-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-luxury-border text-left text-xs text-luxury-textSecondary">
                <th className="h-10 px-5 font-medium">Permission</th>
                {['Owner', 'Admin', 'Dispatcher', 'Chauffeur'].map((h) => <th key={h} className="h-10 px-4 text-center font-medium">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {MATRIX.map(([label, ...cells]) => (
                <tr key={label} className="border-b border-luxury-border last:border-0">
                  <td className="h-11 px-5">{label}</td>
                  {cells.map((ok, i) => (
                    <td key={i} className="px-4 text-center">
                      {ok ? <Check className="mx-auto h-4 w-4 text-emerald-700" strokeWidth={1.5} aria-label="Allowed" /> : <Minus className="mx-auto h-4 w-4 text-luxury-textMuted" strokeWidth={1.5} aria-label="Not allowed" />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Drawer
        open={!!form}
        onClose={() => setForm(null)}
        title="Add person"
        footer={
          <>
            <Btn onClick={() => setForm(null)}>Cancel</Btn>
            <Btn variant="primary" onClick={save} disabled={saving || !form?.full_name || !form?.email || (form?.password || '').length < 12}>Add person</Btn>
          </>
        }
      >
        {form && (
          <div className="flex flex-col gap-4">
            <Field label="Full name"><input className={inputCls} value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} /></Field>
            <Field label="Email"><input type="email" className={inputCls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
            <Field label="Role">
              <select className={inputCls} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                {ASSIGNABLE.map((ro) => <option key={ro} value={ro}>{ROLE_LABEL[ro]}</option>)}
              </select>
            </Field>
            <Field label="Temporary password" hint="At least 12 characters. Share it privately; they can change it with the reset link.">
              <input type="password" autoComplete="new-password" className={inputCls} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </Field>
          </div>
        )}
      </Drawer>
    </div>
  );
};

export default AdminTeamPage;
