import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { getChecklistById } from '@/utils/checklistUtils';
import { generateChecklistPDF } from '@/utils/pdfGenerator';
import { exportChecklistToExcel } from '@/utils/excelExportUtils';
import { ArrowLeft, Download, Edit, CheckCircle, XCircle, FileSpreadsheet } from 'lucide-react';

const ChecklistDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { toast } = useToast();
  const [checklist, setChecklist] = useState(null);

  useEffect(() => {
    const data = getChecklistById(id);
    if (data) {
      setChecklist(data);
    } else {
      toast({
        title: 'Checklist not found',
        description: 'The requested checklist could not be found.',
        variant: 'destructive'
      });
      navigate('/');
    }
  }, [id, navigate, toast]);

  const handleDownloadPDF = () => {
    if (checklist) {
      try {
        generateChecklistPDF(checklist);
        toast({
          title: 'PDF Generated',
          description: 'Your checklist has been downloaded as a PDF.'
        });
      } catch (error) {
        console.error(error);
        toast({
          title: 'Error',
          description: 'Failed to generate PDF. Please try again.',
          variant: 'destructive'
        });
      }
    }
  };

  const handleDownloadExcel = () => {
    if (checklist) {
      try {
        exportChecklistToExcel(checklist);
        toast({
          title: 'Excel Exported',
          description: 'Your checklist has been downloaded as an Excel file.'
        });
      } catch (error) {
        console.error(error);
        toast({
          title: 'Error',
          description: 'Failed to export Excel. Please try again.',
          variant: 'destructive'
        });
      }
    }
  };

  if (!checklist) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-center text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  const renderInspectionItem = (label, item) => (
    <div className="flex items-start justify-between p-4 bg-slate-50 rounded-lg">
      <div className="flex-1">
        <div className="flex items-center space-x-3 mb-2">
          <p className="font-medium text-slate-700">{label}</p>
          {item.status === 'OK' ? (
            <div className="flex items-center space-x-1 text-green-600">
              <CheckCircle className="h-5 w-5" />
              <span className="text-sm font-medium">OK</span>
            </div>
          ) : (
            <div className="flex items-center space-x-1 text-red-600">
              <XCircle className="h-5 w-5" />
              <span className="text-sm font-medium">Problem</span>
            </div>
          )}
        </div>
        {item.observations && (
          <p className="text-sm text-slate-600 mt-2">
            <span className="font-medium">Observations:</span> {item.observations}
          </p>
        )}
      </div>
    </div>
  );

  const renderSection = (title, items) => {
    const itemLabels = {
      oilLevel: 'Oil Level',
      fuelLevel: 'Fuel Level',
      waterLevel: 'Water Level',
      electricalSystem: 'Electrical System',
      tiresTracks: 'Tires/Tracks',
      brakes: 'Brakes',
      cleanliness: 'Cleanliness',
      engineStart: 'Engine Start',
      functionTest: 'Function Test',
      auxiliaryEquipment: 'Auxiliary Equipment',
      hydraulicMechanical: 'Hydraulic/Mechanical System',
      fireExtinguisher: 'Fire Extinguisher',
      emergencyKit: 'Triangle/Emergency Kit',
      safetyBeltsHelmets: 'Safety Belts/Helmets',
      signaling: 'Signaling'
    };

    return (
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {Object.entries(items).map(([key, value]) => (
            <div key={key}>
              {renderInspectionItem(itemLabels[key] || key, value)}
            </div>
          ))}
        </CardContent>
      </Card>
    );
  };

  return (
    <>
      <Helmet>
        <title>{checklist.checklistNumber} - Equipment Checklist</title>
        <meta name="description" content={`Equipment inspection checklist details for ${checklist.checklistNumber}`} />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Button variant="ghost" onClick={() => navigate('/history')} className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to History
            </Button>
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-3xl font-bold text-slate-900">{checklist.checklistNumber}</h1>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    checklist.status === 'Validated' ? 'bg-green-100 text-green-700' :
                    checklist.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {checklist.status || 'Pending'}
                  </span>
                </div>
                <p className="text-slate-600 mt-2">Inspection Details</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" onClick={() => navigate(`/checklist/${id}/edit`)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
                <Button variant="outline" onClick={handleDownloadExcel} className="bg-green-50 text-green-700 border-green-200 hover:bg-green-100">
                  <FileSpreadsheet className="h-4 w-4 mr-2" />
                  Excel
                </Button>
                <Button onClick={handleDownloadPDF} className="bg-blue-600 hover:bg-blue-700">
                  <Download className="h-4 w-4 mr-2" />
                  PDF
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>General Information</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-500">Date</p>
                  <p className="font-medium text-slate-900">{checklist.date}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Responsible Person</p>
                  <p className="font-medium text-slate-900">{checklist.responsiblePerson}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Location/Sector</p>
                  <p className="font-medium text-slate-900">{checklist.location}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Equipment Type</p>
                  <p className="font-medium text-slate-900">{checklist.equipmentType}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Equipment ID</p>
                  <p className="font-medium text-slate-900">{checklist.equipmentId}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Created At</p>
                  <p className="font-medium text-slate-900">
                    {new Date(checklist.createdAt).toLocaleString()}
                  </p>
                </div>
              </CardContent>
            </Card>

            {renderSection('General Inspection', checklist.sections.general)}
            {renderSection('Operational Inspection', checklist.sections.operational)}
            {renderSection('Safety Inspection', checklist.sections.safety)}

            {checklist.additionalObservations && (
              <Card>
                <CardHeader>
                  <CardTitle>Additional Observations</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-900 whitespace-pre-wrap">{checklist.additionalObservations}</p>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Signatures</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-500 mb-2">Inspector</p>
                  <div className="border-b-2 border-slate-300 pb-2">
                    <p className="font-semibold text-slate-900">{checklist.signatures.inspector}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-2">Supervisor</p>
                  <div className="border-b-2 border-slate-300 pb-2">
                    <p className="font-semibold text-slate-900">{checklist.signatures.supervisor || '(Pending Signature)'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChecklistDetail;