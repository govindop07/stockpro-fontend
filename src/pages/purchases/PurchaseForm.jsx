import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../api/axios';

export default function PurchaseForm() {
  const navigate = useNavigate();
  const [suppliers, setSuppliers] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ supplierId: '', targetWarehouseId: '', expectedDeliveryDate: '', notes: '' });
  const [items, setItems] = useState([{ productId: '', unitPrice: '', orderedQuantity: '' }]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/suppliers').then(r => setSuppliers(r.data)).catch(() => {});
    api.get('/warehouses').then(r => setWarehouses(r.data)).catch(() => {});
    api.get('/products').then(r => setProducts(r.data)).catch(() => {});
  }, []);

  const addItem = () => setItems([...items, { productId: '', unitPrice: '', orderedQuantity: '' }]);
  const removeItem = (i) => { if (items.length > 1) setItems(items.filter((_, idx) => idx !== i)); };
  const updateItem = (i, field, val) => { const copy = [...items]; copy[i][field] = val; setItems(copy); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const payload = { ...form, items };
      const res = await api.post('/purchases', payload);
      navigate(`/purchases/${res.data.orderId}`);
    } catch (err) { setError(err.response?.data?.message || 'Failed to create PO'); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <Link to="/purchases" className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">← Cancel</Link>
        <h2>Create Purchase Order</h2>
      </div>
      {error && <div className="rounded-md bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-4">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">PO Details</div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Supplier *</label>
              <select value={form.supplierId} onChange={e => setForm({ ...form, supplierId: e.target.value })} required>
                <option value="">-- Select --</option>
                {suppliers.map(s => <option key={s.supplierId} value={s.supplierId}>{s.companyName}</option>)}
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Destination Warehouse *</label>
              <select value={form.targetWarehouseId} onChange={e => setForm({ ...form, targetWarehouseId: e.target.value })} required>
                <option value="">-- Select --</option>
                {warehouses.map(w => <option key={w.warehouseId} value={w.warehouseId}>{w.name}</option>)}
              </select>
            </div>
            <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Expected Delivery</label><input type="date" value={form.expectedDeliveryDate} onChange={e => setForm({ ...form, expectedDeliveryDate: e.target.value })} /></div>
            <div className="mb-4 md:col-span-2"><label className="block text-sm font-medium text-gray-700 mb-1">Notes</label><textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mt-6">
          <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">
            Line Items
            <button type="button" className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors btn-success ml-auto" onClick={addItem}>+ Add Item</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 border-b border-gray-200"><tr><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Product</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Unit Price</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Quantity</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider"></th></tr></thead>
              <tbody>
                {items.map((item, i) => (
                  <tr key={i}>
                    <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">
                      <select value={item.productId} onChange={e => updateItem(i, 'productId', e.target.value)} required>
                        <option value="">-- Select --</option>
                        {products.map(p => <option key={p.productId} value={p.productId}>{p.name} ({p.sku})</option>)}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><input type="number" step="0.01" value={item.unitPrice} onChange={e => updateItem(i, 'unitPrice', e.target.value)} required /></td>
                    <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><input type="number" min="1" value={item.orderedQuantity} onChange={e => updateItem(i, 'orderedQuantity', e.target.value)} required /></td>
                    <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><button type="button" className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors btn-danger" onClick={() => removeItem(i)}>✕</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-6" style={{ textAlign: 'right' }}>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium transition-colors">Create Purchase Order</button>
          </div>
        </div>
      </form>
    </div>
  );
}
