import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../../api/axios';

const empty = { name: '', location: '', address: '', managerId: '', capacity: '', phone: '' };

export default function WarehouseForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) api.get(`/warehouses/${id}`).then(r => setForm(r.data)).catch(() => navigate('/warehouses'));
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) { await api.put(`/warehouses/${id}`, form); navigate(`/warehouses/${id}`); }
      else { await api.post('/warehouses', form); navigate('/warehouses'); }
    } catch (err) { setError(err.response?.data?.message || 'Failed to save'); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <Link to="/warehouses" className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">← Cancel</Link>
        <h2>{isEdit ? 'Edit Warehouse' : 'New Warehouse'}</h2>
      </div>
      {error && <div className="rounded-md bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-4">{error}</div>}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"><div className="p-6">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Name *</label><input name="name" value={form.name} onChange={handleChange} required /></div>
          <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Location Code *</label><input name="location" value={form.location} onChange={handleChange} required /></div>
          <div className="mb-4 md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Address *</label><textarea name="address" value={form.address} onChange={handleChange} required /></div>
          <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Manager ID</label><input name="managerId" type="number" value={form.managerId} onChange={handleChange} /></div>
          <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Capacity *</label><input name="capacity" type="number" value={form.capacity} onChange={handleChange} required /></div>
          <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Phone</label><input name="phone" value={form.phone} onChange={handleChange} /></div>
          <div className="flex justify-end gap-3 mt-6 md:col-span-2"><button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium transition-colors">Save Warehouse</button></div>
        </form>
      </div></div>
    </div>
  );
}
