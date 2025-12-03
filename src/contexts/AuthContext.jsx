import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem('ass-promesa-user');
    const storedAuth = localStorage.getItem('ass-promesa-auth');
    
    if (storedUser && storedAuth === 'true') {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const login = (username, password) => {
    if (username === 'admin' && password === 'admin') {
      const userData = { username, name: 'Administrador', role: 'Administrador' };
      localStorage.setItem('ass-promesa-user', JSON.stringify(userData));
      localStorage.setItem('ass-promesa-auth', 'true');
      setUser(userData);
      setIsAuthenticated(true);
      return true;
    }
    if (username === 'usuario' && password === 'usuario') {
      const userData = { username, name: 'Usuario', role: 'Usuario' };
      localStorage.setItem('ass-promesa-user', JSON.stringify(userData));
      localStorage.setItem('ass-promesa-auth', 'true');
      setUser(userData);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('ass-promesa-user');
    localStorage.removeItem('ass-promesa-auth');
    setUser(null);
    setIsAuthenticated(false);
  };

  const value = {
    isAuthenticated,
    user,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};