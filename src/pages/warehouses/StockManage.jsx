import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../api/axios';

export default function StockManage() {
  const { id } = useParams();
  const [wh, setWh] = useState(null);
  const [stock, setStock] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ productId: '', quantity: '', adjustmentType: 'STOCK_IN', locationRef: '' });
  const [msg, setMsg] = useState('');

  const load = () => {
    api.get(`/warehouses/${id}`).then(r => setWh(r.data)).catch(() => {});
    api.get(`/warehouses/${id}/stock`).then(r => setStock(r.data)).catch(() => {});
    api.get('/products').then(r => setProducts(r.data)).catch(() => {});
  };

  useEffect(() => { load(); }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      await api.post(`/warehouses/${id}/stock/adjust`, form);
      setMsg('Stock adjusted!');
      setForm({ productId: '', quantity: '', adjustmentType: 'STOCK_IN', locationRef: '' });
      load();
    } catch (err) { setMsg('Error: ' + (err.response?.data?.message || err.message)); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <Link to={`/warehouses/${id}`} className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">← Back to Warehouse</Link>
        <h2>Stock: {wh?.name || `WH-${id}`}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden" style={{ flex: 2 }}>
          <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">Current Inventory</div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 border-b border-gray-200"><tr><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Product</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Location</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Available</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Reserved</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Total</th></tr></thead>
              <tbody>
                {stock.length === 0 ? (
                  <tr><td colSpan="5" className="text-center text-gray-500">Empty</td></tr>
                ) : stock.map(s => (
                  <tr key={s.stockId}>
                    <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><Link to={`/products/${s.productId}`}>PRD-{s.productId}</Link></td>
                    <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{s.locationRef || '-'}</td>
                    <td className="text-green-600"><strong>{s.availableQuantity}</strong></td>
                    <td className="text-yellow-600">{s.reservedQuantity}</td>
                    <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><strong>{s.quantity}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden" style={{ flex: 1 }}>
          <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">Adjust Stock</div>
          <div className="p-6">
            {msg && <div className={`alert ${msg.startsWith('Error') ? 'alert-error' : 'alert-success'}`}>{msg}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Product</label>
                <select value={form.productId} onChange={e => setForm({ ...form, productId: e.target.value })} required>
                  <option value="">-- Select --</option>
                  {products.map(p => <option key={p.productId} value={p.productId}>{p.name} ({p.sku})</option>)}
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select value={form.adjustmentType} onChange={e => setForm({ ...form, adjustmentType: e.target.value })}>
                  <option value="STOCK_IN">Add Stock</option>
                  <option value="STOCK_OUT">Remove Stock</option>
                </select>
              </div>
              <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label><input type="number" min="1" value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })} required /></div>
              <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Bin Location</label><input value={form.locationRef} onChange={e => setForm({ ...form, locationRef: e.target.value })} placeholder="e.g. A1-R2" /></div>
              <button type="submit" className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 font-medium transition-colors w-full block text-center">Process</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
