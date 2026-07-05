import { useState, useEffect } from 'react';
import api from '../../utils/api.js';
import useUIStore from '../../stores/uiStore.js';
import { formatCurrency } from '../../utils/formatters.js';
import { Plus, X, Check, Star } from 'lucide-react';

export default function PlansPage() {
  const [plans, setPlans] = useState([]);
  const [intervalFilter, setIntervalFilter] = useState('monthly');
  const [activePlanId, setActivePlanId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', price: '', interval: 'monthly', features: '', trialDays: 0, isPopular: false });
  const addToast = useUIStore((s) => s.addToast);

  const load = async () => { setLoading(true); try { const { data } = await api.get('/plans'); setPlans(data.data); const activePlan = data.data.find(p => p.isActive); if(activePlan) setActivePlanId(activePlan._id); } catch {} finally { setLoading(false); } };
  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/plans', { ...form, price: parseFloat(form.price), features: form.features.split('\n').filter(f => f.trim()) });
      addToast({ type: 'success', message: 'Plan created!' });
      setShowForm(false);
      load();
    } catch (err) { addToast({ type: 'error', message: err.response?.data?.error || 'Failed' }); }
  };

  const handleSelectPlan = (plan) => {
    setActivePlanId(plan._id);
    addToast({ type: 'success', message: `Successfully switched to ${plan.name} plan!` });
  };

  const displayedPlans = plans.filter(p => p.interval === intervalFilter);

  return (
    <div className="page-enter">
      <div className="page-header">
        <div>
          <h1>Pricing Plans</h1>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}><Plus size={16} /> Add Plan</button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--space-8)' }}>
        <div style={{ display: 'flex', background: 'var(--bg-tertiary)', padding: 'var(--space-1)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-primary)' }}>
          <button 
            className={`btn ${intervalFilter === 'monthly' ? 'btn-primary' : 'btn-ghost'}`} 
            onClick={() => setIntervalFilter('monthly')}
            style={{ borderRadius: 'var(--radius-md)', padding: 'var(--space-2) var(--space-6)' }}
          >
            Monthly
          </button>
          <button 
            className={`btn ${intervalFilter === 'annual' ? 'btn-primary' : 'btn-ghost'}`} 
            onClick={() => setIntervalFilter('annual')}
            style={{ borderRadius: 'var(--radius-md)', padding: 'var(--space-2) var(--space-6)' }}
          >
            Annual
          </button>
        </div>
      </div>

      {loading ? <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--space-12)' }}><div className="spinner spinner-lg" /></div> :
      <div className="grid-3">
        {displayedPlans.map(plan => {
          const isActive = activePlanId === plan._id;
          return (
          <div key={plan._id} className="card" style={{ 
            padding: 'var(--space-6)', 
            position: 'relative', 
            border: isActive ? '2px solid var(--brand-primary)' : plan.isPopular ? '1px solid var(--border-brand)' : '1px solid var(--border-primary)', 
            boxShadow: isActive ? '0 8px 30px rgba(99, 102, 241, 0.15)' : undefined,
            transform: isActive ? 'translateY(-4px)' : 'translateY(0)',
            transition: 'all 0.3s ease',
            display: 'flex', 
            flexDirection: 'column' 
          }}>
            {plan.isPopular && !isActive && <div style={{ position: 'absolute', top: 'var(--space-3)', right: 'var(--space-3)' }}><span className="badge badge-primary"><Star size={10} /> Popular</span></div>}
            {isActive && <div style={{ position: 'absolute', top: 'var(--space-3)', right: 'var(--space-3)' }}><span className="badge" style={{ background: 'var(--brand-gradient)', color: 'white', border: 'none' }}><Check size={12} /> Current Plan</span></div>}
            
            <h3 style={{ fontSize: 'var(--font-xl)', fontWeight: 700, marginBottom: 'var(--space-1)', color: isActive ? 'var(--brand-primary-light)' : 'var(--text-primary)' }}>{plan.name}</h3>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-4)', flex: 1 }}>{plan.description}</p>
            <div style={{ marginBottom: 'var(--space-4)' }}>
              <span style={{ fontSize: 'var(--font-4xl)', fontWeight: 800 }}>{formatCurrency(plan.price)}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: 'var(--font-sm)' }}>/{plan.interval}</span>
            </div>
            
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, marginBottom: 'var(--space-4)' }}>
              {plan.features?.map((f, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-1) 0', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>
                  <Check size={14} style={{ color: isActive ? 'var(--brand-primary)' : 'var(--success)', flexShrink: 0 }} /> {f}
                </li>
              ))}
            </ul>
            
            {plan.trialDays > 0 && <div style={{ marginBottom: 'var(--space-4)', fontSize: 'var(--font-xs)', color: 'var(--brand-primary-light)' }}>{plan.trialDays}-day free trial</div>}
            
            <div style={{ marginTop: 'auto' }}>
              <button 
                className={`btn ${isActive ? 'btn-primary' : plan.isPopular ? 'btn-primary' : 'btn-ghost'}`} 
                style={{ 
                  width: '100%', 
                  justifyContent: 'center', 
                  border: (plan.isPopular || isActive) ? 'none' : '1px solid var(--border-primary)',
                  opacity: isActive ? 0.8 : 1,
                  cursor: isActive ? 'default' : 'pointer'
                }}
                onClick={() => !isActive && handleSelectPlan(plan)}
              >
                {isActive ? 'Selected' : 'Select Plan'}
              </button>
            </div>
          </div>
        )})}
      </div>}

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header"><h2>Create Plan</h2><button className="btn btn-ghost btn-icon" onClick={() => setShowForm(false)}><X size={18} /></button></div>
            <form onSubmit={handleCreate}>
              <div className="modal-body">
                <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}><label className="form-label">Name *</label><input className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
                <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}><label className="form-label">Description</label><input className="form-input" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                  <div className="form-group"><label className="form-label">Price *</label><input type="number" className="form-input" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required min="0" step="0.01" /></div>
                  <div className="form-group"><label className="form-label">Interval</label><select className="form-input" value={form.interval} onChange={(e) => setForm({ ...form, interval: e.target.value })}><option value="monthly">Monthly</option><option value="quarterly">Quarterly</option><option value="annual">Annual</option></select></div>
                </div>
                <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}><label className="form-label">Features (one per line)</label><textarea className="form-input" rows={4} value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} placeholder="Feature 1&#10;Feature 2&#10;Feature 3" /></div>
                <div className="form-group"><label className="form-label">Trial Days</label><input type="number" className="form-input" value={form.trialDays} onChange={(e) => setForm({ ...form, trialDays: parseInt(e.target.value) || 0 })} min="0" /></div>
              </div>
              <div className="modal-footer"><button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button><button type="submit" className="btn btn-primary">Create Plan</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
