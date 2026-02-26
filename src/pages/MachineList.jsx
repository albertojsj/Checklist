import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getMachines, saveMachine, deleteMachine, getSectors } from '@/utils/storageUtils';
import { Plus, Trash2, Edit } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const MachineList = () => {
  const [machines, setMachines] = useState([]);
  const [sectors, setSectors] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingMachine, setEditingMachine] = useState(null);
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: '',
    type: 'Excavator',
    mileage: 0,
    sectorId: '',
    status: 'Active'
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setMachines(getMachines());
    setSectors(getSectors());
  };

  const getSectorName = (id) => {
    const s = sectors.find(sec => sec.id === id);
    return s ? s.name : 'Unknown';
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this machine?')) {
      deleteMachine(id);
      loadData();
      toast({ title: 'Machine deleted' });
    }
  };

  const handleEdit = (machine) => {
    setEditingMachine(machine);
    setFormData(machine);
    setIsDialogOpen(true);
  };

  const handleAddNew = () => {
    setEditingMachine(null);
    setFormData({
      name: '',
      type: 'Excavator',
      mileage: 0,
      sectorId: sectors[0]?.id || '',
      status: 'Active'
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const machineData = {
      id: editingMachine ? editingMachine.id : `machine-${Date.now()}`,
      ...formData
    };
    
    saveMachine(machineData);
    loadData();
    setIsDialogOpen(false);
    toast({ title: editingMachine ? 'Machine updated' : 'Machine created' });
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Machine Management</h1>
        <Button onClick={handleAddNew}>
          <Plus className="mr-2 h-4 w-4" /> Add Machine
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Fleet Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500">
              <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                <tr>
                  <th className="px-6 py-3">Name</th>
                  <th className="px-6 py-3">Type</th>
                  <th className="px-6 py-3">Mileage/Hours</th>
                  <th className="px-6 py-3">Sector</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {machines.map((machine) => (
                  <tr key={machine.id} className="bg-white border-b">
                    <td className="px-6 py-4 font-medium text-slate-900">{machine.name}</td>
                    <td className="px-6 py-4">{machine.type}</td>
                    <td className="px-6 py-4">{machine.mileage}</td>
                    <td className="px-6 py-4">{getSectorName(machine.sectorId)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs ${machine.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {machine.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 flex space-x-2">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(machine)}>
                        <Edit className="h-4 w-4 text-blue-600" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(machine.id)}>
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingMachine ? 'Edit Machine' : 'Add New Machine'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="m-name">Machine Name/ID</Label>
              <Input
                id="m-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="m-type">Type</Label>
              <Select value={formData.type} onValueChange={(val) => setFormData({ ...formData, type: val })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {['Excavator', 'Truck', 'Compressor', 'Drill', 'Loader', 'Grader'].map(t => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="m-mileage">Current Mileage/Hours</Label>
              <Input
                id="m-mileage"
                type="number"
                value={formData.mileage}
                onChange={(e) => setFormData({ ...formData, mileage: parseInt(e.target.value) || 0 })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="m-sector">Assigned Sector</Label>
              <Select value={formData.sectorId} onValueChange={(val) => setFormData({ ...formData, sectorId: val })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Sector" />
                </SelectTrigger>
                <SelectContent>
                  {sectors.map(s => (
                    <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="m-status">Status</Label>
              <Select value={formData.status} onValueChange={(val) => setFormData({ ...formData, status: val })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                  <SelectItem value="Maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end">
              <Button type="submit">{editingMachine ? 'Update' : 'Create'}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MachineList;