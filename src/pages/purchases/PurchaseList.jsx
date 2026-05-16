import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

const STATUSES = ['ALL', 'DRAFT', 'PENDING_APPROVAL', 'APPROVED', 'SHIPPED', 'PARTIALLY_DELIVERED', 'DELIVERED', 'CANCELLED'];

export default function PurchaseList() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    const url = filter === 'ALL' ? '/purchases' : `/purchases/status/${filter}`;
    api.get(url).then(r => setOrders(r.data)).catch(() => setOrders([]));
    // api.get(url).then(r => setOrders(r.data)).catch((err) => {
    //   console.log("something went wrong");
    //   console.log(err);
    // });
  }, [filter]);

  const statusColor = (s) => {
    const map = { DRAFT: 'badge-muted', PENDING_APPROVAL: 'badge-warning', APPROVED: 'badge-info', DELIVERED: 'badge-success', CANCELLED: 'badge-danger' };
    return map[s] || 'badge-info';
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2>Purchase Orders</h2>
        <Link to="/purchases/new" className="px-4 py-2 rounded font-medium">+ Create PO</Link>
      </div>
      <div className="flex flex-wrap gap-3 mb-4">
        {STATUSES.map(s => (
          <button key={s} className={`btn btn-sm ${filter === s ? 'btn-primary' : ''}`} onClick={() => setFilter(s)}>{s.replace(/_/g, ' ')}</button>
        ))}
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mt-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">PO Number</th>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Total</th>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Expected</th>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Created</th>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? <tr><td colSpan="6" className="text-center">No orders found</td></tr> : orders.map(o => (
                <tr key={o.orderId}>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><strong>{o.orderNumber}</strong></td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><span className={`badge ${statusColor(o.status)}`}>{o.status}</span></td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">₹{o.totalAmount}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{o.expectedDeliveryDate?.substring(0, 10) || '-'}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{o.createdAt?.substring(0, 10)}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">
                    <Link to={`/purchases/${o.orderId}`} className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
