import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';

export default function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => { 
    api.get('/auth/users').then(r => setUsers(r.data)).catch(() => {
      console.log("error while fetching users");
    });
    fetchUsers();
  }, []);
  
  const fetchUsers = async () => {
    const data = await api.get('http://localhost:8081/auth/users');
    console.log(data.data);
  }

  const deactivate = async (id) => { 
    if (confirm('Deactivate?')) { 
      await api.put(`/auth/deactivate/${id}`); 
      window.location.reload(); 
    } 
  };

  const activate = async (id) => { 
    if (confirm('Activate?')) { 
      await api.put(`/auth/activate/${id}`); 
      window.location.reload(); 
    } 
  };
  
  const roleColor = (r) => ({ ADMIN: 'badge-danger', MANAGER: 'badge-info', OFFICER: 'badge-warning' }[r] || 'badge-muted');

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2>User Management</h2>
        <Link to="/admin/users/new" className="px-4 py-2 roundedfont-medium transition-colors">
					+ Add User
				</Link>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">ID
                </th>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Name</th>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Email</th>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Role</th>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-sm font-medium text-gray-600 uppercase tracking-wider"></th>
              </tr>
            </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.userId}>
                <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{u.userId}</td>
                <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><strong>{u.fullName}</strong></td>
                <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{u.email}</td>
                <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><span className={`badge ${roleColor(u.role)}`}>{u.role}</span></td>
                <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100"><span className={`badge ${u.isActive ? 'badge-success' : 'badge-danger'}`}>{u.isActive ? 'Active' : 'Inactive'}</span></td>
                <td className="px-4 py-3 text-sm text-gray-800 border-b border-gray-100">{
                  u.isActive ? <button onClick={() => deactivate(u.userId)}
                    className="px-3 py-1 bg-gray-200 text-gray-800 rounded cursor-pointer hover:bg-gray-300 text-sm font-medium transition-colors btn-danger">Deactivate</button>
                    :
                    <button onClick={() => activate(u.userId)}
                    className="px-3 py-1 bg-gray-200 cursor-pointer text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">Activate</button>
                  }
                </td>
              </tr>
              ))
            }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
