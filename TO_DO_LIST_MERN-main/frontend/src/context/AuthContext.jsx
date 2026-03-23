// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect } from 'react';
import API from '../utils/api';

export const AuthContext = createContext({
  user: null,
  token: null,
  loading: true,
  login: () => {},
  logout: () => {},
  setUser: () => {}
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);     // null means not authenticated
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setToken(storedToken);
        setUser(parsedUser);
        API.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
      } catch (err) {
        // corrupted user JSON - clear storage
        console.warn('Clearing corrupted auth data', err);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
        delete API.defaults.headers.common['Authorization'];
      }
    } else {
      // ensure a clean state
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      delete API.defaults.headers.common['Authorization'];
      setToken(null);
      setUser(null);
    }

    setLoading(false);
  }, []);

  // Called after successful login (backend should return token and user)
  const login = (newToken, userData) => {
    if (!newToken) return;
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(userData));
    setToken(newToken);
    setUser(userData);
    API.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
  };

  // Clear everything on logout
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    delete API.defaults.headers.common['Authorization'];
  };

  // helper to update user only (e.g. after fetching /me)
  const setUserFromServer = (userFromServer) => {
    if (userFromServer) {
      localStorage.setItem('user', JSON.stringify(userFromServer));
      setUser(userFromServer);
    } else {
      localStorage.removeItem('user');
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      loading,
      login,
      logout,
      setUser: setUserFromServer
    }}>
      {children}
    </AuthContext.Provider>
  );
};
