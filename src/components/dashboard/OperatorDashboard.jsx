import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Plus, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { getChecklistsFromLocalStorage } from '@/utils/checklistUtils';
import { useAuth } from '@/context/AuthContext';

const OperatorDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, pending: 0, rejected: 0 });
  const [recentChecklists, setRecentChecklists] = useState([]);

  useEffect(() => {
    const all = getChecklistsFromLocalStorage();
    // Filter for current user
    const myChecklists = all.filter(c => c.responsiblePerson === user.name || c.userId === user.id);
    
    setStats({
      total: myChecklists.length,
      pending: myChecklists.filter(c => c.status === 'Pending').length,
      rejected: myChecklists.filter(c => c.status === 'Rejected').length
    });

    setRecentChecklists(myChecklists.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5));
  }, [user]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Operator Dashboard</h2>
          <p className="text-slate-500">Welcome back, {user.name}</p>
        </div>
        <Button onClick={() => navigate('/new')} className="bg-blue-600">
          <Plus className="mr-2 h-4 w-4" /> New Checklist
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Checklists</CardTitle>
            <Clock className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-slate-500">Total submitted</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pending}</div>
            <p className="text-xs text-slate-500">Awaiting supervisor</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Action Required</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.rejected}</div>
            <p className="text-xs text-slate-500">Rejected checklists</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Checklists</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentChecklists.length === 0 ? (
              <p className="text-slate-500 text-center py-4">No checklists found.</p>
            ) : (
              recentChecklists.map(checklist => (
                <div key={checklist.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium">{checklist.checklistNumber}</p>
                    <p className="text-sm text-slate-500">{checklist.date} • {checklist.equipmentId}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      checklist.status === 'Validated' ? 'bg-green-100 text-green-700' :
                      checklist.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {checklist.status || 'Pending'}
                    </span>
                    <Button variant="outline" size="sm" onClick={() => navigate(`/checklist/${checklist.id}`)}>
                      View
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OperatorDashboard;