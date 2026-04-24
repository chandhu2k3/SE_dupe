import React from 'react';
import Link from 'next/link';

export default function SuperAdminDashboard({ data }: { data: any }) {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
          <h3>Total Schools</h3>
          <p style={{ fontSize: '2rem' }}>{data?.stats?.totalSchools || 0}</p>
        </div>
        <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
          <h3>Total Users</h3>
          <p style={{ fontSize: '2rem' }}>{data?.stats?.totalUsers || 0}</p>
        </div>
      </div>
      <div>
        <h3>Quick Actions</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: '0.5rem' }}>
            <Link href="/schools" style={{ color: '#0070f3' }}>Manage Schools</Link>
          </li>
          <li>
            <Link href="/users" style={{ color: '#0070f3' }}>Manage Users</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

