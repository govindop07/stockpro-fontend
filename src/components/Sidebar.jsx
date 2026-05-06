import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const { hasRole } = useAuth();

  const links = [
    { to: '/dashboard', icon: '📊', label: 'Dashboard', show: true },
    { to: '/products', icon: '📦', label: 'Products', show: true },
    { to: '/warehouses', icon: '🏭', label: 'Warehouses', show: true },
    { to: '/movements', icon: '🔄', label: 'Movements', show: true },
    { to: '/purchases', icon: '🛒', label: 'Purchase Orders', show: hasRole('OFFICER', 'MANAGER', 'ADMIN') },
    { to: '/suppliers', icon: '🚚', label: 'Suppliers', show: hasRole('OFFICER', 'MANAGER', 'ADMIN') },
    { to: '/alerts', icon: '🔔', label: 'Alerts', show: true },
    { to: '/reports', icon: '📈', label: 'Reports', show: hasRole('MANAGER', 'ADMIN') },
    { to: '/admin/users', icon: '👥', label: 'Users', show: hasRole('ADMIN') },
  ];

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col fixed inset-y-0 z-50 overflow-y-auto">
      <div className="flex items-center gap-3 p-6 border-b border-gray-800">
        <span className="text-2xl text-blue-500">📦</span>
        <span className="text-xl font-bold tracking-tight">StockPro</span>
      </div>
      <nav className="py-4 flex-1">
        {links.filter(l => l.show).map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <span className="text-lg w-6 text-center">{link.icon}</span>
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
