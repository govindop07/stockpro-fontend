import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../../api/axios';

const empty = { sku: '', name: '', description: '', category: '', brand: '', unitOfMeasure: 'EACH', costPrice: '', sellingPrice: '', reorderLevel: '', maxStockLevel: '', leadTimeDays: '', barcode: '', imageUrl: '' };

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      api.get(`/products/${id}`).then(r => setForm(r.data)).catch(() => navigate('/products'));
    }
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isEdit) {
        await api.put(`/products/${id}`, form);
        navigate(`/products/${id}`);
      } else {
        const res = await api.post('/products', form);
        navigate(`/products/${res.data.productId}`);
      }
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || 'Failed to save product');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <Link to={isEdit ? `/products/${id}` : '/products'} className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">← Cancel</Link>
        <h2>{isEdit ? 'Edit Product' : 'New Product'}</h2>
      </div>

      {error && <div className="rounded-md bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-4">{error}</div>}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Name *</label><input name="name" value={form.name} onChange={handleChange} required /></div>
            <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">SKU *</label><input name="sku" value={form.sku} onChange={handleChange} required /></div>
            <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Category</label><input name="category" value={form.category} onChange={handleChange} /></div>
            <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Brand</label><input name="brand" value={form.brand} onChange={handleChange} /></div>
            <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Cost Price *</label><input name="costPrice" type="number" step="0.01" value={form.costPrice} onChange={handleChange} required /></div>
            <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Selling Price *</label><input name="sellingPrice" type="number" step="0.01" value={form.sellingPrice} onChange={handleChange} required /></div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Unit of Measure</label>
              <select name="unitOfMeasure" value={form.unitOfMeasure} onChange={handleChange}>
                <option value="EACH">Each</option><option value="KG">Kilogram</option><option value="L">Liter</option><option value="BOX">Box</option><option value="PALLET">Pallet</option>
              </select>
            </div>
            <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Reorder Level</label><input name="reorderLevel" type="number" value={form.reorderLevel} onChange={handleChange} /></div>
            <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Max Stock Level</label><input name="maxStockLevel" type="number" value={form.maxStockLevel} onChange={handleChange} /></div>
            <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Lead Time (Days)</label><input name="leadTimeDays" type="number" value={form.leadTimeDays} onChange={handleChange} /></div>
            <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Barcode</label><input name="barcode" value={form.barcode} onChange={handleChange} /></div>
            <div className="mb-4 md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Description</label><textarea name="description" value={form.description} onChange={handleChange} rows="3" /></div>
            <div className="flex justify-end gap-3 mt-6 md:col-span-2">
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium transition-colors">Save Product</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
