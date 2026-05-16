import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

export default function WarehouseList() {
  const [warehouses, setWarehouses] = useState([]);
  const { hasRole } = useAuth();

  useEffect(() => {
    api.get('/warehouses').then(r => setWarehouses(r.data)).catch(() => {
      console.log("Error while fetching warehouses");
    });
    // fetchWarehouses();
  }, []);

  // const fetchWarehouses = async () => {
  //   const warehousesList = await api.get('http://localhost:8083/warehouses/');
  //   console.log(warehousesList.data);
  // }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2>Warehouses</h2>
        {hasRole('ADMIN') && <Link to="/warehouses/new" className="px-4 py-2 rounded transition-colors">+ Add Warehouse</Link>}
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200"><tr><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">ID</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Name</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Location</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Capacity</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Status</th><th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Actions</th></tr></thead>
            <tbody>
              {warehouses.map(w => (
                <tr key={w.warehouseId}>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">WH-{w.warehouseId}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><strong>{w.name}</strong></td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{w.location}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">
                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden inline-block align-middle mr-2">
                      <div className="h-full bg-blue-500" style={{ width: `${w.capacity > 0 ? (w.usedCapacity * 100 / w.capacity) : 0}%` }}></div>
                    </div>
                    <span className="text-sm">{w.usedCapacity}/{w.capacity}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><span className={`badge ${w.isActive ? 'badge-success' : 'badge-danger'}`}>{w.isActive ? 'Active' : 'Inactive'}</span></td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">
                    <Link to={`/warehouses/${w.warehouseId}`} className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">View</Link>
                    <Link to={`/warehouses/${w.warehouseId}/stock`} className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors btn-warning ml-1">Stock</Link>
                  </td>
                </tr>
              ))}
              {warehouses.length === 0 && <tr><td colSpan="6" className="text-center">No warehouses</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
