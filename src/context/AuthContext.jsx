import React, { createContext, useContext, useState, useEffect } from 'react';
import { getUsers, saveUser, hashPassword, verifyPassword } from '@/utils/storageUtils';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for persisted session
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const users = getUsers();
    const foundUser = users.find(u => u.email === email);
    
    if (foundUser && verifyPassword(password, foundUser.password)) {
      // Don't store password in session
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
      return { success: true };
    }
    return { success: false, message: 'Invalid email or password' };
  };

  const register = (userData) => {
    const users = getUsers();
    if (users.find(u => u.email === userData.email)) {
      return { success: false, message: 'Email already exists' };
    }

    const newUser = {
      id: `user-${Date.now()}`,
      ...userData,
      password: hashPassword(userData.password),
      role: userData.role || 'Operator'
    };

    saveUser(newUser);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const updateUserProfile = (updatedData) => {
    const users = getUsers();
    const currentUserIndex = users.findIndex(u => u.id === user.id);
    
    if (currentUserIndex >= 0) {
      const updatedUserFull = { ...users[currentUserIndex], ...updatedData };
      
      // If password changed, hash it
      if (updatedData.password && updatedData.password !== users[currentUserIndex].password) {
        updatedUserFull.password = hashPassword(updatedData.password);
      }

      users[currentUserIndex] = updatedUserFull;
      localStorage.setItem('users', JSON.stringify(users)); // Direct save to update storage
      
      // Update session state
      const { password: _, ...userSafe } = updatedUserFull;
      setUser(userSafe);
      localStorage.setItem('currentUser', JSON.stringify(userSafe));
      return true;
    }
    return false;
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUserProfile, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);