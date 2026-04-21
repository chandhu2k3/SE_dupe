'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { API_BASE_URL } from '@/lib/constants';

export default function AnnouncementsPage() {
  const { token } = useAuth();
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', content: '', targetRole: '' });

  const fetchData = async () => {
    if (!token) return;
    try {
      const userRes = await fetch(`${API_BASE_URL}/users/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const userData = await userRes.json();
      setUser(userData);

      if (userData.schoolId) {
        const annRes = await fetch(`${API_BASE_URL}/schools/${userData.schoolId}/announcements`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const annData = await annRes.json();
        setAnnouncements(annData);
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
      const response = await fetch(`${API_BASE_URL}/schools/${user.schoolId}/announcements`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setShowForm(false);
        setFormData({ title: '', content: '', targetRole: '' });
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
        <h1>School Announcements</h1>
        {(user?.role === 'ADMIN' || user?.role === 'TEACHER') && (
          <button 
            onClick={() => setShowForm(!showForm)}
            style={{ padding: '0.5rem 1rem', backgroundColor: '#0070f3', color: 'white', border: 'none', borderRadius: '4px' }}
          >
            {showForm ? 'Cancel' : 'New Announcement'}
          </button>
        )}
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
          <h3>Create Announcement</h3>
          <div style={{ marginBottom: '1rem' }}>
            <label>Title:</label><br />
            <input 
              type="text" 
              value={formData.title} 
              onChange={(e) => setFormData({...formData, title: e.target.value})} 
              required 
              style={{ width: '100%', padding: '0.5rem' }}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label>Content:</label><br />
            <textarea 
              value={formData.content} 
              onChange={(e) => setFormData({...formData, content: e.target.value})} 
              required 
              style={{ width: '100%', padding: '0.5rem', minHeight: '100px' }}
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label>Target Role (Optional):</label><br />
            <select 
              value={formData.targetRole} 
              onChange={(e) => setFormData({...formData, targetRole: e.target.value})}
              style={{ width: '100%', padding: '0.5rem' }}
            >
              <option value="">All Roles</option>
              <option value="TEACHER">Teachers Only</option>
              <option value="STUDENT">Students Only</option>
            </select>
          </div>
          <button type="submit" style={{ padding: '0.75rem 1.5rem', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>
            Post Announcement
          </button>
        </form>
      )}

      <div>
        {announcements.length === 0 ? <p>No announcements found.</p> : (
          announcements.map(ann => (
            <div key={ann.id} style={{ marginBottom: '1.5rem', padding: '1rem', borderBottom: '1px solid #eee' }}>
              <h3>{ann.title}</h3>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>
                Posted on: {new Date(ann.createdAt).toLocaleDateString()} | Target: {ann.targetRole || 'All'}
              </p>
              <p style={{ marginTop: '0.5rem' }}>{ann.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

