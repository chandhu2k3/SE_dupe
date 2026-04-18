'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { API_BASE_URL } from '@/lib/constants';
import Link from 'next/link';

export default function SchoolsPage() {
  const { token } = useAuth();
  const [schools, setSchools] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (token) {
      fetch(`${API_BASE_URL}/schools`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
        .then(res => {
          if (!res.ok) throw new Error(`Status ${res.status}: ${res.statusText}`);
          return res.json();
        })
        .then(data => {
          setSchools(data);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
    }
  }, [token]);

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <h1>Schools Management</h1>
        <Link href="/schools/new">
          <button style={{ padding: '0.5rem 1rem', backgroundColor: '#0070f3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Add New School
          </button>
        </Link>
      </div>
      {error && <div style={{ color: 'red', marginBottom: '1rem', padding: '1rem', border: '1px solid red', borderRadius: '4px' }}>
        Failed to load schools: {error}
      </div>}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Name</th>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Code</th>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Email</th>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Status</th>
            <th style={{ border: '1px solid #ccc', padding: '0.5rem' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {schools.map(school => (
            <tr key={school.id}>
              <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{school.name}</td>
              <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{school.code}</td>
              <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{school.contactEmail}</td>
              <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>{school.isActive ? 'Active' : 'Inactive'}</td>
              <td style={{ border: '1px solid #ccc', padding: '0.5rem' }}>
                <button style={{ marginRight: '0.5rem' }}>Edit</button>
                <button style={{ color: 'red' }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

