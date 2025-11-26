/**
 * Auth Controller
 * Provides abstraction layer between sagas and auth service
 * Handles error transformation and response formatting
 */
import authService from '../services/auth.service';
import { setToken, setUser, removeToken, removeUser } from '../utils/storage';

// Check if we're in development mode (no backend)
const USE_MOCK = process.env.REACT_APP_USE_MOCK === 'true' || !process.env.REACT_APP_API_URL;

// Mock user data for development
const getMockUser = (email, role) => ({
  id: 'mock-user-' + Date.now(),
  email: email,
  role: role || 'nurse',
  firstName: 'Test',
  lastName: 'User',
  fullName: 'Test User',
  avatar: null,
  phone: '+1 234 567 8900',
  isVerified: true,
  createdAt: new Date().toISOString(),
});

const authController = {
  /**
   * Login user and store credentials
   * Uses mock data in development mode
   */
  login: async (credentials) => {
    try {
      // Development mock login
      if (USE_MOCK) {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));

        // Determine role from email or default to nurse
        const role = credentials.email.includes('recruiter') ? 'recruiter' : 'nurse';
        const mockUser = getMockUser(credentials.email, role);
        const mockToken = 'mock-jwt-token-' + Date.now();

        setToken(mockToken);
        setUser(mockUser);

        return {
          success: true,
          data: {
            token: mockToken,
            user: mockUser,
          },
        };
      }

      // Production API call
      const response = await authService.login(credentials);

      // Store token and user data
      if (response.token) {
        setToken(response.token);
      }
      if (response.user) {
        setUser(response.user);
      }

      return {
        success: true,
        data: response,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Login failed',
      };
    }
  },

  /**
   * Register new nurse account
   */
  registerNurse: async (data) => {
    try {
      // Development mock registration
      if (USE_MOCK) {
        await new Promise(resolve => setTimeout(resolve, 500));

        const mockUser = getMockUser(data.email, 'nurse');
        mockUser.firstName = data.firstName || 'Test';
        mockUser.lastName = data.lastName || 'Nurse';
        mockUser.fullName = `${mockUser.firstName} ${mockUser.lastName}`;
        const mockToken = 'mock-jwt-token-' + Date.now();

        setToken(mockToken);
        setUser(mockUser);

        return {
          success: true,
          data: { token: mockToken, user: mockUser },
        };
      }

      const response = await authService.registerNurse(data);
      return {
        success: true,
        data: response,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Registration failed',
      };
    }
  },

  /**
   * Register new recruiter account
   */
  registerRecruiter: async (data) => {
    try {
      // Development mock registration
      if (USE_MOCK) {
        await new Promise(resolve => setTimeout(resolve, 500));

        const mockUser = getMockUser(data.email, 'recruiter');
        mockUser.firstName = data.firstName || 'Test';
        mockUser.lastName = data.lastName || 'Recruiter';
        mockUser.fullName = `${mockUser.firstName} ${mockUser.lastName}`;
        mockUser.companyName = data.companyName || 'Test Company';
        const mockToken = 'mock-jwt-token-' + Date.now();

        setToken(mockToken);
        setUser(mockUser);

        return {
          success: true,
          data: { token: mockToken, user: mockUser },
        };
      }

      const response = await authService.registerRecruiter(data);
      return {
        success: true,
        data: response,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Registration failed',
      };
    }
  },

  /**
   * Send OTP for verification
   */
  sendOTP: async (data) => {
    try {
      const response = await authService.sendOTP(data);
      return {
        success: true,
        data: response,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to send OTP',
      };
    }
  },

  /**
   * Verify OTP code
   */
  verifyOTP: async (data) => {
    try {
      const response = await authService.verifyOTP(data);
      
      // If verification returns token, store it
      if (response.token) {
        setToken(response.token);
      }
      if (response.user) {
        setUser(response.user);
      }
      
      return {
        success: true,
        data: response,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Invalid OTP',
      };
    }
  },

  /**
   * Get current user profile
   */
  getCurrentUser: async () => {
    try {
      const response = await authService.getCurrentUser();
      if (response.user) {
        setUser(response.user);
      }
      return {
        success: true,
        data: response,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to get user',
      };
    }
  },

  /**
   * Logout user and clear credentials
   */
  logout: async () => {
    try {
      await authService.logout();
    } catch (error) {
      // Ignore logout errors
      console.warn('Logout API error:', error);
    } finally {
      // Always clear local storage
      removeToken();
      removeUser();
    }
    return { success: true };
  },

  /**
   * Google OAuth authentication
   */
  googleAuth: async (tokenId) => {
    try {
      const response = await authService.googleAuth({ tokenId });
      if (response.token) {
        setToken(response.token);
      }
      if (response.user) {
        setUser(response.user);
      }
      return {
        success: true,
        data: response,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Google auth failed',
      };
    }
  },

  /**
   * Change password
   */
  changePassword: async (data) => {
    try {
      const response = await authService.changePassword(data);
      return {
        success: true,
        data: response,
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to change password',
      };
    }
  },
};

export default authController;

