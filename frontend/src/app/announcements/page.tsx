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

  if (loading) return <div style={{ padding: '2rem' }}>Loading...</div>;

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Announcements</h1>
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
