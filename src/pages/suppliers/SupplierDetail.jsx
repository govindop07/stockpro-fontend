import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../../api/axios';

export default function SupplierDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [supplier, setSupplier] = useState(null);
  const [orders, setOrders] = useState([]);
  const [rating, setRating] = useState('');

  useEffect(() => {
    api.get(`/suppliers/${id}`).then(r => setSupplier(r.data)).catch(() => navigate('/suppliers'));
    api.get(`/purchases/supplier/${id}`).then(r => setOrders(r.data)).catch(() => {});
  }, [id]);

  const handleRate = async (e) => {
    e.preventDefault();
    await api.put(`/suppliers/${id}/rating?rating=${rating}`);
    window.location.reload();
  };

  const handleDeactivate = async () => {
    if (confirm('Deactivate?')) { await api.put(`/suppliers/${id}/deactivate`); navigate('/suppliers'); }
  };

  if (!supplier) return <div className="text-center">Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <Link to="/suppliers" className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">← Back</Link>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <Link to={`/suppliers/${id}/edit`} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium transition-colors btn-sm">Edit</Link>
          {supplier.isActive && <button onClick={handleDeactivate} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 font-medium transition-colors btn-sm">Deactivate</button>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">{supplier.companyName}</div>
          <div className="p-6">
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>Contact</span><strong>{supplier.contactPerson}</strong></div>
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>Email</span><strong>{supplier.email}</strong></div>
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>Phone</span><strong>{supplier.phone}</strong></div>
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>Address</span><strong>{supplier.address}</strong></div>
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>Tax ID</span><strong>{supplier.taxId}</strong></div>
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>Terms</span><strong>{supplier.paymentTerms}</strong></div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">Performance</div>
          <div className="p-6 text-center">
            <div className="text-4xl font-bold text-blue-600">⭐ {supplier.performanceRating || '0'}</div>
            <form onSubmit={handleRate} className="mt-4" style={{ display: 'flex', gap: '0.5rem' }}>
              <input type="number" step="0.1" min="0" max="5" value={rating} onChange={e => setRating(e.target.value)} placeholder="0-5" style={{ width: '80px' }} required />
              <button type="submit" className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors btn-primary">Rate</button>
            </form>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mt-6">
        <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">Purchase Order History</div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200"><tr><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">PO</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Status</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Amount</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Date</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider"></th></tr></thead>
            <tbody>
              {orders.length === 0 ? <tr><td colSpan="5" className="text-center text-gray-500">No orders</td></tr> : orders.map(o => (
                <tr key={o.orderId}>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><Link to={`/purchases/${o.orderId}`}>{o.orderNumber}</Link></td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{o.status}</td><td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">${o.totalAmount}</td><td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{o.createdAt?.substring(0, 10)}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><Link to={`/purchases/${o.orderId}`} className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">View</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
