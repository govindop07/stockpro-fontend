import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../../api/axios';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [stock, setStock] = useState([]);

  useEffect(() => {
    api.get(`/products/${id}`).then(r => setProduct(r.data)).catch(() => navigate('/products'));
    api.get(`/warehouses/stock/product/${id}`).then(r => setStock(r.data)).catch(() => {});
  }, [id]);

  const handleDeactivate = async () => {
    if (!confirm('Deactivate this product?')) return;
    try {
      await api.put(`/products/${id}/deactivate`);
      navigate('/products');
    } catch (err) {
      alert('Failed to deactivate product: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleReactivate = async () => {
    if (!confirm('Reactivate this product?')) return;
    try {
      await api.put(`/products/${id}/reactivate`);
      navigate('/products');
    } catch (err) {
      alert('Failed to reactivate product: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this product permanently?')) return;
    try {
      await api.delete(`/products/${id}`);
      navigate('/products');
    } catch (err) {
      alert('Failed to delete product: ' + (err.response?.data?.message || err.message));
    }
  };

  if (!product) return <div className="text-center">Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <Link to="/products" className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">← Back</Link>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <Link to={`/products/${id}/edit`} className="px-4 py-2 rounded font-medium transition-colors btn-sm">Edit</Link>
          {product.isActive ? (
            <button onClick={handleDeactivate} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 font-medium transition-colors btn-sm">Deactivate</button>
          ) : (
            <button onClick={handleReactivate} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 font-medium transition-colors btn-sm">Reactivate</button>
          )}
          <button onClick={handleDelete} className="px-4 py-2 bg-red-800 text-white rounded hover:bg-red-900 font-medium transition-colors btn-sm">Delete</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">
            {product.name}
            <span className={`badge ml-auto ${product.isActive ? 'badge-success' : 'badge-danger'}`}>{product.isActive ? 'Active' : 'Inactive'}</span>
          </div>
          <div className="p-6">
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>SKU</span><strong>{product.sku}</strong></div>
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>Category</span><strong>{product.category}</strong></div>
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>Brand</span><strong>{product.brand}</strong></div>
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>Barcode</span><strong className="font-mono">{product.barcode}</strong></div>
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>Cost Price</span><strong>${product.costPrice}</strong></div>
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>Selling Price</span><strong>${product.sellingPrice}</strong></div>
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>UoM</span><strong>{product.unitOfMeasure}</strong></div>
            {product.description && <p className="mt-4 text-gray-500">{product.description}</p>}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">Inventory Thresholds</div>
          <div className="p-6">
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>Reorder Level</span><strong className="text-yellow-600">{product.reorderLevel}</strong></div>
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>Max Stock</span><strong className="text-blue-500">{product.maxStockLevel}</strong></div>
            <div className="flex justify-between py-3 border-b border-gray-100 last:border-0"><span>Lead Time</span><strong>{product.leadTimeDays} days</strong></div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mt-6">
        <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">Stock Levels Across Warehouses</div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200"><tr><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Warehouse</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Location</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Total</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Reserved</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Available</th></tr></thead>
            <tbody>
              {stock.length === 0 ? (
                <tr><td colSpan="5" className="text-center text-gray-500">No stock data</td></tr>
              ) : stock.map(s => (
                <tr key={s.stockId}>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><Link to={`/warehouses/${s.warehouseId}`}>WH-{s.warehouseId}</Link></td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{s.locationRef || '-'}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><strong>{s.quantity}</strong></td>
                  <td className="text-yellow-600">{s.reservedQuantity}</td>
                  <td className="text-green-600"><strong>{s.availableQuantity}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
