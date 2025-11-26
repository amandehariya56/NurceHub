/**
 * Authentication Service
 * Handles all auth-related API calls: login, register, OTP verification, password reset
 */
import api from './api';

const AUTH_ENDPOINTS = {
  LOGIN: '/auth/login',
  REGISTER_NURSE: '/auth/register/nurse',
  REGISTER_RECRUITER: '/auth/register/recruiter',
  SEND_OTP: '/auth/send-otp',
  VERIFY_OTP: '/auth/verify-otp',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
  REFRESH_TOKEN: '/auth/refresh-token',
  LOGOUT: '/auth/logout',
  ME: '/auth/me',
  GOOGLE_AUTH: '/auth/google',
  CHANGE_PASSWORD: '/auth/change-password',
};

const authService = {
  /**
   * Login with email and password
   * @param {Object} credentials - { email, password }
   * @returns {Promise} - { user, token, role }
   */
  login: async (credentials) => {
    return api.post(AUTH_ENDPOINTS.LOGIN, credentials);
  },

  /**
   * Register a new nurse account
   * @param {Object} data - { fullName, email, password, mobileNumber }
   */
  registerNurse: async (data) => {
    return api.post(AUTH_ENDPOINTS.REGISTER_NURSE, data);
  },

  /**
   * Register a new recruiter account
   * @param {Object} data - { fullName, email, password, mobileNumber }
   */
  registerRecruiter: async (data) => {
    return api.post(AUTH_ENDPOINTS.REGISTER_RECRUITER, data);
  },

  /**
   * Send OTP to email or phone
   * @param {Object} data - { email, type: 'email' | 'sms' }
   */
  sendOTP: async (data) => {
    return api.post(AUTH_ENDPOINTS.SEND_OTP, data);
  },

  /**
   * Verify OTP code
   * @param {Object} data - { email, otp }
   */
  verifyOTP: async (data) => {
    return api.post(AUTH_ENDPOINTS.VERIFY_OTP, data);
  },

  /**
   * Request password reset link
   * @param {Object} data - { email }
   */
  forgotPassword: async (data) => {
    return api.post(AUTH_ENDPOINTS.FORGOT_PASSWORD, data);
  },

  /**
   * Reset password with token
   * @param {Object} data - { token, newPassword }
   */
  resetPassword: async (data) => {
    return api.post(AUTH_ENDPOINTS.RESET_PASSWORD, data);
  },

  /**
   * Get current user profile
   */
  getCurrentUser: async () => {
    return api.get(AUTH_ENDPOINTS.ME);
  },

  /**
   * Refresh auth token
   */
  refreshToken: async () => {
    return api.post(AUTH_ENDPOINTS.REFRESH_TOKEN);
  },

  /**
   * Logout user
   */
  logout: async () => {
    return api.post(AUTH_ENDPOINTS.LOGOUT);
  },

  /**
   * Google OAuth login
   * @param {Object} data - { tokenId }
   */
  googleAuth: async (data) => {
    return api.post(AUTH_ENDPOINTS.GOOGLE_AUTH, data);
  },

  /**
   * Change user password
   * @param {Object} data - { currentPassword, newPassword }
   */
  changePassword: async (data) => {
    return api.post(AUTH_ENDPOINTS.CHANGE_PASSWORD, data);
  },
};

export default authService;

