import { useState } from 'react';
import { useApi } from '../../context/ApiContext';
import { getAllUsers, updatePassword, deleteUser } from '../../user';

export function AdminUserManagement() {
  const { apiKey, setApiKey } = useApi();
  const [users, setUsers] = useState([]);
  const [usersMsg, setUsersMsg] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [updateMsg, setUpdateMsg] = useState('');
  const [deleteMsg, setDeleteMsg] = useState('');

  const handleGetUsers = async () => {
    setUsersMsg('');
    setUsers([]);
    const result = await getAllUsers();
    if (result.success) {
      setUsers(result.users);
      setUsersMsg(result.users.length ? '' : 'No users found.');
    } else {
      setUsersMsg(`Error: ${result.message}`);
    }
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setUpdateMsg('');
    if (!newPassword.trim()) {
      setUpdateMsg('New password required.');
      return;
    }
    const result = await updatePassword(newPassword);
    setUpdateMsg(result.success ? '✓ Password updated.' : `Error: ${result.message}`);
  };

  const handleDeleteUser = async () => {
    setDeleteMsg('');
    const result = await deleteUser();
    if (result.success) {
      setApiKey(null);
      setDeleteMsg('✓ User deleted.');
    } else {
      setDeleteMsg(`Error: ${result.message}`);
    }
  };

  return (
    <div className="admin-section card">
      <h2>👥 User Management</h2>
      <div className="card-inner">
        <div className="form-group">
          <h3>All Users</h3>
          <button type="button" onClick={handleGetUsers}>
            Get All Users
          </button>
          {usersMsg && <p className="message">{usersMsg}</p>}
          {users.length > 0 && (
            <div className="users-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Email</th>
                    <th>User Code</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u, i) => (
                    <tr key={i}>
                      <td>{typeof u === 'object' ? (u.userEmail ?? u.email ?? '-') : String(u)}</td>
                      <td><code>{typeof u === 'object' ? (u.usercode ?? '-') : '-'}</code></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <div className="form-group">
          <h3>Update My Password</h3>
          <form onSubmit={handleUpdatePassword} className="form-inline">
            <input
              type="password"
              placeholder="New password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            <button type="submit">Update Password</button>
          </form>
          <p className="message">{updateMsg}</p>
        </div>
        <div className="form-group">
          <h3>Delete My Account</h3>
          <button type="button" onClick={handleDeleteUser} className="btn-danger">
            Delete Current User
          </button>
          <p className="message">{deleteMsg}</p>
        </div>
      </div>
    </div>
  );
}
