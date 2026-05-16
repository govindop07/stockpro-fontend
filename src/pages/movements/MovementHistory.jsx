import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

export default function MovementHistory() {
  const [products, setProducts] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [productId, setProductId] = useState('');
  const [warehouseId, setWarehouseId] = useState('');
  const [movements, setMovements] = useState([]);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    api.get('/products').then(r => setProducts(r.data)).catch(() => {});
    api.get('/warehouses').then(r => setWarehouses(r.data)).catch(() => {});
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    setSearched(true);
    try {
      const res = await api.get(`/api/v1/movements/history?productId=${productId}&warehouseId=${warehouseId}`);
      setMovements(res.data);
    } catch { setMovements([]); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <Link to="/movements" className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">← All Movements</Link>
        <h2>Movement History</h2>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6">
          <form onSubmit={handleSearch} className="flex flex-wrap gap-3 mb-4">
            <select value={productId} onChange={e => setProductId(e.target.value)} required>
              <option value="">-- Product --</option>
              {products.map(p => <option key={p.productId} value={p.productId}>{p.name}</option>)}
            </select>
            <select value={warehouseId} onChange={e => setWarehouseId(e.target.value)} required>
              <option value="">-- Warehouse --</option>
              {warehouses.map(w => <option key={w.warehouseId} value={w.warehouseId}>{w.name}</option>)}
            </select>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium transition-colors">Search</button>
          </form>
        </div>
      </div>
      {searched && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mt-4">
          <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">Item Ledger</div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Date</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Type</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Qty</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Balance</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">User</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Notes</th></tr></thead>
              <tbody>
                {movements.length === 0 ? <tr><td colSpan="6" className="text-center text-gray-500">No history found</td></tr> : movements.map(m => (
                  <tr key={m.movementId}>
                    <td className="text-sm">{m.movementDate?.substring(0, 16)}</td>
                    <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{m.movementType}</td>
                    <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><strong>{m.quantity}</strong></td>
                    <td className="text-blue-500"><strong>{m.balanceAfter}</strong></td>
                    <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{m.performedBy}</td>
                    <td className="text-gray-500 text-sm">{m.notes || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
