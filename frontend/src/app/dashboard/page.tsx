'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { API_BASE_URL, Role } from '@/lib/constants';
import SuperAdminDashboard from '@/components/dashboards/SuperAdminDashboard';
import AdminDashboard from '@/components/dashboards/AdminDashboard';
import TeacherDashboard from '@/components/dashboards/TeacherDashboard';
import StudentDashboard from '@/components/dashboards/StudentDashboard';

export default function DashboardPage() {
  const { token, role, logout } = useAuth();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (token) {
      fetch(`${API_BASE_URL}/dashboard`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
        .then(res => {
          if (!res.ok) throw new Error(`Status ${res.status}: ${res.statusText}`);
          return res.json();
        })
        .then(data => {
          setData(data);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
    }
  }, [token]);

  if (loading) return <div>Loading...</div>;

  const renderDashboard = () => {
    if (error) return (
      <div style={{ color: 'red', padding: '1rem', border: '1px solid red', borderRadius: '4px' }}>
        Failed to load dashboard data: {error}
      </div>
    );
    switch (role) {
      case Role.SUPER_ADMIN: return <SuperAdminDashboard data={data} />;
      case Role.ADMIN: return <AdminDashboard data={data} />;
      case Role.TEACHER: return <TeacherDashboard data={data} />;
      case Role.STUDENT: return <StudentDashboard data={data} />;
      default: return <div>Invalid Role</div>;
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <h1>{data?.welcomeMessage || 'Dashboard'}</h1>
        <button onClick={logout} style={{ padding: '0.5rem 1rem' }}>Logout</button>
      </div>
      {renderDashboard()}
    </div>
  );
}



