/**
 * useAuth Hook
 * Provides authentication state and role-based checks
 */
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useCallback } from 'react';
import {
  selectUser,
  selectIsAuthenticated,
  selectUserRole,
  selectAuthLoading,
  loginRequest,
  logoutRequest,
  registerRequest,
} from '../modules/auth/store/auth.slice';
import { ROLES } from '../utils/constants';

const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const role = useSelector(selectUserRole);
  const loading = useSelector(selectAuthLoading);

  // Login function
  const login = useCallback((credentials) => {
    dispatch(loginRequest(credentials));
  }, [dispatch]);

  // Register function
  const register = useCallback((data, userRole) => {
    dispatch(registerRequest({ ...data, role: userRole }));
  }, [dispatch]);

  // Logout function
  const logout = useCallback(() => {
    dispatch(logoutRequest());
    navigate('/login');
  }, [dispatch, navigate]);

  // Role checks
  const isNurse = role === ROLES.NURSE;
  const isRecruiter = role === ROLES.RECRUITER;
  const isAdmin = role === ROLES.ADMIN;

  // Check if user has specific role
  const hasRole = useCallback((requiredRole) => {
    return role === requiredRole;
  }, [role]);

  // Check if user has any of the specified roles
  const hasAnyRole = useCallback((roles) => {
    return roles.includes(role);
  }, [role]);

  // Get redirect path based on role
  const getHomePath = useCallback(() => {
    if (isNurse) return '/nurse/jobs';
    if (isRecruiter) return '/recruiter/dashboard';
    return '/login';
  }, [isNurse, isRecruiter]);

  return {
    user,
    isAuthenticated,
    role,
    loading,
    login,
    register,
    logout,
    isNurse,
    isRecruiter,
    isAdmin,
    hasRole,
    hasAnyRole,
    getHomePath,
  };
};

export default useAuth;

