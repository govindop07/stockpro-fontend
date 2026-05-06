import { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function ReportDashboard() {
  const [totalValue, setTotalValue] = useState(0);
  const [lowStock, setLowStock] = useState([]);
  const [topMoving, setTopMoving] = useState([]);
  const [deadStock, setDeadStock] = useState([]);

  useEffect(() => {
    const today = new Date().toISOString().substring(0, 10);
    const thirtyAgo = new Date(Date.now() - 30 * 86400000).toISOString().substring(0, 10);

    api.get(`/api/v1/reports/total-value?date=${today}`).then(r => setTotalValue(r.data)).catch(() => {});
    api.get('/api/v1/reports/low-stock').then(r => setLowStock(r.data)).catch(() => {});
    api.get(`/api/v1/reports/top-moving?startDate=${thirtyAgo}&endDate=${today}`).then(r => setTopMoving(r.data)).catch(() => {});
    api.get('/api/v1/reports/dead-stock?inactiveDays=90').then(r => setDeadStock(r.data)).catch(() => {});
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6"><h2>Reports & Analytics</h2></div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center justify-center hover:shadow-md transition-shadow" style={{ borderTopColor: 'var(--accent-green)' }}>
          <div className="text-3xl text-blue-500 mb-2">💰</div>
          <div className="text-2xl font-bold text-gray-800">${totalValue}</div>
          <div className="text-sm text-gray-500 uppercase tracking-wider">Total Stock Valuation</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center justify-center hover:shadow-md transition-shadow" style={{ borderTopColor: 'var(--accent-blue)' }}>
          <div className="text-3xl text-blue-500 mb-2">📈</div>
          <div className="text-2xl font-bold text-gray-800">{topMoving.length}</div>
          <div className="text-sm text-gray-500 uppercase tracking-wider">Top Moving (30d)</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center justify-center hover:shadow-md transition-shadow" style={{ borderTopColor: 'var(--accent-red)' }}>
          <div className="text-3xl text-blue-500 mb-2">💀</div>
          <div className="text-2xl font-bold text-gray-800">{deadStock.length}</div>
          <div className="text-sm text-gray-500 uppercase tracking-wider">Dead Stock (90d+)</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mt-6">
        <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">Low Stock Snapshot</div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200"><tr><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Date</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Warehouse</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Product</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Qty</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Value</th></tr></thead>
            <tbody>
              {lowStock.length === 0 ? <tr><td colSpan="5" className="text-center text-gray-500">No low stock records</td></tr> : lowStock.map((s, i) => (
                <tr key={i}>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{s.snapshotDate}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">WH-{s.warehouseId}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">PRD-{s.productId}</td>
                  <td className="text-red-600"><strong>{s.quantity}</strong></td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">${s.stockValue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
