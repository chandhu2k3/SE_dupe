'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { API_BASE_URL, Role } from '@/lib/constants';
import { getToken } from '@/lib/auth';
import SuperAdminDashboard from '@/components/dashboards/SuperAdminDashboard';
import AdminDashboard from '@/components/dashboards/AdminDashboard';
import TeacherDashboard from '@/components/dashboards/TeacherDashboard';
import StudentDashboard from '@/components/dashboards/StudentDashboard';

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { role } = useAuth();

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = getToken();
        const res = await fetch(${"$"}{API_BASE_URL}/dashboard, {
          headers: { Authorization: Bearer {token} },
        });
        if (res.ok) setData(await res.json());
      } catch (err) {
        console.error('Dashboard fetch failed');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const renderDashboard = () => {
    switch (role) {
      case Role.SUPER_ADMIN: return <SuperAdminDashboard data={data} />;
      case Role.ADMIN: return <AdminDashboard data={data} />;
      case Role.TEACHER: return <TeacherDashboard data={data} />;
      case Role.STUDENT: return <StudentDashboard data={data} />;
      default: return <p>Unknown role</p>;
    }
  };

  if (loading) return <div style={{ padding: '2rem' }}>Loading dashboard...</div>;

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Dashboard</h1>
      <p>{data?.welcomeMessage}</p>
      {renderDashboard()}
    </div>
  );
}
