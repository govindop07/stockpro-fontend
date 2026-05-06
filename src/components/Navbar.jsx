import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-end px-8 sticky top-0 z-40">
      <div className="topbar-search">
        {/* placeholder for future global search */}
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-gray-700">
          {user?.fullName} <span className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full text-xs font-bold ml-2">{user?.role}</span>
        </span>
        <button className="bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors px-4 py-2 border border-red-200" onClick={handleLogout}>Logout</button>
      </div>
    </header>
  );
}
