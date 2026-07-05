import { useState, useEffect } from 'react';
import api from '../../utils/api.js';
import useUIStore from '../../stores/uiStore.js';
import { formatDate, formatRelativeDate } from '../../utils/formatters.js';
import { Phone, Mail, Calendar, FileText, CheckCircle, Clock, AlertCircle, Plus, X, Check } from 'lucide-react';

const typeIcons = { call: Phone, email: Mail, meeting: Calendar, task: FileText, note: FileText, follow_up: Clock };
const priorityColors = { low: 'var(--text-muted)', medium: 'var(--info)', high: 'var(--warning)', urgent: 'var(--error)' };

export default function ActivitiesPage() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [showCompleted, setShowCompleted] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ type: 'task', title: '', description: '', priority: 'medium', dueDate: '' });
  const addToast = useUIStore((s) => s.addToast);

  const load = async () => {
    setLoading(true);
    try {
      const params = { limit: 50, sort: 'dueDate' };
      if (filter) params.type = filter;
      if (!showCompleted) params.isCompleted = 'false';
      const [actRes, contactsRes] = await Promise.all([
        api.get('/activities', { params }),
        api.get('/contacts', { params: { limit: 100 } }),
      ]);
      setActivities(actRes.data.data);
      setContacts(contactsRes.data.data);
    } catch (err) {
      addToast({ type: 'error', message: 'Failed to load activities' });
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, [filter, showCompleted]);

  const completeActivity = async (id) => {
    try {
      await api.put(`/activities/${id}/complete`);
      addToast({ type: 'success', message: 'Activity completed!' });
      load();
    } catch (err) {
      addToast({ type: 'error', message: 'Failed to complete activity' });
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/activities', { ...form, contact: form.contact || undefined });
      addToast({ type: 'success', message: 'Activity created!' });
      setShowForm(false);
      setForm({ type: 'task', title: '', description: '', priority: 'medium', dueDate: '' });
      load();
    } catch (err) {
      addToast({ type: 'error', message: err.response?.data?.error || 'Failed to create activity' });
    }
  };

  const types = ['', 'call', 'email', 'meeting', 'task', 'follow_up'];

  return (
    <div className="page-enter">
      <div className="page-header">
        <h1>Activities</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(true)} id="add-activity-btn"><Plus size={16} /> Log Activity</button>
      </div>

      <div className="filter-bar">
        {types.map(t => (
          <button key={t || 'all'} className={`filter-pill ${filter === t ? 'active' : ''}`} onClick={() => setFilter(t)}>
            {t ? t.charAt(0).toUpperCase() + t.slice(1).replace('_', ' ') : 'All'}
          </button>
        ))}
        <button className={`filter-pill ${showCompleted ? 'active' : ''}`} onClick={() => setShowCompleted(!showCompleted)} style={{ marginLeft: 'auto' }}>
          <CheckCircle size={12} /> Show Completed
        </button>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--space-12)' }}><div className="spinner spinner-lg" /></div>
      ) : activities.length === 0 ? (
        <div className="card empty-state">
          <h3>No activities</h3>
          <p>All caught up! Log a new activity to track your interactions.</p>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>Log Activity</button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {activities.map((a) => {
            const Icon = typeIcons[a.type] || FileText;
            const isOverdue = !a.isCompleted && a.dueDate && new Date(a.dueDate) < new Date();
            return (
              <div key={a._id} className="card" style={{
                padding: 'var(--space-4)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-4)',
                opacity: a.isCompleted ? 0.6 : 1,
                borderLeft: `3px solid ${isOverdue ? 'var(--error)' : priorityColors[a.priority]}`,
              }}>
                {!a.isCompleted ? (
                  <button className="btn btn-ghost btn-icon" onClick={() => completeActivity(a._id)} title="Mark complete" style={{ color: 'var(--text-muted)' }}>
                    <div style={{ width: 20, height: 20, borderRadius: '50%', border: '2px solid currentColor' }} />
                  </button>
                ) : (
                  <CheckCircle size={20} style={{ color: 'var(--success)', flexShrink: 0 }} />
                )}
                <Icon size={16} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500, textDecoration: a.isCompleted ? 'line-through' : 'none' }}>{a.title}</div>
                  {a.description && <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginTop: 2 }}>{a.description}</div>}
                  <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginTop: 4, display: 'flex', gap: 'var(--space-3)' }}>
                    {a.contact && <span>{a.contact.firstName} {a.contact.lastName}</span>}
                    {a.dueDate && <span style={{ color: isOverdue ? 'var(--error)' : 'inherit' }}>Due: {formatDate(a.dueDate)}</span>}
                  </div>
                </div>
                <span className={`badge ${a.priority === 'urgent' ? 'badge-error' : a.priority === 'high' ? 'badge-warning' : a.priority === 'medium' ? 'badge-info' : 'badge-neutral'}`}>
                  {a.priority}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header"><h2>Log Activity</h2><button className="btn btn-ghost btn-icon" onClick={() => setShowForm(false)}><X size={18} /></button></div>
            <form onSubmit={handleCreate}>
              <div className="modal-body">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                  <div className="form-group"><label className="form-label">Type</label><select className="form-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option value="task">Task</option><option value="call">Call</option><option value="email">Email</option><option value="meeting">Meeting</option><option value="follow_up">Follow Up</option><option value="note">Note</option></select></div>
                  <div className="form-group"><label className="form-label">Priority</label><select className="form-input" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="urgent">Urgent</option></select></div>
                </div>
                <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}><label className="form-label">Title *</label><input className="form-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
                <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}><label className="form-label">Description</label><textarea className="form-input" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} /></div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                  <div className="form-group"><label className="form-label">Contact</label><select className="form-input" value={form.contact || ''} onChange={(e) => setForm({ ...form, contact: e.target.value })}><option value="">None</option>{contacts.map(c => <option key={c._id} value={c._id}>{c.firstName} {c.lastName}</option>)}</select></div>
                  <div className="form-group"><label className="form-label">Due Date</label><input type="date" className="form-input" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} /></div>
                </div>
              </div>
              <div className="modal-footer"><button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button><button type="submit" className="btn btn-primary">Create</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
