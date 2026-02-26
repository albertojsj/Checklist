import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, CheckCircle, AlertOctagon } from 'lucide-react';
import { getChecklistsFromLocalStorage } from '@/utils/checklistUtils';
import { useAuth } from '@/context/AuthContext';

const SupervisorDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [pendingCount, setPendingCount] = useState(0);
  const [recentPending, setRecentPending] = useState([]);

  useEffect(() => {
    const all = getChecklistsFromLocalStorage();
    // Filter logic: Checklists in user's sector that are pending
    // Note: In a real app, strict sector matching would apply.
    // For demo, we just show all 'Pending' if we assume single supervisor or simplified logic
    const pending = all.filter(c => c.status === 'Pending');
    setPendingCount(pending.length);
    setRecentPending(pending.slice(0, 5));
  }, [user]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Supervisor Dashboard</h2>
          <p className="text-slate-500">Sector Overview</p>
        </div>
        <Button onClick={() => navigate('/validations')} className="bg-blue-600">
          Go to Validation Queue
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-yellow-50 border-yellow-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-yellow-800">Pending Validations</CardTitle>
            <AlertOctagon className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-900">{pendingCount}</div>
            <p className="text-xs text-yellow-700">Checklists awaiting your review</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
            <ClipboardList className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/')}>
              View All History
            </Button>
            <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/validations')}>
              Process Validation Queue
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Validation Queue (Preview)</CardTitle>
        </CardHeader>
        <CardContent>
           <div className="space-y-4">
            {recentPending.length === 0 ? (
              <p className="text-slate-500 text-center py-4">No pending validations.</p>
            ) : (
              recentPending.map(checklist => (
                <div key={checklist.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium">{checklist.checklistNumber}</p>
                    <p className="text-sm text-slate-500">
                      {checklist.responsiblePerson} • {checklist.equipmentId}
                    </p>
                  </div>
                  <Button size="sm" onClick={() => navigate(`/checklist/${checklist.id}`)}>
                    Review
                  </Button>
                </div>
              ))
            )}
           </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SupervisorDashboard;