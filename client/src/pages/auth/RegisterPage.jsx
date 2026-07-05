import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import useAuthStore from '../../stores/authStore.js';
import { Zap } from 'lucide-react';

export default function RegisterPage() {
  const { register, isAuthenticated, isLoading, error, clearError } = useAuthStore();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', role: 'sales_rep' });

  if (isAuthenticated) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    await register(form);
  };

  const update = (field, value) => { setForm({ ...form, [field]: value }); clearError(); };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, transparent 70%)', top: '-100px', left: '-100px' }} />
      
      <div className="glass-card animate-in" style={{ width: '100%', maxWidth: '440px', padding: 'var(--space-10)', margin: 'var(--space-4)', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
          <div style={{ width: '56px', height: '56px', borderRadius: 'var(--radius-xl)', background: 'var(--brand-gradient)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--space-4)', boxShadow: 'var(--brand-glow)' }}>
            <Zap size={28} color="white" />
          </div>
          <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, marginBottom: 'var(--space-1)' }}>
            Create your <span className="text-gradient">account</span>
          </h1>
          <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-base)' }}>Start your free trial today</p>
        </div>

        {error && (
          <div style={{ padding: 'var(--space-3)', background: 'var(--error-bg)', border: '1px solid var(--error-border)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-4)', fontSize: 'var(--font-sm)', color: '#f87171' }}>{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="reg-fname">First Name</label>
              <input id="reg-fname" className="form-input" value={form.firstName} onChange={(e) => update('firstName', e.target.value)} required />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="reg-lname">Last Name</label>
              <input id="reg-lname" className="form-input" value={form.lastName} onChange={(e) => update('lastName', e.target.value)} required />
            </div>
          </div>
          <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
            <label className="form-label" htmlFor="reg-email">Email</label>
            <input id="reg-email" type="email" className="form-input" placeholder="you@company.com" value={form.email} onChange={(e) => update('email', e.target.value)} required />
          </div>
          <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
            <label className="form-label" htmlFor="reg-password">Password</label>
            <input id="reg-password" type="password" className="form-input" placeholder="Min 6 characters" value={form.password} onChange={(e) => update('password', e.target.value)} required minLength={6} />
          </div>
          <div className="form-group" style={{ marginBottom: 'var(--space-6)' }}>
            <label className="form-label" htmlFor="reg-role">Role</label>
            <select id="reg-role" className="form-input" value={form.role} onChange={(e) => update('role', e.target.value)}>
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
              <option value="sales_rep">Sales Rep</option>
              <option value="finance">Finance</option>
              <option value="viewer">Viewer</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary btn-lg" disabled={isLoading} style={{ width: '100%', marginBottom: 'var(--space-4)' }} id="register-submit">
            {isLoading ? <div className="spinner" style={{ width: '18px', height: '18px', borderWidth: '2px', borderTopColor: 'white' }} /> : 'Create Account'}
          </button>
        </form>
        <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)', textAlign: 'center' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--brand-primary-light)', fontWeight: 500 }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
