'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { API_BASE_URL, Role } from '@/lib/constants';

export default function UsersPage() {
  const { token } = useAuth();
  const [users, setUsers] = useState<any[]>([]);
  const [schools, setSchools] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    role: Role.STUDENT,
    schoolId: ''
  });

  const fetchData = async () => {
    if (!token) return;
    try {
      // Fetch users (simplified for demo, usually need schoolId)
      const userRes = await fetch(`${API_BASE_URL}/users/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const me = await userRes.json();
      
      const queryParams = me.role === 'SUPER_ADMIN' ? '' : `?schoolId=${me.schoolId || ''}`;
      const listRes = await fetch(`${API_BASE_URL}/users${queryParams}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (listRes.ok) {
        const data = await listRes.json();
        setUsers(data);
      } else {
        setUsers([me]); // Fallback to current user if list fails
      }

      // Fetch schools for the form
      const schoolRes = await fetch(`${API_BASE_URL}/schools`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (schoolRes.ok) {
        const schoolData = await schoolRes.json();
        setSchools(schoolData);
      }

      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setShowForm(false);
        setFormData({ email: '', password: '', firstName: '', lastName: '', role: Role.STUDENT, schoolId: '' });
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <h1>User Management</h1>
        <button 
          onClick={() => setShowForm(!showForm)}
          style={{ padding: '0.5rem 1rem', backgroundColor: '#0070f3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          {showForm ? 'Cancel' : 'Add New User'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px', maxWidth: '500px' }}>
          <h3>Create User</h3>
          <div style={{ marginBottom: '0.5rem' }}>
            <input type="text" placeholder="First Name" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} required style={{ width: '100%', padding: '0.4rem' }} />
          </div>
          <div style={{ marginBottom: '0.5rem' }}>
            <input type="text" placeholder="Last Name" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} required style={{ width: '100%', padding: '0.4rem' }} />
          </div>
          <div style={{ marginBottom: '0.5rem' }}>
            <input type="email" placeholder="Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required style={{ width: '100%', padding: '0.4rem' }} />
          </div>
          <div style={{ marginBottom: '0.5rem' }}>
            <input type="password" placeholder="Password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required style={{ width: '100%', padding: '0.4rem' }} />
          </div>
          <div style={{ marginBottom: '0.5rem' }}>
            <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value as Role})} style={{ width: '100%', padding: '0.4rem' }}>
              <option value={Role.ADMIN}>Admin</option>
              <option value={Role.TEACHER}>Teacher</option>
              <option value={Role.STUDENT}>Student</option>
            </select>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <select value={formData.schoolId} onChange={e => setFormData({...formData, schoolId: e.target.value})} required style={{ width: '100%', padding: '0.4rem' }}>
              <option value="">Select School</option>
              {schools.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <button type="submit" style={{ padding: '0.5rem 1rem', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>Save User</button>
        </form>
      )}

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Name</th>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Email</th>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Role</th>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{user.firstName} {user.lastName}</td>
              <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{user.email}</td>
              <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{user.role}</td>
              <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{user.isActive ? 'Active' : 'Inactive'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

