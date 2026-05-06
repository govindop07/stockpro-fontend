import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

export default function WarehouseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { hasRole } = useAuth();
  const [wh, setWh] = useState(null);
  const [stock, setStock] = useState([]);

  useEffect(() => {
    api.get(`/warehouses/${id}`).then(r => setWh(r.data)).catch(() => navigate('/warehouses'));
    api.get(`/warehouses/${id}/stock`).then(r => setStock(r.data)).catch(() => {});
  }, [id]);

  if (!wh) return <div className="text-center">Loading...</div>;

  const pct = wh.capacity > 0 ? Math.round(wh.usedCapacity * 100 / wh.capacity) : 0;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <Link to="/warehouses" className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">← Back</Link>
        {hasRole('ADMIN') && <Link to={`/warehouses/${id}/edit`} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium transition-colors btn-sm">Edit</Link>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">{wh.name}</div>
          <div className="p-6">
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>Location</span><strong>{wh.location}</strong></div>
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>Address</span><strong>{wh.address}</strong></div>
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>Phone</span><strong>{wh.phone}</strong></div>
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>Manager ID</span><strong>{wh.managerId}</strong></div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">Capacity</div>
          <div className="p-6 text-center">
            <div className="text-4xl font-bold text-blue-600">{pct}%</div>
            <p className="text-gray-500">Storage Used</p>
            <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-blue-500" style={{ width: `${pct}%` }}></div></div>
            <p className="mt-4">{wh.usedCapacity} / {wh.capacity} units</p>
            <Link to={`/warehouses/${id}/stock`} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium transition-colors w-full block text-center mt-4">Manage Stock</Link>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mt-6">
        <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">Current Inventory</div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200"><tr><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Product</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Location</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Available</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Reserved</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Total</th></tr></thead>
            <tbody>
              {stock.length === 0 ? (
                <tr><td colSpan="5" className="text-center text-gray-500">Empty warehouse</td></tr>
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
    </div>
  );
}
