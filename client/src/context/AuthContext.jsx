import React, { createContext, useContext, useEffect, useState } from 'react';
import API from '../api/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('dreamspace_token');
    if (!token) {
      setLoading(false);
      return;
    }
    API.get('/auth/me')
      .then((res) => setUser(res.data.user))
      .catch(() => {
        localStorage.removeItem('dreamspace_token');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const { data } = await API.post('/auth/login', { email, password });
    localStorage.setItem('dreamspace_token', data.token);
    setUser(data.user);
    return data.user;
  };

  const register = async (name, email, password, role) => {
    const { data } = await API.post('/auth/register', { name, email, password, role });
    localStorage.setItem('dreamspace_token', data.token);
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('dreamspace_token');
    setUser(null);
  };

  const updateSavedSpaces = (savedSpaces) => {
    setUser((prev) => (prev ? { ...prev, savedSpaces } : null));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateSavedSpaces }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
