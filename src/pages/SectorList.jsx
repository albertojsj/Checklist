import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getSectors, saveSector, deleteSector } from '@/utils/storageUtils';
import { Plus, Trash2, Edit } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const SectorList = () => {
  const [sectors, setSectors] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSector, setEditingSector] = useState(null);
  const { toast } = useToast();
  
  // Form state
  const [formData, setFormData] = useState({ name: '', description: '' });

  useEffect(() => {
    loadSectors();
  }, []);

  const loadSectors = () => {
    setSectors(getSectors());
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure? This may affect users assigned to this sector.')) {
      deleteSector(id);
      loadSectors();
      toast({ title: 'Sector deleted' });
    }
  };

  const handleEdit = (sector) => {
    setEditingSector(sector);
    setFormData({ name: sector.name, description: sector.description });
    setIsDialogOpen(true);
  };

  const handleAddNew = () => {
    setEditingSector(null);
    setFormData({ name: '', description: '' });
    setIsDialogOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const sectorData = {
      id: editingSector ? editingSector.id : `sector-${Date.now()}`,
      ...formData
    };
    
    saveSector(sectorData);
    loadSectors();
    setIsDialogOpen(false);
    toast({ title: editingSector ? 'Sector updated' : 'Sector created' });
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Sector Management</h1>
        <Button onClick={handleAddNew}>
          <Plus className="mr-2 h-4 w-4" /> Add Sector
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Sectors</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500">
              <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                <tr>
                  <th className="px-6 py-3">Name</th>
                  <th className="px-6 py-3">Description</th>
                  <th className="px-6 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {sectors.map((sector) => (
                  <tr key={sector.id} className="bg-white border-b">
                    <td className="px-6 py-4 font-medium text-slate-900">{sector.name}</td>
                    <td className="px-6 py-4">{sector.description}</td>
                    <td className="px-6 py-4 flex space-x-2">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(sector)}>
                        <Edit className="h-4 w-4 text-blue-600" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(sector.id)}>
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
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingSector ? 'Edit Sector' : 'Add New Sector'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="sector-name">Name</Label>
              <Input
                id="sector-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sector-desc">Description</Label>
              <Textarea
                id="sector-desc"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit">{editingSector ? 'Update' : 'Create'}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SectorList;