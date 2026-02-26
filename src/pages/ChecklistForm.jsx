import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { generateChecklistNumber, saveChecklistToLocalStorage, getChecklistById } from '@/utils/checklistUtils';
import { getMachines, getSectors } from '@/utils/storageUtils';
import { useAuth } from '@/context/AuthContext';
import { Save, ArrowLeft } from 'lucide-react';
import AppLayout from '@/components/AppLayout';

const ChecklistForm = ({ isEdit = false }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { toast } = useToast();
  const { user } = useAuth();
  
  const [machines, setMachines] = useState([]);
  
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    responsiblePerson: user?.name || '',
    userId: user?.id || '',
    location: '',
    equipmentType: 'Machine',
    equipmentId: '',
    status: 'Pending',
    sections: {
      general: {
        oilLevel: { status: 'OK', observations: '' },
        fuelLevel: { status: 'OK', observations: '' },
        waterLevel: { status: 'OK', observations: '' },
        electricalSystem: { status: 'OK', observations: '' },
        tiresTracks: { status: 'OK', observations: '' },
        brakes: { status: 'OK', observations: '' },
        cleanliness: { status: 'OK', observations: '' }
      },
      operational: {
        engineStart: { status: 'OK', observations: '' },
        functionTest: { status: 'OK', observations: '' },
        auxiliaryEquipment: { status: 'OK', observations: '' },
        hydraulicMechanical: { status: 'OK', observations: '' }
      },
      safety: {
        fireExtinguisher: { status: 'OK', observations: '' },
        emergencyKit: { status: 'OK', observations: '' },
        safetyBeltsHelmets: { status: 'OK', observations: '' },
        signaling: { status: 'OK', observations: '' }
      }
    },
    additionalObservations: '',
    signatures: {
      inspector: user?.name || '',
      supervisor: ''
    }
  });

  useEffect(() => {
    // Load machines
    setMachines(getMachines());

    if (isEdit && id) {
      const checklist = getChecklistById(id);
      if (checklist) {
        setFormData(checklist);
      } else {
        toast({
          title: 'Checklist not found',
          description: 'The requested checklist could not be found.',
          variant: 'destructive'
        });
        navigate('/');
      }
    }
  }, [isEdit, id, navigate, toast]);

  const handleMachineSelect = (machineId) => {
    const machine = machines.find(m => m.id === machineId);
    if (machine) {
      const sectors = getSectors();
      const sector = sectors.find(s => s.id === machine.sectorId);
      
      setFormData(prev => ({
        ...prev,
        equipmentId: machine.name,
        equipmentType: machine.type,
        location: sector ? sector.name : prev.location
      }));
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSectionItemChange = (section, item, field, value) => {
    setFormData(prev => ({
      ...prev,
      sections: {
        ...prev.sections,
        [section]: {
          ...prev.sections[section],
          [item]: {
            ...prev.sections[section][item],
            [field]: value
          }
        }
      }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.equipmentId) {
      toast({ title: 'Validation Error', description: 'Please select a machine', variant: 'destructive' });
      return;
    }

    const checklistData = {
      ...formData,
      id: isEdit ? formData.id : `checklist-${Date.now()}`,
      checklistNumber: isEdit ? formData.checklistNumber : generateChecklistNumber(),
      status: 'Pending'
    };

    const success = saveChecklistToLocalStorage(checklistData);
    
    if (success) {
      toast({
        title: 'Checklist submitted!',
        description: `Checklist ${checklistData.checklistNumber} is now pending approval.`
      });
      navigate('/');
    } else {
      toast({
        title: 'Error',
        description: 'Failed to save checklist.',
        variant: 'destructive'
      });
    }
  };

  const renderInspectionItem = (section, itemKey, label) => (
    <div key={itemKey} className="space-y-3 p-4 bg-slate-50 border border-slate-200 rounded-lg">
      <Label className="text-sm font-semibold text-[#1a2a3a]">{label}</Label>
      <RadioGroup
        value={formData.sections[section][itemKey].status}
        onValueChange={(value) => handleSectionItemChange(section, itemKey, 'status', value)}
        className="flex space-x-4"
      >
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="OK" id={`${section}-${itemKey}-ok`} className="text-green-600" />
          <Label htmlFor={`${section}-${itemKey}-ok`} className="text-sm font-normal cursor-pointer text-slate-700">OK</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="Problem" id={`${section}-${itemKey}-problem`} className="text-red-600" />
          <Label htmlFor={`${section}-${itemKey}-problem`} className="text-sm font-normal cursor-pointer text-slate-700">Problem</Label>
        </div>
      </RadioGroup>
      <Textarea
        value={formData.sections[section][itemKey].observations}
        onChange={(e) => handleSectionItemChange(section, itemKey, 'observations', e.target.value)}
        placeholder="Observations (optional for OK, required for Problem)..."
        className="mt-2 min-h-[60px] bg-white"
      />
    </div>
  );

  return (
    <AppLayout>
      <Helmet>
        <title>{isEdit ? 'Edit Checklist' : 'New Checklist'}</title>
      </Helmet>
      
      <div className="max-w-4xl mx-auto pb-12">
        <div className="flex items-center space-x-4 mb-6">
          <Button variant="outline" size="icon" onClick={() => navigate(-1)} className="rounded-full h-8 w-8">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold text-[#1a2a3a]">{isEdit ? 'Edit Checklist' : 'New Equipment Inspection'}</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <Card className="border-t-4 border-t-[#1a2a3a] shadow-md">
            <CardHeader className="bg-slate-50/50 pb-4">
              <CardTitle className="text-[#1a2a3a]">General Information</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Select Machine</Label>
                  <Select onValueChange={handleMachineSelect}>
                    <SelectTrigger className="bg-slate-50">
                      <SelectValue placeholder="Select Machine" />
                    </SelectTrigger>
                    <SelectContent>
                      {machines.map(m => (
                        <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" value={formData.date} onChange={(e) => handleInputChange('date', e.target.value)} className="bg-slate-50" />
                </div>
                <div className="space-y-2">
                  <Label>Responsible Person</Label>
                  <Input value={formData.responsiblePerson} readOnly className="bg-slate-100 text-slate-500" />
                </div>
                <div className="space-y-2">
                  <Label>Equipment Type</Label>
                  <Input value={formData.equipmentType} readOnly className="bg-slate-100 text-slate-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader className="border-b"><CardTitle>1. General Inspection</CardTitle></CardHeader>
            <CardContent className="pt-6 space-y-4">
              {renderInspectionItem('general', 'oilLevel', 'Oil Level')}
              {renderInspectionItem('general', 'fuelLevel', 'Fuel Level')}
              {renderInspectionItem('general', 'waterLevel', 'Water Level')}
              {renderInspectionItem('general', 'tiresTracks', 'Tires/Tracks')}
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader className="border-b"><CardTitle>2. Operational Inspection</CardTitle></CardHeader>
            <CardContent className="pt-6 space-y-4">
              {renderInspectionItem('operational', 'engineStart', 'Engine Start')}
              {renderInspectionItem('operational', 'functionTest', 'Function Test')}
              {renderInspectionItem('operational', 'auxiliaryEquipment', 'Auxiliary Equipment')}
              {renderInspectionItem('operational', 'hydraulicMechanical', 'Hydraulic/Mechanical System')}
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader className="border-b"><CardTitle>3. Safety Inspection</CardTitle></CardHeader>
            <CardContent className="pt-6 space-y-4">
              {renderInspectionItem('safety', 'fireExtinguisher', 'Fire Extinguisher')}
              {renderInspectionItem('safety', 'emergencyKit', 'Triangle/Emergency Kit')}
              {renderInspectionItem('safety', 'safetyBeltsHelmets', 'Safety Belts/Helmets')}
              {renderInspectionItem('safety', 'signaling', 'Signaling')}
            </CardContent>
          </Card>

          <div className="flex justify-end space-x-4 pt-4">
            <Button type="button" variant="outline" onClick={() => navigate(-1)} className="w-32">Cancel</Button>
            <Button type="submit" className="w-48 bg-[#e74c3c] hover:bg-[#c0392b] text-white">
              <Save className="mr-2 h-4 w-4" />
              Submit Checklist
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
};

export default ChecklistForm;