import { useState, useEffect } from 'react';
import api from '../../utils/api.js';
import useUIStore from '../../stores/uiStore.js';
import { formatCurrency, getInitials, getAvatarColor, getStageLabel } from '../../utils/formatters.js';
import { Plus, GripVertical, X } from 'lucide-react';

const STAGES = ['lead', 'qualified', 'demo', 'proposal', 'negotiation', 'closed_won', 'closed_lost'];
const STAGE_COLORS = { lead: '#64748b', qualified: '#6366f1', demo: '#f59e0b', proposal: '#3b82f6', negotiation: '#a855f7', closed_won: '#22c55e', closed_lost: '#ef4444' };

export default function PipelinePage() {
  const [pipeline, setPipeline] = useState({});
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ title: '', value: '', contact: '', stage: 'lead' });
  const addToast = useUIStore((s) => s.addToast);

  useEffect(() => {
    const load = async () => {
      try {
        const [pipRes, statsRes, contactsRes] = await Promise.all([
          api.get('/deals/pipeline'),
          api.get('/deals/stats'),
          api.get('/contacts', { params: { limit: 100 } }),
        ]);
        setPipeline(pipRes.data.data);
        setStats(statsRes.data.data);
        setContacts(contactsRes.data.data);
      } catch (err) {
        addToast({ type: 'error', message: 'Failed to load pipeline' });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const moveDeal = async (dealId, newStage) => {
    try {
      await api.put(`/deals/${dealId}/stage`, { stage: newStage });
      // Reload pipeline
      const { data } = await api.get('/deals/pipeline');
      setPipeline(data.data);
      addToast({ type: 'success', message: `Deal moved to ${getStageLabel(newStage)}` });
    } catch (err) {
      addToast({ type: 'error', message: 'Failed to move deal' });
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/deals', { ...form, value: parseFloat(form.value) });
      addToast({ type: 'success', message: 'Deal created!' });
      setShowForm(false);
      setForm({ title: '', value: '', contact: '', stage: 'lead' });
      const { data } = await api.get('/deals/pipeline');
      setPipeline(data.data);
    } catch (err) {
      addToast({ type: 'error', message: err.response?.data?.error || 'Failed to create deal' });
    }
  };

  const handleDragStart = (e, dealId) => {
    e.dataTransfer.setData('dealId', dealId);
  };

  const handleDrop = (e, stage) => {
    e.preventDefault();
    const dealId = e.dataTransfer.getData('dealId');
    if (dealId) moveDeal(dealId, stage);
  };

  const handleDragOver = (e) => e.preventDefault();

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--space-12)' }}><div className="spinner spinner-lg" /></div>;

  return (
    <div className="page-enter">
      <div className="page-header">
        <div>
          <h1>Sales Pipeline</h1>
          {stats && (
            <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-sm)', marginTop: 'var(--space-1)' }}>
              {stats.openDeals} open deals · {formatCurrency(stats.pipelineValue)} pipeline value · {stats.winRate}% win rate
            </p>
          )}
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)} id="add-deal-btn">
          <Plus size={16} /> Add Deal
        </button>
      </div>

      {/* Kanban Board */}
      <div className="kanban-board">
        {STAGES.map((stage) => {
          const col = pipeline[stage] || { deals: [], count: 0, totalValue: 0 };
          return (
            <div
              key={stage}
              className="kanban-column"
              onDrop={(e) => handleDrop(e, stage)}
              onDragOver={handleDragOver}
            >
              <div className="kanban-column-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: STAGE_COLORS[stage] }} />
                  <span className="kanban-column-title">{getStageLabel(stage)}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <span className="kanban-column-count">{col.count}</span>
                  <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{formatCurrency(col.totalValue)}</span>
                </div>
              </div>
              <div className="kanban-column-body">
                {col.deals.map((deal) => (
                  <div
                    key={deal._id}
                    className="kanban-card"
                    draggable
                    onDragStart={(e) => handleDragStart(e, deal._id)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-1)' }}>
                      <GripVertical size={12} style={{ color: 'var(--text-muted)', cursor: 'grab' }} />
                      <span className="kanban-card-title" style={{ flex: 1 }}>{deal.title}</span>
                    </div>
                    <div className="kanban-card-meta">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                        {deal.contact && (
                          <>
                            <div className="avatar avatar-sm" style={{ background: getAvatarColor(deal.contact.firstName), fontSize: '9px' }}>
                              {getInitials(deal.contact.firstName, deal.contact.lastName)}
                            </div>
                            <span>{deal.contact.firstName} {deal.contact.lastName?.[0]}.</span>
                          </>
                        )}
                      </div>
                      <span className="kanban-card-value">{formatCurrency(deal.value)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Deal Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Deal</h2>
              <button className="btn btn-ghost btn-icon" onClick={() => setShowForm(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleCreate}>
              <div className="modal-body">
                <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
                  <label className="form-label">Deal Title *</label>
                  <input className="form-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required placeholder="e.g. Acme Corp Enterprise License" />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                  <div className="form-group">
                    <label className="form-label">Value ($) *</label>
                    <input type="number" className="form-input" value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} required min="0" step="100" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Stage</label>
                    <select className="form-input" value={form.stage} onChange={(e) => setForm({ ...form, stage: e.target.value })}>
                      {STAGES.slice(0, 5).map(s => <option key={s} value={s}>{getStageLabel(s)}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Contact *</label>
                  <select className="form-input" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} required>
                    <option value="">Select a contact</option>
                    {contacts.map(c => <option key={c._id} value={c._id}>{c.firstName} {c.lastName} — {c.companyName || c.email}</option>)}
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create Deal</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
