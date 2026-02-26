import React from 'react';
import { useAuth } from '@/context/AuthContext';
import OperatorDashboard from '@/components/dashboard/OperatorDashboard';
import SupervisorDashboard from '@/components/dashboard/SupervisorDashboard';
import AdminDashboard from '@/components/dashboard/AdminDashboard';
import AppLayout from '@/components/AppLayout';

const Dashboard = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <AppLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#1a2a3a]">Dashboard</h1>
        <p className="text-slate-500">Overview of system activities and status</p>
      </div>
      
      {user.role === 'Admin' && <AdminDashboard />}
      {user.role === 'Supervisor' && <SupervisorDashboard />}
      {user.role === 'Operator' && <OperatorDashboard />}
    </AppLayout>
  );
};

export default Dashboard;