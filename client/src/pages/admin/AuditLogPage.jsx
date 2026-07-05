import React from 'react';

export default function AuditLogPage() {
  return (
    <div className="page-enter" style={{ padding: 'var(--space-8)' }}>
      <h1>System Audit Log</h1>
      <p style={{ marginTop: 'var(--space-4)', color: 'var(--text-secondary)' }}>
        View system-wide audit logs for security and compliance.
      </p>
      <div className="card" style={{ marginTop: 'var(--space-6)' }}>
        <p>Audit logs will be displayed here.</p>
      </div>
    </div>
  );
}
