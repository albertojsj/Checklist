import jsPDF from 'jspdf';

export const generateChecklistPDF = (checklistData) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  let yPosition = margin;
  
  const addText = (text, size = 10, isBold = false, color = [0, 0, 0], align = 'left') => {
    doc.setFontSize(size);
    doc.setFont('helvetica', isBold ? 'bold' : 'normal');
    doc.setTextColor(color[0], color[1], color[2]);
    
    if (align === 'center') {
      doc.text(text, pageWidth / 2, yPosition, { align: 'center' });
    } else if (align === 'right') {
      doc.text(text, pageWidth - margin, yPosition, { align: 'right' });
    } else {
      doc.text(text, margin, yPosition);
    }
    yPosition += size * 0.5;
  };
  
  const addLine = () => {
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, yPosition, pageWidth - margin, yPosition);
    yPosition += 8;
  };
  
  const checkNewPage = (spaceNeeded = 30) => {
    if (yPosition + spaceNeeded > pageHeight - margin) {
      doc.addPage();
      yPosition = margin;
      return true;
    }
    return false;
  };
  
  // Header
  addText('EQUIPMENT INSPECTION CHECKLIST', 18, true, [37, 99, 235], 'center');
  yPosition += 8;
  
  // Status Indicator in Header
  const statusColor = checklistData.status === 'Validated' ? [34, 197, 94] : 
                      checklistData.status === 'Rejected' ? [239, 68, 68] : [234, 179, 8];
  
  doc.setFillColor(statusColor[0], statusColor[1], statusColor[2]);
  doc.roundedRect(pageWidth - margin - 40, margin, 40, 10, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text(checklistData.status || 'Pending', pageWidth - margin - 20, margin + 7, { align: 'center' });
  
  addLine();
  
  // Info Grid
  const startY = yPosition;
  addText(`Checklist Number: ${checklistData.checklistNumber}`, 11, true);
  addText(`Date: ${checklistData.date}`, 11);
  addText(`Responsible Person: ${checklistData.responsiblePerson}`, 11);
  
  yPosition = startY;
  const rightColX = pageWidth / 2 + 10;
  
  doc.setTextColor(0,0,0);
  doc.text(`Location: ${checklistData.location}`, rightColX, yPosition);
  yPosition += 5.5;
  doc.text(`Equipment Type: ${checklistData.equipmentType}`, rightColX, yPosition);
  yPosition += 5.5;
  doc.text(`Equipment ID: ${checklistData.equipmentId}`, rightColX, yPosition);
  yPosition += 10;
  
  addLine();
  
  const renderSection = (title, items) => {
    checkNewPage(60);
    
    // Section Header
    doc.setFillColor(241, 245, 249); // slate-100
    doc.rect(margin, yPosition, pageWidth - (margin * 2), 10, 'F');
    yPosition += 7;
    addText(title, 12, true, [30, 41, 59]); // slate-800
    yPosition += 5;
    
    Object.entries(items).forEach(([key, value]) => {
      checkNewPage(25);
      
      const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
      const isOk = value.status === 'OK';
      const itemStatusColor = isOk ? [22, 163, 74] : [220, 38, 38];
      const statusSymbol = isOk ? 'OK' : 'PROBLEM';
      
      // Item Row
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(51, 65, 85); // slate-700
      doc.text(label, margin + 2, yPosition);
      
      // Status Badge
      doc.setTextColor(itemStatusColor[0], itemStatusColor[1], itemStatusColor[2]);
      doc.text(statusSymbol, pageWidth - margin - 20, yPosition, { align: 'right' });
      
      yPosition += 5;
      
      if (value.observations && value.observations.trim()) {
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(100, 116, 139); // slate-500
        const obsPrefix = "Observations: ";
        const availableWidth = pageWidth - (margin * 2) - 10;
        const lines = doc.splitTextToSize(obsPrefix + value.observations, availableWidth);
        doc.text(lines, margin + 5, yPosition);
        yPosition += (lines.length * 4);
      }
      
      // Divider
      doc.setDrawColor(226, 232, 240); // slate-200
      doc.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 6;
    });
    
    yPosition += 5;
  };
  
  renderSection('GENERAL INSPECTION', checklistData.sections.general);
  renderSection('OPERATIONAL INSPECTION', checklistData.sections.operational);
  renderSection('SAFETY INSPECTION', checklistData.sections.safety);
  
  if (checklistData.additionalObservations && checklistData.additionalObservations.trim()) {
    checkNewPage(40);
    addText('ADDITIONAL OBSERVATIONS', 12, true, [37, 99, 235]);
    yPosition += 2;
    addLine();
    yPosition += 5;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    const obsLines = doc.splitTextToSize(checklistData.additionalObservations, pageWidth - (margin * 2));
    doc.text(obsLines, margin, yPosition);
    yPosition += obsLines.length * 5 + 10;
  }
  
  checkNewPage(50);
  addText('SIGNATURES', 12, true, [37, 99, 235]);
  yPosition += 2;
  addLine();
  yPosition += 10;
  
  // Signature Lines
  const sigY = yPosition;
  doc.line(margin, sigY + 15, margin + 70, sigY + 15);
  doc.text(`Inspector: ${checklistData.signatures.inspector}`, margin, sigY + 20);
  
  doc.line(margin + 90, sigY + 15, margin + 160, sigY + 15);
  doc.text(`Supervisor: ${checklistData.signatures.supervisor || '(Pending)'}`, margin + 90, sigY + 20);
  
  // Footer
  const totalPages = doc.internal.getNumberOfPages();
  for(let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(`Page ${i} of ${totalPages}`, pageWidth / 2, pageHeight - 10, { align: 'center' });
    doc.text(`Generated on ${new Date().toLocaleDateString()}`, pageWidth - margin, pageHeight - 10, { align: 'right' });
  }

  doc.save(`${checklistData.checklistNumber}.pdf`);
};