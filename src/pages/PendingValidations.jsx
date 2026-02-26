import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getChecklistsFromLocalStorage } from '@/utils/checklistUtils';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const PendingValidations = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [checklists, setChecklists] = useState([]);

  useEffect(() => {
    // In a real app, filter by sector or specific assignment
    const all = getChecklistsFromLocalStorage();
    const pending = all.filter(c => c.status === 'Pending');
    setChecklists(pending);
  }, []);

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/')} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Dashboard
        </Button>
        <h1 className="text-3xl font-bold">Pending Validations</h1>
        <p className="text-slate-600">Review and validate operator checklists</p>
      </div>

      <div className="grid gap-4">
        {checklists.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-slate-500">
              No pending validations found.
            </CardContent>
          </Card>
        ) : (
          checklists.map(c => (
            <Card key={c.id}>
              <CardContent className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h3 className="font-bold text-lg">{c.checklistNumber}</h3>
                  <div className="text-sm text-slate-600 space-y-1">
                    <p>Machine: <span className="font-medium text-slate-900">{c.equipmentId}</span></p>
                    <p>Operator: <span className="font-medium text-slate-900">{c.responsiblePerson}</span></p>
                    <p>Date: {c.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">Pending</span>
                  <Button onClick={() => navigate(`/checklist/${c.id}`)}>
                    Review & Validate
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default PendingValidations;