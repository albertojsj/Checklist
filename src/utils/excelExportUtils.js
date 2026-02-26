import * as XLSX from 'xlsx';

export const exportChecklistToExcel = (checklist) => {
  const wb = XLSX.utils.book_new();
  
  // Flatten checklist data for display
  const rows = [
    ['EQUIPMENT INSPECTION CHECKLIST'],
    ['Checklist Number', checklist.checklistNumber],
    ['Date', checklist.date],
    ['Responsible Person', checklist.responsiblePerson],
    ['Location', checklist.location],
    ['Equipment Type', checklist.equipmentType],
    ['Equipment ID', checklist.equipmentId],
    ['Status', checklist.status],
    ['User ID', checklist.userId || 'N/A'],
    ['Created At', new Date(checklist.createdAt).toLocaleString()],
    [''],
    ['INSPECTION DETAILS'],
    ['Section', 'Item', 'Status', 'Observations']
  ];

  // Helper to process sections
  const processSection = (sectionName, items) => {
    Object.entries(items).forEach(([key, value]) => {
      const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
      rows.push([sectionName, label, value.status, value.observations || '']);
    });
  };

  processSection('General Inspection', checklist.sections.general);
  processSection('Operational Inspection', checklist.sections.operational);
  processSection('Safety Inspection', checklist.sections.safety);

  rows.push(['']);
  rows.push(['ADDITIONAL OBSERVATIONS']);
  rows.push([checklist.additionalObservations || 'None']);
  
  rows.push(['']);
  rows.push(['SIGNATURES']);
  rows.push(['Inspector', checklist.signatures.inspector]);
  rows.push(['Supervisor', checklist.signatures.supervisor]);

  const ws = XLSX.utils.aoa_to_sheet(rows);

  // Styling (basic column widths)
  const wscols = [
    { wch: 25 }, // A
    { wch: 30 }, // B
    { wch: 15 }, // C
    { wch: 50 }  // D
  ];
  ws['!cols'] = wscols;

  XLSX.utils.book_append_sheet(wb, ws, "Checklist");
  XLSX.writeFile(wb, `${checklist.checklistNumber}.xlsx`);
};

export const exportChecklistsReport = (checklists, filters) => {
  const wb = XLSX.utils.book_new();

  // --- Summary Sheet ---
  const totalCount = checklists.length;
  const validatedCount = checklists.filter(c => c.status === 'Validated').length;
  const pendingCount = checklists.filter(c => c.status === 'Pending').length;
  const rejectedCount = checklists.filter(c => c.status === 'Rejected').length;

  const summaryRows = [
    ['CHECKLIST REPORT SUMMARY'],
    ['Generated At', new Date().toLocaleString()],
    [''],
    ['Filters Applied'],
    ['Date From', filters.dateFrom || 'All'],
    ['Date To', filters.dateTo || 'All'],
    ['Status', filters.status || 'All'],
    ['Equipment Type', filters.equipmentType || 'All'],
    [''],
    ['STATISTICS'],
    ['Total Checklists', totalCount],
    ['Validated', validatedCount],
    ['Pending', pendingCount],
    ['Rejected', rejectedCount],
    [''],
    ['BREAKDOWN BY STATUS']
  ];

  // Add breakdown logic if needed, simplified for now
  
  const wsSummary = XLSX.utils.aoa_to_sheet(summaryRows);
  wsSummary['!cols'] = [{ wch: 25 }, { wch: 25 }];
  XLSX.utils.book_append_sheet(wb, wsSummary, "Summary");

  // --- Detailed Data Sheet ---
  const headers = [
    'Checklist Number',
    'Date',
    'Machine',
    'Type',
    'Responsible Person',
    'Supervisor',
    'Status',
    'Issues Found',
    'Created At'
  ];

  const dataRows = checklists.map(c => {
    // Check for issues (status = 'Problem') in any section
    let hasIssues = 'No';
    const allSections = { ...c.sections.general, ...c.sections.operational, ...c.sections.safety };
    if (Object.values(allSections).some(item => item.status === 'Problem')) {
      hasIssues = 'Yes';
    }

    return [
      c.checklistNumber,
      c.date,
      c.equipmentId,
      c.equipmentType,
      c.responsiblePerson,
      c.signatures.supervisor,
      c.status,
      hasIssues,
      new Date(c.createdAt).toLocaleDateString()
    ];
  });

  const wsData = XLSX.utils.aoa_to_sheet([headers, ...dataRows]);
  
  // Column widths
  wsData['!cols'] = [
    { wch: 25 }, // Number
    { wch: 15 }, // Date
    { wch: 20 }, // Machine
    { wch: 15 }, // Type
    { wch: 20 }, // Person
    { wch: 20 }, // Supervisor
    { wch: 15 }, // Status
    { wch: 12 }, // Issues
    { wch: 15 }  // Created
  ];

  XLSX.utils.book_append_sheet(wb, wsData, "Detailed Report");

  // Filename with timestamp
  const dateStr = new Date().toISOString().split('T')[0];
  XLSX.writeFile(wb, `CHECKLIST-REPORT-${dateStr}.xlsx`);
};