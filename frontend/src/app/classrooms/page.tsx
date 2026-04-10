'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { API_BASE_URL } from '@/lib/constants';

export default function ClassroomsPage() {
  const { token } = useAuth();
  const [classrooms, setClassrooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    if (token) {
      // First get user to know schoolId
      fetch(`${API_BASE_URL}/users/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(userData => {
          setUser(userData);
          if (userData.schoolId) {
            return fetch(`${API_BASE_URL}/schools/${userData.schoolId}/classrooms`, {
              headers: { 'Authorization': `Bearer ${token}` }
            });
          }
          throw new Error('No school associated');
        })
        .then(res => res ? res.json() : [])
        .then(data => {
          setClassrooms(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [token]);

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Classroom Management</h1>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '2rem' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Name</th>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Grade</th>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Section</th>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Capacity</th>
          </tr>
        </thead>
        <tbody>
          {classrooms.map(cls => (
            <tr key={cls.id}>
              <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{cls.name}</td>
              <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{cls.grade}</td>
              <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{cls.section}</td>
              <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{cls.capacity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
