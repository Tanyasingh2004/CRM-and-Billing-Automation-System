import { useState, useEffect } from 'react';
import api from '../../utils/api.js';
import useUIStore from '../../stores/uiStore.js';
import { formatCurrency, formatDate, getStatusBadgeClass } from '../../utils/formatters.js';
import { Plus, Send, X, FileSignature } from 'lucide-react';

export default function QuotesPage() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [contacts, setContacts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', customer: '', validUntil: '', items: [{ description: '', quantity: 1, unitPrice: 0, amount: 0 }], terms: 'Net 30 payment terms apply.' });
  const addToast = useUIStore((s) => s.addToast);

  const load = async () => {
    setLoading(true);
    try {
      const [qRes, cRes] = await Promise.all([api.get('/quotes'), api.get('/contacts', { params: { limit: 100 } })]);
      setQuotes(qRes.data.data);
      setContacts(cRes.data.data);
    } catch {} finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const sendQuote = async (id) => {
    try { await api.post(`/quotes/${id}/send`); addToast({ type: 'success', message: 'Quote sent!' }); load(); }
    catch { addToast({ type: 'error', message: 'Failed' }); }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const items = form.items.map(i => ({ ...i, amount: i.quantity * i.unitPrice }));
      await api.post('/quotes', { ...form, items });
      addToast({ type: 'success', message: 'Quote created!' });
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

  return (
    <div className="page-enter">
      <div className="page-header">
        <div><h1>Quotes</h1><p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-sm)', marginTop: 'var(--space-1)' }}>Quote-to-Cash workflow — send proposals and auto-create invoices on acceptance</p></div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}><Plus size={16} /> Create Quote</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {loading ? <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--space-12)' }}><div className="spinner spinner-lg" /></div> :
        quotes.length === 0 ? <div className="empty-state"><FileSignature size={48} style={{ color: 'var(--text-muted)' }} /><h3>No quotes yet</h3><p>Create and send professional quotes to your prospects.</p></div> :
        <table className="data-table">
          <thead><tr><th>Quote #</th><th>Title</th><th>Customer</th><th>Total</th><th>Status</th><th>Valid Until</th><th>Actions</th></tr></thead>
          <tbody>
            {quotes.map(q => (
              <tr key={q._id}>
                <td style={{ fontFamily: 'monospace', fontWeight: 600 }}>{q.quoteNumber}</td>
                <td>{q.title}</td>
                <td>{q.customer?.firstName} {q.customer?.lastName}</td>
                <td style={{ fontWeight: 600 }}>{formatCurrency(q.total)}</td>
                <td><span className={`badge ${getStatusBadgeClass(q.status)}`}>{q.status}</span></td>
                <td style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>{formatDate(q.validUntil)}</td>
                <td>{q.status === 'draft' && <button className="btn btn-ghost btn-sm" onClick={() => sendQuote(q._id)} title="Send"><Send size={14} /></button>}</td>
              </tr>
            ))}
          </tbody>
        </table>}
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
            <div className="modal-header"><h2>Create Quote</h2><button className="btn btn-ghost btn-icon" onClick={() => setShowForm(false)}><X size={18} /></button></div>
            <form onSubmit={handleCreate}>
              <div className="modal-body">
                <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}><label className="form-label">Title *</label><input className="form-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required placeholder="e.g. Enterprise License Proposal" /></div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
                  <div className="form-group"><label className="form-label">Customer *</label><select className="form-input" value={form.customer} onChange={(e) => setForm({ ...form, customer: e.target.value })} required><option value="">Select</option>{contacts.map(c => <option key={c._id} value={c._id}>{c.firstName} {c.lastName}</option>)}</select></div>
                  <div className="form-group"><label className="form-label">Valid Until *</label><input type="date" className="form-input" value={form.validUntil} onChange={(e) => setForm({ ...form, validUntil: e.target.value })} required /></div>
                </div>
                <label className="form-label" style={{ marginBottom: 'var(--space-2)' }}>Line Items</label>
                {form.items.map((item, i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                    <input className="form-input" placeholder="Description" value={item.description} onChange={(e) => updateItem(i, 'description', e.target.value)} required />
                    <input type="number" className="form-input" placeholder="Qty" value={item.quantity} onChange={(e) => updateItem(i, 'quantity', e.target.value)} min="1" />
                    <input type="number" className="form-input" placeholder="Price" value={item.unitPrice} onChange={(e) => updateItem(i, 'unitPrice', e.target.value)} min="0" step="0.01" />
                    <div style={{ display: 'flex', alignItems: 'center', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{formatCurrency(item.amount)}</div>
                  </div>
                ))}
                <button type="button" className="btn btn-ghost btn-sm" style={{ marginBottom: 'var(--space-4)' }} onClick={() => setForm({ ...form, items: [...form.items, { description: '', quantity: 1, unitPrice: 0, amount: 0 }] })}><Plus size={14} /> Add Item</button>
                <div className="form-group"><label className="form-label">Terms</label><textarea className="form-input" rows={2} value={form.terms} onChange={(e) => setForm({ ...form, terms: e.target.value })} /></div>
                <div style={{ textAlign: 'right', fontSize: 'var(--font-lg)', fontWeight: 700, marginTop: 'var(--space-3)' }}>Total: {formatCurrency(form.items.reduce((s, i) => s + (i.quantity * i.unitPrice), 0))}</div>
              </div>
              <div className="modal-footer"><button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button><button type="submit" className="btn btn-primary">Create Quote</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
