import { useState, useEffect } from 'react';
import api from '../../utils/api.js';
import useUIStore from '../../stores/uiStore.js';
import { formatDate, formatRelativeDate, getInitials, getAvatarColor, getStatusBadgeClass } from '../../utils/formatters.js';
import { Search, Plus, Filter, Mail, Phone, Building2, X } from 'lucide-react';

export default function ContactsPage() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', companyName: '', jobTitle: '', type: 'lead', source: 'website' });
  const addToast = useUIStore((s) => s.addToast);

  const loadContacts = async (page = 1) => {
    setLoading(true);
    try {
      const params = { page, limit: 15, sort: '-createdAt' };
      if (search) params.search = search;
      if (typeFilter) params.type = typeFilter;
      const { data } = await api.get('/contacts', { params });
      setContacts(data.data);
      setPagination(data.pagination);
    } catch (err) {
      addToast({ type: 'error', message: 'Failed to load contacts' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadContacts(); }, [search, typeFilter]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/contacts', form);
      addToast({ type: 'success', message: 'Contact created successfully!' });
      setShowForm(false);
      setForm({ firstName: '', lastName: '', email: '', phone: '', companyName: '', jobTitle: '', type: 'lead', source: 'website' });
      loadContacts();
    } catch (err) {
      addToast({ type: 'error', message: err.response?.data?.error || 'Failed to create contact' });
    }
  };

  const types = ['', 'lead', 'prospect', 'customer', 'churned'];

  return (
    <div className="page-enter">
      <div className="page-header">
        <h1>Contacts</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(true)} id="add-contact-btn">
          <Plus size={16} /> Add Contact
        </button>
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <div className="search-input-wrapper" style={{ flex: 1, maxWidth: '360px' }}>
          <Search size={16} />
          <input className="form-input" placeholder="Search contacts..." value={search} onChange={(e) => setSearch(e.target.value)} id="contact-search" />
        </div>
        {types.map((t) => (
          <button key={t || 'all'} className={`filter-pill ${typeFilter === t ? 'active' : ''}`} onClick={() => setTypeFilter(t)}>
            {t ? t.charAt(0).toUpperCase() + t.slice(1) : 'All'}
          </button>
        ))}
      </div>

      {/* Contacts Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--space-12)' }}><div className="spinner spinner-lg" /></div>
        ) : contacts.length === 0 ? (
          <div className="empty-state">
            <h3>No contacts found</h3>
            <p>Add your first contact to get started.</p>
            <button className="btn btn-primary" onClick={() => setShowForm(true)}>Add Contact</button>
          </div>
        ) : (
          <table className="data-table" id="contacts-table">
            <thead>
              <tr>
                <th>Contact</th>
                <th>Company</th>
                <th>Type</th>
                <th>Source</th>
                <th>Last Interaction</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((c) => (
                <tr key={c._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                      <div className="avatar avatar-md" style={{ background: getAvatarColor(c.firstName) }}>{getInitials(c.firstName, c.lastName)}</div>
                      <div>
                        <div style={{ fontWeight: 500 }}>{c.firstName} {c.lastName}</div>
                        <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}>
                          <Mail size={10} /> {c.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                      <Building2 size={14} style={{ color: 'var(--text-muted)' }} />
                      <span>{c.companyName || '—'}</span>
                    </div>
                  </td>
                  <td><span className={`badge ${getStatusBadgeClass(c.type)}`}>{c.type}</span></td>
                  <td style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-sm)' }}>{c.source?.replace('_', ' ')}</td>
                  <td style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-sm)' }}>{formatRelativeDate(c.lastInteraction)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="pagination">
          <div className="pagination-info">Showing {contacts.length} of {pagination.total} contacts</div>
          <div className="pagination-buttons">
            <button className="btn btn-secondary btn-sm" disabled={pagination.page <= 1} onClick={() => loadContacts(pagination.page - 1)}>Previous</button>
            <button className="btn btn-secondary btn-sm" disabled={pagination.page >= pagination.pages} onClick={() => loadContacts(pagination.page + 1)}>Next</button>
          </div>
        </div>
      )}

      {/* Create Contact Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '520px' }}>
            <div className="modal-header">
              <h2>Add New Contact</h2>
              <button className="btn btn-ghost btn-icon" onClick={() => setShowForm(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleCreate}>
              <div className="modal-body">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                  <div className="form-group">
                    <label className="form-label">First Name *</label>
                    <input className="form-input" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Name *</label>
                    <input className="form-input" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} required />
                  </div>
                </div>
                <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
                  <label className="form-label">Email *</label>
                  <input type="email" className="form-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input className="form-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Company</label>
                    <input className="form-input" value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                  <div className="form-group">
                    <label className="form-label">Type</label>
                    <select className="form-input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                      <option value="lead">Lead</option>
                      <option value="prospect">Prospect</option>
                      <option value="customer">Customer</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Source</label>
                    <select className="form-input" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })}>
                      <option value="website">Website</option>
                      <option value="referral">Referral</option>
                      <option value="linkedin">LinkedIn</option>
                      <option value="cold_call">Cold Call</option>
                      <option value="event">Event</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create Contact</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
