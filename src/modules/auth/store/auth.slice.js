/**
 * Auth Redux Slice
 * Manages authentication state: user, token, login/logout status
 */
import { createSlice } from '@reduxjs/toolkit';
import { getUser, getToken } from '../../../utils/storage';

// Initial state with persisted data
const initialState = {
  user: getUser(),
  token: getToken(),
  isAuthenticated: !!getToken(),
  loading: false,
  error: null,
  
  // OTP verification state
  otpSent: false,
  otpVerified: false,
  pendingEmail: null,
  
  // Registration state
  registrationStep: 1,
  registrationData: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Login actions
    loginRequest: (state, action) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.error = null;
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
    },

    // Registration actions
    registerRequest: (state, action) => {
      state.loading = true;
      state.error = null;
    },
    registerSuccess: (state, action) => {
      state.loading = false;
      state.pendingEmail = action.payload.email;
      state.registrationData = action.payload;
      state.otpSent = true;
    },
    registerFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // OTP actions
    sendOTPRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    sendOTPSuccess: (state, action) => {
      state.loading = false;
      state.otpSent = true;
      state.pendingEmail = action.payload.email;
    },
    sendOTPFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    verifyOTPRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    verifyOTPSuccess: (state, action) => {
      state.loading = false;
      state.otpVerified = true;
      if (action.payload.user) {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      }
    },
    verifyOTPFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Logout
    logoutRequest: (state) => {
      state.loading = true;
    },
    logoutSuccess: (state) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
      state.otpSent = false;
      state.otpVerified = false;
      state.pendingEmail = null;
      state.registrationStep = 1;
      state.registrationData = null;
    },

    // Get current user
    getCurrentUserRequest: (state) => {
      state.loading = true;
    },
    getCurrentUserSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    getCurrentUserFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
    },

    // Update registration step
    setRegistrationStep: (state, action) => {
      state.registrationStep = action.payload;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },

    // Reset auth state
    resetAuthState: (state) => {
      state.otpSent = false;
      state.otpVerified = false;
      state.pendingEmail = null;
      state.registrationStep = 1;
      state.registrationData = null;
      state.error = null;
    },
  },
});

// Export actions
export const {
  loginRequest,
  loginSuccess,
  loginFailure,
  registerRequest,
  registerSuccess,
  registerFailure,
  sendOTPRequest,
  sendOTPSuccess,
  sendOTPFailure,
  verifyOTPRequest,
  verifyOTPSuccess,
  verifyOTPFailure,
  logoutRequest,
  logoutSuccess,
  getCurrentUserRequest,
  getCurrentUserSuccess,
  getCurrentUserFailure,
  setRegistrationStep,
  clearError,
  resetAuthState,
} = authSlice.actions;

// Selectors
export const selectAuth = (state) => state.auth;
export const selectUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectUserRole = (state) => state.auth.user?.role;
export const selectAuthLoading = (state) => state.auth.loading;
export const selectAuthError = (state) => state.auth.error;

export default authSlice.reducer;

