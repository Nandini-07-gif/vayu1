import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('vayu_token') || null);
  const [currentIndustry, setCurrentIndustry] = useState(
    JSON.parse(localStorage.getItem('vayu_industry')) || null
  );

  const login = (authToken, industryData) => {
    setToken(authToken);
    setCurrentIndustry(industryData);
    localStorage.setItem('vayu_token', authToken);
    localStorage.setItem('vayu_industry', JSON.stringify(industryData));
  };

  const logout = () => {
    setToken(null);
    setCurrentIndustry(null);
    localStorage.removeItem('vayu_token');
    localStorage.removeItem('vayu_industry');
  };

  return (
    <AuthContext.Provider value={{ token, currentIndustry, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
};