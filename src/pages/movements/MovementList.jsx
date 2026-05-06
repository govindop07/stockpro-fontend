import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

export default function MovementList() {
  const [movements, setMovements] = useState([]);

  useEffect(() => { api.get('/api/v1/movements').then(r => setMovements(r.data)).catch(() => {}); }, []);

  const typeColor = (t) => ['STOCK_IN', 'TRANSFER_IN', 'RETURN'].includes(t) ? 'badge-success' : ['STOCK_OUT', 'TRANSFER_OUT'].includes(t) ? 'badge-danger' : 'badge-warning';

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2>Stock Movements</h2>
        <Link to="/movements/history" className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">Filter History</Link>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200"><tr><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Date</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Type</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Product</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Warehouse</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Qty</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Balance</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Ref</th></tr></thead>
            <tbody>
              {movements.length === 0 ? <tr><td colSpan="7" className="text-center">No movements</td></tr> : movements.map(m => (
                <tr key={m.movementId}>
                  <td className="text-sm">{m.movementDate?.substring(0, 16)}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><span className={`badge ${typeColor(m.movementType)}`}>{m.movementType}</span></td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><Link to={`/products/${m.productId}`}>PRD-{m.productId}</Link></td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><Link to={`/warehouses/${m.warehouseId}`}>WH-{m.warehouseId}</Link></td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><strong>{m.quantity}</strong></td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{m.balanceAfter ?? '-'}</td>
                  <td className="text-sm text-gray-500">{m.referenceType} {m.referenceId || ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
