import React from 'react';
import Link from 'next/link';

export default function AdminDashboard({ data }: { data: any }) {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
          <h3>Users in School</h3>
          <p style={{ fontSize: '2rem' }}>{data?.stats?.totalUsersInSchool || 0}</p>
        </div>
      </div>
      <div>
        <h3>School Management</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: '0.5rem' }}>
            <Link href="/classrooms" style={{ color: '#0070f3' }}>Manage Classrooms</Link>
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <Link href="/announcements" style={{ color: '#0070f3' }}>Post Announcement</Link>
          </li>
          <li>
            <Link href="/users" style={{ color: '#0070f3' }}>Manage Staff & Students</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
