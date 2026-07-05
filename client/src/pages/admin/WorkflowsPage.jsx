import React from 'react';

export default function WorkflowsPage() {
  return (
    <div className="page-enter" style={{ padding: 'var(--space-8)' }}>
      <h1>Workflow Rules</h1>
      <p style={{ marginTop: 'var(--space-4)', color: 'var(--text-secondary)' }}>
        Configure automation rules for CRM and Billing events.
      </p>
      <div className="card" style={{ marginTop: 'var(--space-6)' }}>
        <p>Workflow rules list will be displayed here.</p>
      </div>
    </div>
  );
}
