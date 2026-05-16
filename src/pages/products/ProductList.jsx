import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const url = search ? `/products/search?name=${search}` : '/products';
      const res = await api.get(url);
      setProducts(res.data);
    } catch { setProducts([]); }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2>Products</h2>
        <Link to="/products/new" className="px-4 py-2 rounded font-medium transition-colors">+ Add Product</Link>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input placeholder="Search products by name..." value={search} onChange={e => setSearch(e.target.value)} />
        <button type="submit" className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">Search</button>
      </form>

      <div className="bg-white pl-8 rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">SKU</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Name</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Category</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Cost</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Price</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Status</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="7" className="text-center">Loading...</td></tr>
              ) : products.length === 0 ? (
                <tr><td colSpan="7" className="text-center">No products found</td></tr>
              ) : products.map(p => (
                <tr key={p.productId}>
                  <td className="font-mono">{p.sku}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><strong>{p.name}</strong></td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{p.category}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">₹{p.costPrice}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">₹{p.sellingPrice}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><span className={`badge ${p.isActive ? 'badge-success' : 'badge-danger'}`}>{p.isActive ? 'Active' : 'Inactive'}</span></td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">
                    <Link to={`/products/${p.productId}`} className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">View</Link>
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
