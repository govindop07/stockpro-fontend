import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

export default function PurchaseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, hasRole } = useAuth();
  const [order, setOrder] = useState(null);
  const [supplier, setSupplier] = useState(null);
  const [warehouse, setWarehouse] = useState(null);
  const [products, setProducts] = useState({});

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/purchases/${id}`);
        setOrder(res.data);
        if (res.data.supplierId) api.get(`/suppliers/${res.data.supplierId}`).then(r => setSupplier(r.data)).catch(() => {});
        if (res.data.targetWarehouseId) api.get(`/warehouses/${res.data.targetWarehouseId}`).then(r => setWarehouse(r.data)).catch(() => {});
        api.get('/products').then(r => {
          const map = {};
          r.data.forEach(p => map[p.productId] = p);
          setProducts(map);
        }).catch(() => {});
      } catch { navigate('/purchases'); }
    };
    load();
  }, [id]);

  const approve = async () => { await api.put(`/purchases/${id}/approve`); window.location.reload(); };
  const cancel = async () => { if (confirm('Cancel this PO?')) { await api.put(`/purchases/${id}/cancel`); window.location.reload(); } };

  if (!order) return <div className="text-center">Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <Link to="/purchases" className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">← Back</Link>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {order.status === 'PENDING_APPROVAL' && hasRole('MANAGER', 'ADMIN') && <button onClick={approve} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 font-medium transition-colors btn-sm">✓ Approve</button>}
          {['APPROVED', 'SHIPPED', 'PARTIALLY_DELIVERED'].includes(order.status) && <Link to={`/purchases/${id}/receive`} className="px-4 py-2 rounded font-medium btn-sm">📦 Receive Goods</Link>}
          {['DRAFT', 'PENDING_APPROVAL'].includes(order.status) && <button onClick={cancel} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 font-medium transition-colors btn-sm">✕ Cancel</button>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center justify-center hover:shadow-md transition-shadow">
          <div className="text-sm text-gray-500 uppercase tracking-wider">PO Number</div>
          <div className="text-2xl font-bold text-gray-800 font-mono">{order.orderNumber}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center justify-center hover:shadow-md transition-shadow">
          <div className="text-sm text-gray-500 uppercase tracking-wider">Status</div>
          <div className="text-2xl font-bold text-gray-800">{order.status}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center justify-center hover:shadow-md transition-shadow">
          <div className="text-sm text-gray-500 uppercase tracking-wider">Expected</div>
          <div className="text-2xl font-bold text-gray-800">{order.expectedDeliveryDate?.substring(0, 10) || 'TBD'}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center justify-center hover:shadow-md transition-shadow" style={{ borderTopColor: 'var(--accent-green)' }}>
          <div className="text-sm text-gray-500 uppercase tracking-wider">Total</div>
          <div className="text-2xl font-bold text-gray-800">₹{order.totalAmount}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">Supplier</div>
          <div className="p-6">
            {supplier ? (<><strong>{supplier.companyName}</strong><p>{supplier.contactPerson} · {supplier.email}</p></>) : <span className="text-gray-500">Loading...</span>}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">Destination</div>
          <div className="p-6">
            {warehouse ? (<><strong>{warehouse.name}</strong><p>{warehouse.address}</p></>) : <span className="text-gray-500">Loading...</span>}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mt-6">
        <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">Line Items</div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200"><tr><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Product</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Unit Price</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Ordered</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Received</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Subtotal</th></tr></thead>
            <tbody>
              {order.items?.map(item => (
                <tr key={item.itemId}>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><strong>{products[item.productId]?.name || `PRD-${item.productId}`}</strong><br /><span className="text-sm text-gray-500">{products[item.productId]?.sku}</span></td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">₹{item.unitPrice}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><strong>{item.orderedQuantity}</strong></td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><span className={`badge ${item.receivedQuantity >= item.orderedQuantity ? 'badge-success' : item.receivedQuantity > 0 ? 'badge-warning' : 'badge-muted'}`}>{item.receivedQuantity}</span></td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><strong>₹{item.subtotal}</strong></td>
                </tr>
              ))}
            </tbody>
            <tfoot><tr><td colSpan="4" className="text-right"><strong>Total:</strong></td><td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><strong className="text-green-600">₹{order.totalAmount}</strong></td></tr></tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
