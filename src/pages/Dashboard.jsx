import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ products: 0, warehouses: 0, orders: 0, pendingPOs: 0, unreadAlerts: 0, lowStock: 0 });
  const [recentAlerts, setRecentAlerts] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [prodRes, whRes, poRes, alertRes] = await Promise.allSettled([
          api.get('/products'),
          api.get('/warehouses'),
          api.get('/purchases'),
          api.get(`/api/v1/alerts/recipient/${user.userId}`),
        ]);
        const products = prodRes.status === 'fulfilled' ? prodRes.value.data : [];
        const warehouses = whRes.status === 'fulfilled' ? whRes.value.data : [];
        const orders = poRes.status === 'fulfilled' ? poRes.value.data : [];
        const alerts = alertRes.status === 'fulfilled' ? alertRes.value.data : [];

        setStats({
          products: products.length,
          warehouses: warehouses.length,
          orders: orders.length,
          pendingPOs: orders.filter(o => o.status === 'PENDING_APPROVAL').length,
          unreadAlerts: alerts.filter(a => !a.isRead).length,
          lowStock: products.filter(p => p.isActive).length, // placeholder
        });
        setRecentAlerts(alerts.slice(0, 5));
      } catch { /* ignore */ }
    };
    load();
  }, [user]);

  const cards = [
    { label: 'Products', value: stats.products, icon: '📦', color: 'var(--accent-blue)', to: '/products' },
    { label: 'Warehouses', value: stats.warehouses, icon: '🏭', color: 'var(--accent-green)', to: '/warehouses' },
    { label: 'Purchase Orders', value: stats.orders, icon: '🛒', color: 'var(--accent-purple)', to: '/purchases' },
    { label: 'Pending Approval', value: stats.pendingPOs, icon: '⏳', color: 'var(--accent-orange)', to: '/purchases' },
    { label: 'Unread Alerts', value: stats.unreadAlerts, icon: '🔔', color: 'var(--accent-red)', to: '/alerts' },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2>Welcome back, {user?.fullName}</h2>
        <span className="px-2 py-1 text-xs font-semibold rounded-full uppercase tracking-wide bg-purple-100 text-purple-800">{user?.role}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map(c => (
          <Link to={c.to} key={c.label} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center justify-center hover:shadow-md transition-shadow" style={{ borderTopColor: c.color }}>
            <div className="text-3xl text-blue-500 mb-2">{c.icon}</div>
            <div className="text-2xl font-bold text-gray-800">{c.value}</div>
            <div className="text-sm text-gray-500 uppercase tracking-wider">{c.label}</div>
          </Link>
        ))}
      </div>

      {recentAlerts.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mt-6">
          <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800 text-lg">Recent Alerts</div>
          <div className="p-6">
            {recentAlerts.map(a => (
              <div key={a.alertId} className={`alert-item ${a.isRead ? '' : 'unread'}`}>
                <span className={`alert-severity ${a.severity?.toLowerCase()}`}>{a.severity}</span>
                <strong>{a.title}</strong>
                <span className="text-gray-500 ml-auto">{a.createdAt?.substring(0, 16)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
