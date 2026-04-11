'use client';

import { useEffect, useState } from 'react';
import { API_BASE_URL } from '@/lib/constants';
import { getToken } from '@/lib/auth';

interface Announcement {
  id: string;
  title: string;
  content: string;
  targetRole: string | null;
  createdAt: string;
}

interface User {
  id: string;
  role: string;
  schoolId: string;
}

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [targetRole, setTargetRole] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = getToken();
      const userRes = await fetch(${"$"}{API_BASE_URL}/users/me, {
        headers: { Authorization: Bearer {token} },
      });
      if (userRes.ok) {
        const userData = await userRes.json();
        setUser(userData);
        if (userData.schoolId) {
          const annRes = await fetch(${"$"}{API_BASE_URL}/schools/{userData.schoolId}/announcements, {
            headers: { Authorization: Bearer {token} },
          });
          if (annRes.ok) setAnnouncements(await annRes.json());
        }
      }
    } catch (err) {
      console.error('Failed to load announcements');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = getToken();
    await fetch(${"$"}{API_BASE_URL}/schools/{user?.schoolId}/announcements, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: Bearer {token} },
      body: JSON.stringify({ title, content, targetRole: targetRole || null }),
    });
    setShowForm(false);
    fetchData();
  };

  if (loading) return <div style={{ padding: '2rem' }}>Loading...</div>;

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Announcements</h1>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <div style={{ marginBottom: '1rem' }}>
            <label>Title:</label><br />
            <input value={title} onChange={(e) => setTitle(e.target.value)} required style={{ width: '100%', padding: '0.5rem' }} />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label>Content:</label><br />
            <textarea value={content} onChange={(e) => setContent(e.target.value)} required style={{ width: '100%', padding: '0.5rem', minHeight: '100px' }} />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label>Target Role:</label><br />
            <select value={targetRole} onChange={(e) => setTargetRole(e.target.value)} style={{ padding: '0.5rem' }}>
              <option value="">All Roles</option>
              <option value="ADMIN">Admin</option>
              <option value="TEACHER">Teacher</option>
              <option value="STUDENT">Student</option>
            </select>
          </div>
          <button type="submit" style={{ padding: '0.5rem 1rem', backgroundColor: '#333', color: 'white', border: 'none', borderRadius: '4px' }}>Create</button>
        </form>
      )}

      {announcements.length === 0 ? (
        <p>No announcements found.</p>
      ) : (
        announcements.map((a) => (
          <div key={a.id} style={{ border: '1px solid #ddd', padding: '1rem', marginBottom: '1rem', borderRadius: '8px' }}>
            <h3>{a.title}</h3>
            <p>{a.content}</p>
            <small>Target: {a.targetRole || 'All'} | {new Date(a.createdAt).toLocaleDateString()}</small>
          </div>
        ))
      )}
    </div>
  );
}
