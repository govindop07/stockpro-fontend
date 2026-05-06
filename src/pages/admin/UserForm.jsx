import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../api/axios';

const ROLES = ['STAFF', 'MANAGER', 'OFFICER', 'ADMIN'];

export default function UserForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', email: '', password: '', phone: '', role: 'STAFF', department: '' });
  const [error, setError] = useState('');
  
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try { 
      await api.post('/auth/register', form); 
      navigate('/admin/users'); 
    }
    catch (err) { setError(err.response?.data?.message || 'Failed'); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6"><Link to="/admin/users" className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">← Cancel</Link><h2>Create User</h2></div>
      {error && <div className="rounded-md bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-4">{error}</div>}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"><div className="p-6">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label><input name="fullName" value={form.fullName} onChange={handleChange} required /></div>
          <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Email *</label><input name="email" type="email" value={form.email} onChange={handleChange} required /></div>
          <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Password *</label><input name="password" type="password" value={form.password} onChange={handleChange} required /></div>
          <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Phone</label><input name="phone" value={form.phone} onChange={handleChange} /></div>
          <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Role *</label><select name="role" value={form.role} onChange={handleChange}>{ROLES.map(r => <option key={r} value={r}>{r}</option>)}</select></div>
          <div className="mb-4"><label className="block text-sm font-medium text-gray-700 mb-1">Department</label><input name="department" value={form.department} onChange={handleChange} /></div>
          <div className="flex justify-end gap-3 mt-6 md:col-span-2"><button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium transition-colors">Create User</button></div>
        </form>
      </div></div>
    </div>
  );
}
