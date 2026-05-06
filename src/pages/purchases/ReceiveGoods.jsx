import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../../api/axios';

export default function ReceiveGoods() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [products, setProducts] = useState({});
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    api.get(`/purchases/${id}`).then(r => {
      setOrder(r.data);
      const q = {};
      r.data.items?.forEach(item => { q[item.itemId] = item.orderedQuantity - item.receivedQuantity; });
      setQuantities(q);
    }).catch(() => navigate('/purchases'));
    api.get('/products').then(r => {
      const map = {};
      r.data.forEach(p => map[p.productId] = p);
      setProducts(map);
    }).catch(() => {});
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const itemIds = Object.keys(quantities);
    const receivedQuantities = itemIds.map(k => quantities[k]);
    const params = new URLSearchParams();
    itemIds.forEach(id => params.append('itemIds', id));
    receivedQuantities.forEach(q => params.append('receivedQuantities', q));
    try {
      await api.put(`/purchases/${id}/receive?${params.toString()}`);
      navigate(`/purchases/${id}`);
    } catch (err) { alert('Failed: ' + (err.response?.data?.message || err.message)); }
  };

  if (!order) return <div className="text-center">Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <Link to={`/purchases/${id}`} className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">← Back</Link>
        <h2>Receive Goods — {order.orderNumber}</h2>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 border-b border-gray-200"><tr><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Product</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Ordered</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Received</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Pending</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Now Receiving</th></tr></thead>
              <tbody>
                {order.items?.map(item => {
                  const pending = item.orderedQuantity - item.receivedQuantity;
                  return (
                    <tr key={item.itemId}>
                      <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><strong>{products[item.productId]?.name || `PRD-${item.productId}`}</strong></td>
                      <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{item.orderedQuantity}</td>
                      <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{item.receivedQuantity}</td>
                      <td className="text-red-600"><strong>{pending}</strong></td>
                      <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">
                        <input type="number" min="0" max={pending} value={quantities[item.itemId] || 0}
                          onChange={e => setQuantities({ ...quantities, [item.itemId]: parseInt(e.target.value) || 0 })}
                          disabled={pending <= 0} style={{ width: '100px' }} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="p-6" style={{ textAlign: 'right' }}>
            <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 font-medium transition-colors">✓ Confirm Receipt</button>
          </div>
        </div>
      </form>
    </div>
  );
}
