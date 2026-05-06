import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

export default function SupplierList() {
  const [suppliers, setSuppliers] = useState([]);

  useEffect(() => { api.get('/suppliers').then(r => setSuppliers(r.data)).catch(() => {}); }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2>Suppliers</h2>
        <Link to="/suppliers/new" className="px-4 py-2 rounded font-medium transition-colors">+ Add Supplier</Link>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200"><tr><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Company</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Contact</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Email</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Rating</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Status</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider"></th></tr></thead>
            <tbody>
              {suppliers.map(s => (
                <tr key={s.supplierId}>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><strong>{s.companyName}</strong></td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{s.contactPerson}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{s.email}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">⭐ {s.performanceRating || '-'}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><span className={`badge ${s.isActive ? 'badge-success' : 'badge-danger'}`}>{s.isActive ? 'Active' : 'Inactive'}</span></td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><Link to={`/suppliers/${s.supplierId}`} className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">View</Link></td>
                </tr>
              ))}
              {suppliers.length === 0 && <tr><td colSpan="6" className="text-center">No suppliers</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
