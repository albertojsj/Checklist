import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { getChecklistsFromLocalStorage, deleteChecklist, filterChecklists, getStatusSummary } from '@/utils/checklistUtils';
import { exportChecklistsReport } from '@/utils/excelExportUtils';
import { Search, Trash2, Eye, Plus, FileText, AlertCircle, CheckCircle, FileSpreadsheet } from 'lucide-react';
import { motion } from 'framer-motion';
import AppLayout from '@/components/AppLayout';

const ChecklistHistory = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [checklists, setChecklists] = useState([]);
  const [filteredChecklists, setFilteredChecklists] = useState([]);
  const [isExporting, setIsExporting] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    dateFrom: '',
    dateTo: '',
    equipmentType: 'All',
    status: 'All'
  });

  useEffect(() => {
    loadChecklists();
  }, []);

  useEffect(() => {
    const filtered = filterChecklists(checklists, filters);
    setFilteredChecklists(filtered);
  }, [checklists, filters]);

  const loadChecklists = () => {
    const data = getChecklistsFromLocalStorage();
    const sorted = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    setChecklists(sorted);
  };

  const handleDelete = (id, checklistNumber) => {
    if (window.confirm(`Are you sure you want to delete checklist ${checklistNumber}?`)) {
      const success = deleteChecklist(id);
      if (success) {
        toast({
          title: 'Checklist deleted',
          description: `Checklist ${checklistNumber} has been deleted.`
        });
        loadChecklists();
      } else {
        toast({
          title: 'Error',
          description: 'Failed to delete checklist.',
          variant: 'destructive'
        });
      }
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleExportReport = () => {
    if (filteredChecklists.length === 0) {
      toast({
        title: 'No Data',
        description: 'No checklists available to export with current filters.',
        variant: 'destructive'
      });
      return;
    }

    setIsExporting(true);
    try {
      exportChecklistsReport(filteredChecklists, filters);
      toast({
        title: 'Report Generated',
        description: `Exported ${filteredChecklists.length} checklists to Excel.`
      });
    } catch (error) {
      console.error(error);
      toast({
        title: 'Export Failed',
        description: 'Failed to generate Excel report.',
        variant: 'destructive'
      });
    } finally {
      setIsExporting(false);
    }
  };

  const getStatusBadge = (checklist) => {
    const status = getStatusSummary(checklist);
    const displayStatus = checklist.status || status;
    const isOk = displayStatus === 'All OK' || displayStatus === 'Validated' || displayStatus === 'Pending';
    const isPending = displayStatus === 'Pending';
    const isRejected = displayStatus === 'Rejected' || displayStatus === 'Problems Detected';
    
    let badgeClass = 'bg-gray-100 text-gray-700';
    if (displayStatus === 'Validated' || displayStatus === 'All OK') badgeClass = 'bg-green-100 text-green-700 border border-green-200';
    if (displayStatus === 'Pending') badgeClass = 'bg-yellow-50 text-yellow-700 border border-yellow-200';
    if (displayStatus === 'Rejected' || displayStatus === 'Problems Detected') badgeClass = 'bg-red-50 text-red-700 border border-red-200';

    return (
      <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold ${badgeClass}`}>
        {isRejected ? <AlertCircle className="h-3 w-3" /> : <CheckCircle className="h-3 w-3" />}
        <span>{displayStatus}</span>
      </div>
    );
  };

  return (
    <AppLayout>
      <Helmet>
        <title>Checklist History - Equipment Checklist</title>
        <meta name="description" content="View and manage all equipment inspection checklists" />
      </Helmet>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#1a2a3a]">Checklist History</h1>
          <p className="text-slate-500 mt-2">View and manage all inspection records</p>
        </div>
        <div className="flex space-x-2">
          <Button onClick={handleExportReport} variant="outline" disabled={isExporting} className="bg-white hover:bg-slate-50 border-slate-200">
            <FileSpreadsheet className="h-4 w-4 mr-2 text-green-600" />
            {isExporting ? 'Generating...' : 'Export Excel'}
          </Button>
          <Button onClick={() => navigate('/new')} className="bg-[#e74c3c] hover:bg-[#c0392b] text-white">
            <Plus className="h-4 w-4 mr-2" />
            New Checklist
          </Button>
        </div>
      </div>

      <Card className="mb-6 shadow-sm border-slate-200">
        <CardHeader className="bg-slate-50 border-b border-slate-100 py-4">
          <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">Search Filters</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <Label htmlFor="search" className="text-xs font-semibold text-slate-500 mb-1 block">SEARCH</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  id="search"
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  placeholder="ID, Name, Machine..."
                  className="pl-9 h-10 bg-slate-50"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="dateFrom" className="text-xs font-semibold text-slate-500 mb-1 block">FROM DATE</Label>
              <Input
                id="dateFrom"
                type="date"
                value={filters.dateFrom}
                onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
                className="h-10 bg-slate-50"
              />
            </div>
            <div>
              <Label htmlFor="dateTo" className="text-xs font-semibold text-slate-500 mb-1 block">TO DATE</Label>
              <Input
                id="dateTo"
                type="date"
                value={filters.dateTo}
                onChange={(e) => handleFilterChange('dateTo', e.target.value)}
                className="h-10 bg-slate-50"
              />
            </div>
            <div>
              <Label htmlFor="equipmentType" className="text-xs font-semibold text-slate-500 mb-1 block">TYPE</Label>
              <Select value={filters.equipmentType} onValueChange={(value) => handleFilterChange('equipmentType', value)}>
                <SelectTrigger id="equipmentType" className="h-10 bg-slate-50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Types</SelectItem>
                  <SelectItem value="Machine">Machine</SelectItem>
                  <SelectItem value="Vehicle">Vehicle</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="status" className="text-xs font-semibold text-slate-500 mb-1 block">STATUS</Label>
              <Select value={filters.status} onValueChange={(value) => handleFilterChange('status', value)}>
                <SelectTrigger id="status" className="h-10 bg-slate-50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Statuses</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Validated">Validated</SelectItem>
                  <SelectItem value="Rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm overflow-hidden border-slate-200">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-white uppercase bg-[#1a2a3a]">
              <tr>
                <th className="px-6 py-4 font-semibold tracking-wider">ID</th>
                <th className="px-6 py-4 font-semibold tracking-wider">Date</th>
                <th className="px-6 py-4 font-semibold tracking-wider">Equipment</th>
                <th className="px-6 py-4 font-semibold tracking-wider">Responsible</th>
                <th className="px-6 py-4 font-semibold tracking-wider">Status</th>
                <th className="px-6 py-4 font-semibold tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredChecklists.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                    <FileText className="h-12 w-12 mx-auto text-slate-300 mb-3" />
                    <p>No checklists found matching your criteria.</p>
                  </td>
                </tr>
              ) : (
                filteredChecklists.map((checklist, index) => (
                  <tr 
                    key={checklist.id} 
                    className={`hover:bg-slate-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}
                  >
                    <td className="px-6 py-4 font-medium text-[#1a2a3a]">{checklist.checklistNumber}</td>
                    <td className="px-6 py-4 text-slate-600">{checklist.date}</td>
                    <td className="px-6 py-4 text-slate-600">
                      <div className="flex flex-col">
                        <span className="font-medium text-slate-800">{checklist.equipmentId}</span>
                        <span className="text-xs text-slate-400">{checklist.equipmentType}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{checklist.responsiblePerson}</td>
                    <td className="px-6 py-4">
                      {getStatusBadge(checklist)}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0 text-slate-500 hover:text-[#1a2a3a]"
                        onClick={() => navigate(`/checklist/${checklist.id}`)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0 text-slate-500 hover:text-red-600"
                        onClick={() => handleDelete(checklist.id, checklist.checklistNumber)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </AppLayout>
  );
};

export default ChecklistHistory;