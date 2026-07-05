import React from 'react';

export default function UsersPage() {
  return (
    <div className="page-enter" style={{ padding: 'var(--space-8)' }}>
      <h1>Users Management</h1>
      <p style={{ marginTop: 'var(--space-4)', color: 'var(--text-secondary)' }}>
        This page allows administrators to manage users and roles within the system.
      </p>
      <div className="card" style={{ marginTop: 'var(--space-6)' }}>
        <p>User list will be displayed here.</p>
      </div>
    </div>
  );
}
