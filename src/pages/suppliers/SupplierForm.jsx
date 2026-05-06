import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../../api/axios';

const empty = { companyName: '', contactPerson: '', email: '', phone: '', address: '', taxId: '', paymentTerms: 'NET_30' };

export default function SupplierForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) api.get(`/suppliers/${id}`).then(r => setForm(r.data)).catch(() => navigate('/suppliers'));
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) { await api.put(`/suppliers/${id}`, form); navigate(`/suppliers/${id}`); }
      else { await api.post('/suppliers', form); navigate('/suppliers'); }
    } catch (err) { setError(err.response?.data?.message || 'Failed'); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <Link to="/suppliers" className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">← Cancel</Link>
        <h2>{isEdit ? 'Edit Supplier' : 'New Supplier'}</h2>
      </div>
      {error && <div className="rounded-md bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-4">{error}</div>}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"><div className="p-6">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Company Name *</label><input name="companyName" value={form.companyName} onChange={handleChange} required /></div>
          <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Contact Person *</label><input name="contactPerson" value={form.contactPerson} onChange={handleChange} required /></div>
          <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Email *</label><input name="email" type="email" value={form.email} onChange={handleChange} required /></div>
          <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label><input name="phone" value={form.phone} onChange={handleChange} required /></div>
          <div className="mb-4 md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Address *</label><textarea name="address" value={form.address} onChange={handleChange} required /></div>
          <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Tax ID</label><input name="taxId" value={form.taxId} onChange={handleChange} /></div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Payment Terms</label>
            <select name="paymentTerms" value={form.paymentTerms} onChange={handleChange}>
              <option value="NET_30">Net 30</option><option value="NET_60">Net 60</option><option value="DUE_ON_RECEIPT">Due on Receipt</option><option value="PREPAYMENT">Prepayment</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 mt-6 md:col-span-2"><button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium transition-colors">Save Supplier</button></div>
        </form>
      </div></div>
    </div>
  );
}
