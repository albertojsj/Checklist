// Utility functions for localStorage management to simulate database

const USERS_KEY = 'users';
const SECTORS_KEY = 'sectors';
const MACHINES_KEY = 'machines';
const CHECKLISTS_KEY = 'checklists';

// Initial Seed Data
const seedData = () => {
  if (!localStorage.getItem(USERS_KEY)) {
    const adminUser = {
      id: 'user-admin-001',
      name: 'System Admin',
      email: 'admin@example.com',
      password: 'admin', // In real app, this would be hashed
      role: 'Admin',
      sectorId: null
    };
    localStorage.setItem(USERS_KEY, JSON.stringify([adminUser]));
  }
  
  if (!localStorage.getItem(SECTORS_KEY)) {
    localStorage.setItem(SECTORS_KEY, JSON.stringify([
      { id: 'sector-001', name: 'Mining Site A', description: 'Main extraction site' },
      { id: 'sector-002', name: 'Maintenance Bay', description: 'Vehicle repair and maintenance' }
    ]));
  }

  if (!localStorage.getItem(MACHINES_KEY)) {
    localStorage.setItem(MACHINES_KEY, JSON.stringify([
      { id: 'machine-001', name: 'Excavator X200', type: 'Excavator', mileage: 1250, sectorId: 'sector-001', status: 'Active' },
      { id: 'machine-002', name: 'Truck T-500', type: 'Truck', mileage: 5000, sectorId: 'sector-001', status: 'Active' }
    ]));
  }
};

seedData();

// Generic Helpers
const getCollection = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};

const saveCollection = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Users
export const getUsers = () => getCollection(USERS_KEY);
export const saveUser = (user) => {
  const users = getUsers();
  const existingIndex = users.findIndex(u => u.id === user.id);
  if (existingIndex >= 0) {
    users[existingIndex] = user;
  } else {
    users.push(user);
  }
  saveCollection(USERS_KEY, users);
  return user;
};

// Sectors
export const getSectors = () => getCollection(SECTORS_KEY);
export const saveSector = (sector) => {
  const sectors = getSectors();
  const index = sectors.findIndex(s => s.id === sector.id);
  if (index >= 0) sectors[index] = sector;
  else sectors.push(sector);
  saveCollection(SECTORS_KEY, sectors);
};
export const deleteSector = (id) => {
  const sectors = getSectors().filter(s => s.id !== id);
  saveCollection(SECTORS_KEY, sectors);
};

// Machines
export const getMachines = () => getCollection(MACHINES_KEY);
export const saveMachine = (machine) => {
  const machines = getMachines();
  const index = machines.findIndex(m => m.id === machine.id);
  if (index >= 0) machines[index] = machine;
  else machines.push(machine);
  saveCollection(MACHINES_KEY, machines);
};
export const deleteMachine = (id) => {
  const machines = getMachines().filter(m => m.id !== id);
  saveCollection(MACHINES_KEY, machines);
};

// Simple Password Hash Simulation
export const hashPassword = (password) => {
  return btoa(password); // Simple base64 for demo purposes only
};

export const verifyPassword = (inputPassword, storedHash) => {
  // Check if stored password is plain text (legacy/seed) or hash
  if (storedHash === 'admin' && inputPassword === 'admin') return true;
  return btoa(inputPassword) === storedHash;
};