import React, { useState, useEffect } from 'react';
import { 
  Activity, Clock, User, Shield, Search, 
  RefreshCw, CheckCircle, AlertTriangle, KeyRound
} from 'lucide-react';
import Button from '../../components/common/Button';
import { getActivityLogs } from '../../services/api';

const AdminActivityPage = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const loadLogs = async () => {
    setLoading(true);
    try {
      const data = await getActivityLogs();
      setLogs(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load activity logs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const getActionBadge = (action) => {
    const act = (action || '').toLowerCase();
    if (act.includes('login')) {
      return 'bg-blue-950/50 text-blue-400 border-blue-800/60';
    }
    if (act.includes('delete') || act.includes('failed')) {
      return 'bg-red-950/50 text-red-400 border-red-800/60';
    }
    if (act.includes('status') || act.includes('booking')) {
      return 'bg-emerald-950/50 text-emerald-400 border-emerald-800/60';
    }
    if (act.includes('pricing') || act.includes('page') || act.includes('fleet') || act.includes('service')) {
      return 'bg-amber-950/50 text-amber-400 border-amber-800/60';
    }
    return 'bg-luxury-card text-luxury-gold border-luxury-gold/30';
  };

  const filteredLogs = logs.filter(l => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      (l.action && l.action.toLowerCase().includes(q)) ||
      (l.details && l.details.toLowerCase().includes(q)) ||
      (l.user_email && l.user_email.toLowerCase().includes(q)) ||
      (l.user_name && l.user_name.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-luxury-border">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-luxury-gold font-bold block mb-1">
            Security & Compliance Audit
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal text-luxury-textPrimary">
            Admin Activity Log
          </h1>
          <p className="text-xs text-luxury-textSecondary mt-1">
            Immutable audit trail of administrator sessions, booking updates, CMS revisions, and fleet operations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={loadLogs}
            loading={loading}
            className="text-xs"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Refresh Logs
          </Button>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-luxury-surface border border-luxury-border rounded-xl p-4 flex items-center justify-between gap-4 shadow-luxury">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-luxury-textMuted absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search activity by user, action type, or affected record..."
            className="w-full bg-luxury-card border border-luxury-border rounded-xl pl-10 pr-4 py-2 text-xs text-luxury-textPrimary placeholder-luxury-textMuted focus:outline-none focus:border-luxury-gold min-h-[40px]"
          />
        </div>

        <div className="text-xs text-luxury-textSecondary hidden sm:block">
          Showing <strong className="text-luxury-textPrimary">{filteredLogs.length}</strong> recorded events
        </div>
      </div>

      {/* Audit Table */}
      <div className="bg-luxury-surface border border-luxury-border rounded-2xl overflow-hidden shadow-luxury">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-luxury-card/80 border-b border-luxury-border text-luxury-textSecondary uppercase tracking-wider font-semibold">
                <th className="py-3.5 px-4">Action</th>
                <th className="py-3.5 px-4">Administrator</th>
                <th className="py-3.5 px-4">Affected Record / Details</th>
                <th className="py-3.5 px-4">IP Address</th>
                <th className="py-3.5 px-4 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-luxury-border/60">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-luxury-textMuted">
                    No activity logs recorded.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-luxury-card/40 transition-colors">
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono tracking-wider uppercase border ${getActionBadge(log.action)}`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-luxury-textPrimary flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-luxury-gold/70" />
                        <span>{log.user_name || 'Admin'}</span>
                      </div>
                      <div className="text-luxury-textMuted text-[11px] font-mono">
                        {log.user_email}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 max-w-md">
                      <div className="text-luxury-textSecondary leading-relaxed">
                        {log.details}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px] text-luxury-textMuted whitespace-nowrap">
                      {log.ip_address || '127.0.0.1'}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap text-luxury-textMuted text-[11px]">
                      <div className="font-medium text-luxury-textPrimary">
                        {new Date(log.created_at).toLocaleDateString()}
                      </div>
                      <div>{new Date(log.created_at).toLocaleTimeString()}</div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminActivityPage;

