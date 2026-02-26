export const generateChecklistNumber = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  
  const checklists = getChecklistsFromLocalStorage();
  const todayChecklists = checklists.filter(c => c.date === `${year}-${month}-${day}`);
  const nextNumber = String(todayChecklists.length + 1).padStart(5, '0');
  
  return `CHECKLIST-${year}-${month}-${day}-${nextNumber}`;
};

export const saveChecklistToLocalStorage = (checklistData) => {
  try {
    const checklists = getChecklistsFromLocalStorage();
    const timestamp = new Date().toISOString();
    
    const existingIndex = checklists.findIndex(c => c.id === checklistData.id);
    
    // Default status if not provided
    if (!checklistData.status) {
      checklistData.status = 'Pending';
    }

    if (existingIndex >= 0) {
      checklists[existingIndex] = {
        ...checklistData,
        updatedAt: timestamp
      };
    } else {
      checklists.push({
        ...checklistData,
        createdAt: timestamp,
        updatedAt: timestamp
      });
    }
    
    localStorage.setItem('checklists', JSON.stringify(checklists));
    return true;
  } catch (error) {
    console.error('Error saving checklist:', error);
    return false;
  }
};

export const getChecklistsFromLocalStorage = () => {
  try {
    const data = localStorage.getItem('checklists');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error retrieving checklists:', error);
    return [];
  }
};

export const getChecklistById = (id) => {
  const checklists = getChecklistsFromLocalStorage();
  return checklists.find(c => c.id === id);
};

export const deleteChecklist = (id) => {
  try {
    const checklists = getChecklistsFromLocalStorage();
    const filtered = checklists.filter(c => c.id !== id);
    localStorage.setItem('checklists', JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error deleting checklist:', error);
    return false;
  }
};

export const filterChecklists = (checklists, filters) => {
  let filtered = [...checklists];
  
  if (filters.dateFrom) {
    filtered = filtered.filter(c => c.date >= filters.dateFrom);
  }
  
  if (filters.dateTo) {
    filtered = filtered.filter(c => c.date <= filters.dateTo);
  }
  
  if (filters.equipmentType && filters.equipmentType !== 'All') {
    filtered = filtered.filter(c => c.equipmentType === filters.equipmentType);
  }

  // Handle combined logic for Status filter (Problem vs OK is internal content, Pending/Validated is workflow status)
  // For this version, 'status' filter maps to workflow status if Pending/Validated/Rejected, or content check if 'Problem'
  if (filters.status && filters.status !== 'All') {
    if (['Pending', 'Validated', 'Rejected'].includes(filters.status)) {
      filtered = filtered.filter(c => c.status === filters.status);
    } else if (filters.status === 'Problems') {
      filtered = filtered.filter(c => checkHasProblems(c));
    } else if (filters.status === 'OK') {
      filtered = filtered.filter(c => !checkHasProblems(c));
    }
  }
  
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(c => 
      c.checklistNumber.toLowerCase().includes(searchLower) ||
      c.responsiblePerson.toLowerCase().includes(searchLower) ||
      c.equipmentId.toLowerCase().includes(searchLower)
    );
  }
  
  return filtered;
};

export const checkHasProblems = (checklist) => {
  const sections = checklist.sections || {};
  
  for (const sectionKey of Object.keys(sections)) {
    const section = sections[sectionKey];
    for (const itemKey of Object.keys(section)) {
      if (section[itemKey].status === 'Problem') {
        return true;
      }
    }
  }
  
  return false;
};

export const getStatusSummary = (checklist) => {
  const hasProblems = checkHasProblems(checklist);
  return hasProblems ? 'Problems Detected' : 'All OK';
};