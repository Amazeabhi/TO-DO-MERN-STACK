// src/components/PrivateRoute.jsx
import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  // while auth is initializing, don't redirect (return a placeholder or null)
  if (loading) return null; // or a spinner component

  return user ? children : <Navigate to="/login" replace />;
};

export default PrivateRoute;
