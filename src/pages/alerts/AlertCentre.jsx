import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

export default function AlertCentre() {
  const { user } = useAuth();
  const [alerts, setAlerts] = useState([]);

  const load = async () => { 
    api.get(`/api/v1/alerts/recipient/${user.userId}`)
    .then(r => setAlerts(r.data))
    .catch(() => {}); 

    const data = await api.get(`/api/v1/alerts/recipient/${user.userId}`);
    console.log(data);
  };

  useEffect(() => { 
    load(); 
  }, []);

  const markRead = async (id) => { 
    await api.put(`/api/v1/alerts/${id}/read`); 
    load(); 
  };

  const acknowledge = async (id) => { 
    await api.put(`/api/v1/alerts/${id}/acknowledge`); 
    load(); 
  };

  const markAllRead = async () => { 
    await api.put(`/api/v1/alerts/recipient/${user.userId}/read-all`); 
    load(); 
  };

  const severityIcon = (s) => ({ CRITICAL: '🔴', WARNING: '🟡', INFO: '🔵' }[s] || '⚪');

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2>Alert Centre</h2>
        <button onClick={markAllRead} className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">Mark All Read</button>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {alerts.length === 0 ? (
          <div className="p-6 text-center text-gray-500" style={{ padding: '3rem' }}>
            <div style={{ fontSize: '3rem' }}>🔔</div>
            <p>No notifications</p>
          </div>
        ) : (
          <div className="space-y-4">
            {alerts.map(a => (
              <div key={a.alertId} className={`alert-item ${a.isRead ? '' : 'unread'}`}>
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-1 text-blue-500">{severityIcon(a.severity)}</span>
                  <div>
                    <strong>{a.title}</strong>
                    <p className="text-gray-500 text-sm">{a.message}</p>
                    <span className="text-sm text-gray-500">{a.type} · {a.createdAt?.substring(0, 16)}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  {!a.isRead && <button onClick={() => markRead(a.alertId)} className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors">✓ Read</button>}
                  {a.severity === 'CRITICAL' && !a.isAcknowledged && <button onClick={() => acknowledge(a.alertId)} className="px-3 py-1 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 text-sm font-medium transition-colors btn-danger">Ack</button>}
                  {a.isAcknowledged && <span className="px-2 py-1 text-xs font-semibold rounded-full uppercase tracking-wide bg-green-100 text-green-800">Ack'd</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
