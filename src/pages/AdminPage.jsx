import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useApi } from '../context/ApiContext';
import { AdminUserManagement } from '../components/admin/AdminUserManagement';
import { AdminRestaurantManagement } from '../components/admin/AdminRestaurantManagement';
import { AdminAddItem } from '../components/admin/AdminAddItem';

const TABS = [
  { id: 'users', label: 'User Management', icon: '👥' },
  { id: 'restaurants', label: 'Restaurant Management', icon: '🍽' },
  { id: 'additem', label: 'Add Item to Restaurant', icon: '➕' },
];

export function AdminPage() {
  const { apiKey } = useApi();
  const [activeTab, setActiveTab] = useState('users');

  if (!apiKey) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="page admin-page">
      <div className="page-header">
        <h1>Admin Panel</h1>
        <p>Manage users, restaurants, and menu items</p>
      </div>
      <div className="admin-tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>
      <div className="admin-content">
        {activeTab === 'users' && <AdminUserManagement />}
        {activeTab === 'restaurants' && <AdminRestaurantManagement />}
        {activeTab === 'additem' && <AdminAddItem />}
      </div>
    </div>
  );
}
