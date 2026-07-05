import { useState, useEffect } from 'react';
import api from '../../utils/api.js';
import useUIStore from '../../stores/uiStore.js';
import { formatCurrency, formatDate, getStatusBadgeClass } from '../../utils/formatters.js';
import { Plus, Send, Check, X, Download, FileText } from 'lucide-react';

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [stats, setStats] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ customer: '', items: [{ description: '', quantity: 1, unitPrice: 0, amount: 0 }], dueDate: '', notes: '' });
  const addToast = useUIStore((s) => s.addToast);

  const load = async () => {
    setLoading(true);
    try {
      const params = { limit: 30, sort: '-createdAt' };
      if (statusFilter) params.status = statusFilter;
      const [invRes, statsRes, contactsRes] = await Promise.all([
        api.get('/invoices', { params }),
        api.get('/invoices/stats'),
        api.get('/contacts', { params: { limit: 100 } }),
      ]);
      setInvoices(invRes.data.data);
      setStats(statsRes.data.data);
      setContacts(contactsRes.data.data);
    } catch (err) {
      addToast({ type: 'error', message: 'Failed to load invoices' });
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, [statusFilter]);

  const sendInvoice = async (id) => {
    try { await api.post(`/invoices/${id}/send`); addToast({ type: 'success', message: 'Invoice sent!' }); load(); }
    catch { addToast({ type: 'error', message: 'Failed to send invoice' }); }
  };

  const markPaid = async (id) => {
    try { await api.post(`/invoices/${id}/pay`, { paymentMethod: 'manual' }); addToast({ type: 'success', message: 'Invoice marked as paid!' }); load(); }
    catch { addToast({ type: 'error', message: 'Failed to mark invoice' }); }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const items = form.items.map(i => ({ ...i, amount: i.quantity * i.unitPrice }));
      const subtotal = items.reduce((s, i) => s + i.amount, 0);
      await api.post('/invoices', { customer: form.customer, items, subtotal, total: subtotal, dueDate: form.dueDate, notes: form.notes });
      addToast({ type: 'success', message: 'Invoice created!' });
      setShowForm(false);
      load();
    } catch (err) { addToast({ type: 'error', message: err.response?.data?.error || 'Failed' }); }
  };

  const updateItem = (idx, field, val) => {
    const items = [...form.items];
    items[idx][field] = field === 'quantity' || field === 'unitPrice' ? parseFloat(val) || 0 : val;
    items[idx].amount = items[idx].quantity * items[idx].unitPrice;
    setForm({ ...form, items });
  };

  const statuses = ['', 'draft', 'sent', 'paid', 'overdue', 'void'];

  return (
    <div className="page-enter">
      <div className="page-header">
        <div>
          <h1>Invoices</h1>
          {stats && <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-sm)', marginTop: 'var(--space-1)' }}>
            {formatCurrency(stats.totalRevenue)} collected · {formatCurrency(stats.overdueAmount)} overdue
          </p>}
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)} id="create-invoice-btn"><Plus size={16} /> Create Invoice</button>
      </div>

      <div className="filter-bar">
        {statuses.map(s => (
          <button key={s || 'all'} className={`filter-pill ${statusFilter === s ? 'active' : ''}`} onClick={() => setStatusFilter(s)}>
            {s ? s.charAt(0).toUpperCase() + s.slice(1) : 'All'}
          </button>
        ))}
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--space-12)' }}><div className="spinner spinner-lg" /></div>
        ) : invoices.length === 0 ? (
          <div className="empty-state"><h3>No invoices</h3><p>Create your first invoice to start billing.</p></div>
        ) : (
          <table className="data-table" id="invoices-table">
            <thead><tr><th>Invoice #</th><th>Customer</th><th>Amount</th><th>Status</th><th>Due Date</th><th>Actions</th></tr></thead>
            <tbody>
              {invoices.map(inv => (
                <tr key={inv._id}>
                  <td style={{ fontWeight: 600, fontFamily: 'monospace' }}>{inv.invoiceNumber}</td>
                  <td>{inv.customer?.firstName} {inv.customer?.lastName}</td>
                  <td style={{ fontWeight: 600 }}>{formatCurrency(inv.total)}</td>
                  <td><span className={`badge ${getStatusBadgeClass(inv.status)}`}>{inv.status}</span></td>
                  <td style={{ color: inv.status === 'overdue' ? 'var(--error)' : 'var(--text-tertiary)', fontSize: 'var(--font-sm)' }}>{formatDate(inv.dueDate)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 'var(--space-1)' }}>
                      {inv.status === 'draft' && <button className="btn btn-ghost btn-sm" onClick={() => sendInvoice(inv._id)} title="Send"><Send size={14} /></button>}
                      {(inv.status === 'sent' || inv.status === 'overdue') && <button className="btn btn-ghost btn-sm" onClick={() => markPaid(inv._id)} title="Mark paid"><Check size={14} /></button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
            <div className="modal-header"><h2>Create Invoice</h2><button className="btn btn-ghost btn-icon" onClick={() => setShowForm(false)}><X size={18} /></button></div>
            <form onSubmit={handleCreate}>
              <div className="modal-body">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                  <div className="form-group"><label className="form-label">Customer *</label><select className="form-input" value={form.customer} onChange={(e) => setForm({ ...form, customer: e.target.value })} required><option value="">Select</option>{contacts.map(c => <option key={c._id} value={c._id}>{c.firstName} {c.lastName}</option>)}</select></div>
                  <div className="form-group"><label className="form-label">Due Date *</label><input type="date" className="form-input" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} required /></div>
                </div>
                <div style={{ marginBottom: 'var(--space-4)' }}>
                  <label className="form-label" style={{ marginBottom: 'var(--space-2)' }}>Line Items</label>
                  {form.items.map((item, i) => (
                    <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                      <input className="form-input" placeholder="Description" value={item.description} onChange={(e) => updateItem(i, 'description', e.target.value)} required />
                      <input type="number" className="form-input" placeholder="Qty" value={item.quantity} onChange={(e) => updateItem(i, 'quantity', e.target.value)} min="1" />
                      <input type="number" className="form-input" placeholder="Price" value={item.unitPrice} onChange={(e) => updateItem(i, 'unitPrice', e.target.value)} min="0" step="0.01" />
                      <div style={{ display: 'flex', alignItems: 'center', color: 'var(--text-secondary)', fontSize: 'var(--font-sm)' }}>{formatCurrency(item.amount)}</div>
                    </div>
                  ))}
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setForm({ ...form, items: [...form.items, { description: '', quantity: 1, unitPrice: 0, amount: 0 }] })}>
                    <Plus size={14} /> Add Item
                  </button>
                </div>
                <div style={{ textAlign: 'right', fontSize: 'var(--font-lg)', fontWeight: 700 }}>
                  Total: {formatCurrency(form.items.reduce((s, i) => s + (i.quantity * i.unitPrice), 0))}
                </div>
              </div>
              <div className="modal-footer"><button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button><button type="submit" className="btn btn-primary">Create Invoice</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
