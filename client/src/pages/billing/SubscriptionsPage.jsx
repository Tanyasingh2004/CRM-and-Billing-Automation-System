import { useState, useEffect } from 'react';
import api from '../../utils/api.js';
import useUIStore from '../../stores/uiStore.js';
import { formatCurrency, formatDate, getStatusBadgeClass } from '../../utils/formatters.js';
import { CreditCard, Pause, Play, XCircle } from 'lucide-react';

export default function SubscriptionsPage() {
  const [subs, setSubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const addToast = useUIStore((s) => s.addToast);

  const load = async () => {
    setLoading(true);
    try {
      const params = { limit: 50 };
      if (filter) params.status = filter;
      const { data } = await api.get('/subscriptions', { params });
      setSubs(data.data);
    } catch { addToast({ type: 'error', message: 'Failed to load subscriptions' }); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, [filter]);

  const cancelSub = async (id) => {
    if (!confirm('Cancel this subscription?')) return;
    try { await api.post(`/subscriptions/${id}/cancel`, { immediate: false }); addToast({ type: 'success', message: 'Subscription will cancel at period end' }); load(); }
    catch { addToast({ type: 'error', message: 'Failed' }); }
  };

  const pauseSub = async (id) => {
    try { await api.post(`/subscriptions/${id}/pause`); addToast({ type: 'success', message: 'Subscription paused' }); load(); }
    catch { addToast({ type: 'error', message: 'Failed' }); }
  };

  const resumeSub = async (id) => {
    try { await api.post(`/subscriptions/${id}/resume`); addToast({ type: 'success', message: 'Subscription resumed' }); load(); }
    catch { addToast({ type: 'error', message: 'Failed' }); }
  };

  const statuses = ['', 'active', 'trialing', 'past_due', 'paused', 'canceled'];

  return (
    <div className="page-enter">
      <div className="page-header"><h1>Subscriptions</h1></div>
      <div className="filter-bar">
        {statuses.map(s => <button key={s || 'all'} className={`filter-pill ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>{s ? s.replace('_', ' ').charAt(0).toUpperCase() + s.replace('_', ' ').slice(1) : 'All'}</button>)}
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {loading ? <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--space-12)' }}><div className="spinner spinner-lg" /></div> :
        subs.length === 0 ? <div className="empty-state"><h3>No subscriptions</h3><p>Subscriptions will appear here when customers subscribe to plans.</p></div> :
        <table className="data-table" id="subs-table">
          <thead><tr><th>Customer</th><th>Plan</th><th>Status</th><th>MRR</th><th>Period End</th><th>Actions</th></tr></thead>
          <tbody>
            {subs.map(sub => (
              <tr key={sub._id}>
                <td style={{ fontWeight: 500 }}>{sub.customer?.firstName} {sub.customer?.lastName}</td>
                <td>{sub.plan?.name} <span style={{ color: 'var(--text-muted)', fontSize: 'var(--font-xs)' }}>({formatCurrency(sub.plan?.price)}/{sub.plan?.interval})</span></td>
                <td><span className={`badge ${getStatusBadgeClass(sub.status)}`}>{sub.status.replace('_', ' ')}</span></td>
                <td style={{ fontWeight: 600, color: 'var(--success)' }}>{formatCurrency(sub.mrr)}</td>
                <td style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>{formatDate(sub.currentPeriodEnd)}</td>
                <td>
                  <div style={{ display: 'flex', gap: 'var(--space-1)' }}>
                    {sub.status === 'active' && <button className="btn btn-ghost btn-sm" onClick={() => pauseSub(sub._id)} title="Pause"><Pause size={14} /></button>}
                    {sub.status === 'paused' && <button className="btn btn-ghost btn-sm" onClick={() => resumeSub(sub._id)} title="Resume"><Play size={14} /></button>}
                    {(sub.status === 'active' || sub.status === 'trialing') && <button className="btn btn-ghost btn-sm" onClick={() => cancelSub(sub._id)} title="Cancel" style={{ color: 'var(--error)' }}><XCircle size={14} /></button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>}
      </div>
    </div>
  );
}
