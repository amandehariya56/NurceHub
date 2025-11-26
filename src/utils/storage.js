/**
 * Local Storage Utilities
 * Helper functions for managing localStorage
 */

const STORAGE_KEYS = {
  TOKEN: 'nurse_hub_token',
  USER: 'nurse_hub_user',
  THEME: 'nurse_hub_theme',
  LAST_COVER_LETTER: 'nurse_hub_last_cover_letter',
};

// Token Management
export const getToken = () => {
  try {
    return localStorage.getItem(STORAGE_KEYS.TOKEN);
  } catch {
    return null;
  }
};

export const setToken = (token) => {
  try {
    localStorage.setItem(STORAGE_KEYS.TOKEN, token);
  } catch (error) {
    console.error('Failed to save token:', error);
  }
};

export const removeToken = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
  } catch (error) {
    console.error('Failed to remove token:', error);
  }
};

// User Data Management
export const getUser = () => {
  try {
    const user = localStorage.getItem(STORAGE_KEYS.USER);
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

export const setUser = (user) => {
  try {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  } catch (error) {
    console.error('Failed to save user:', error);
  }
};

export const removeUser = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.USER);
  } catch (error) {
    console.error('Failed to remove user:', error);
  }
};

// Theme Management
export const getTheme = () => {
  try {
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
  } catch {
    return 'light';
  }
};

export const setTheme = (theme) => {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch (error) {
    console.error('Failed to save theme:', error);
  }
};

// Cover Letter (for auto-fill on job apply)
export const getLastCoverLetter = () => {
  try {
    return localStorage.getItem(STORAGE_KEYS.LAST_COVER_LETTER) || '';
  } catch {
    return '';
  }
};

export const setLastCoverLetter = (coverLetter) => {
  try {
    localStorage.setItem(STORAGE_KEYS.LAST_COVER_LETTER, coverLetter);
  } catch (error) {
    console.error('Failed to save cover letter:', error);
  }
};

// Clear all app data
export const clearStorage = () => {
  try {
    Object.values(STORAGE_KEYS).forEach((key) => {
      localStorage.removeItem(key);
    });
  } catch (error) {
    console.error('Failed to clear storage:', error);
  }
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return !!getToken();
};

// Get user role
export const getUserRole = () => {
  const user = getUser();
  return user?.role || null;
};

