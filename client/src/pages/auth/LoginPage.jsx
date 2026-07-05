import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import useAuthStore from '../../stores/authStore.js';
import { Eye, EyeOff, Zap } from 'lucide-react';

export default function LoginPage() {
  const { login, isAuthenticated, isLoading, error, clearError } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  if (isAuthenticated) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(email, password);
  };

  const fillDemo = (role) => {
    const creds = {
      admin: { email: 'admin@tanya.app', password: 'admin123' },
      sales: { email: 'sales@tanya.app', password: 'sales123' },
      finance: { email: 'finance@tanya.app', password: 'finance123' },
    };
    setEmail(creds[role].email);
    setPassword(creds[role].password);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg-primary)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Animated background gradient orbs */}
      <div style={{
        position: 'absolute',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
        top: '-200px',
        right: '-200px',
        animation: 'pulse 8s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
        bottom: '-150px',
        left: '-150px',
        animation: 'pulse 10s ease-in-out infinite',
        animationDelay: '2s',
      }} />

      <div className="glass-card animate-in" style={{
        width: '100%',
        maxWidth: '440px',
        padding: 'var(--space-10)',
        margin: 'var(--space-4)',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: 'var(--radius-xl)',
            background: 'var(--brand-gradient)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 'var(--space-4)',
            boxShadow: 'var(--brand-glow)',
          }}>
            <Zap size={28} color="white" />
          </div>
          <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, marginBottom: 'var(--space-1)' }}>
            Welcome to <span className="text-gradient">Tanya</span>
          </h1>
          <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-base)' }}>
            CRM & Billing Automation Platform
          </p>
        </div>

        {error && (
          <div style={{
            padding: 'var(--space-3)',
            background: 'var(--error-bg)',
            border: '1px solid var(--error-border)',
            borderRadius: 'var(--radius-md)',
            marginBottom: 'var(--space-4)',
            fontSize: 'var(--font-sm)',
            color: '#f87171',
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
            <label className="form-label" htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              className="form-input"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); clearError(); }}
              required
            />
          </div>

          <div className="form-group" style={{ marginBottom: 'var(--space-6)' }}>
            <label className="form-label" htmlFor="login-password">Password</label>
            <div style={{ position: 'relative' }}>
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => { setPassword(e.target.value); clearError(); }}
                required
                style={{ paddingRight: '40px' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '8px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: '4px',
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={isLoading}
            style={{ width: '100%', marginBottom: 'var(--space-4)' }}
            id="login-submit"
          >
            {isLoading ? <div className="spinner" style={{ width: '18px', height: '18px', borderWidth: '2px', borderTopColor: 'white' }} /> : 'Sign In'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
          <span style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>
            Don't have an account? <Link to="/register" style={{ color: 'var(--brand-primary-light)', fontWeight: 500 }}>Sign up</Link>
          </span>
        </div>

        {/* Demo Login Buttons */}
        <div style={{
          borderTop: '1px solid var(--border-primary)',
          paddingTop: 'var(--space-4)',
        }}>
          <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', textAlign: 'center', marginBottom: 'var(--space-3)' }}>
            Quick demo login
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button className="btn btn-secondary btn-sm" onClick={() => fillDemo('admin')} style={{ flex: 1, fontSize: 'var(--font-xs)' }}>Admin</button>
            <button className="btn btn-secondary btn-sm" onClick={() => fillDemo('sales')} style={{ flex: 1, fontSize: 'var(--font-xs)' }}>Sales Rep</button>
            <button className="btn btn-secondary btn-sm" onClick={() => fillDemo('finance')} style={{ flex: 1, fontSize: 'var(--font-xs)' }}>Finance</button>
          </div>
        </div>
      </div>
    </div>
  );
}
