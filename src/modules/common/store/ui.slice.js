/**
 * UI Redux Slice
 * Manages global UI state: snackbar, modals, loading overlay
 */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Snackbar
  snackbar: {
    open: false,
    message: '',
    severity: 'info', // 'success' | 'error' | 'warning' | 'info'
    duration: 4000,
  },
  
  // Global loading overlay
  globalLoading: false,
  
  // Sidebar state
  sidebarOpen: true,
  
  // Mobile menu
  mobileMenuOpen: false,
  
  // Current active modal
  activeModal: null,
  modalData: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // Snackbar
    showSnackbar: (state, action) => {
      state.snackbar = {
        open: true,
        message: action.payload.message,
        severity: action.payload.severity || 'info',
        duration: action.payload.duration || 4000,
      };
    },
    hideSnackbar: (state) => {
      state.snackbar.open = false;
    },

    // Global loading
    setGlobalLoading: (state, action) => {
      state.globalLoading = action.payload;
    },

    // Sidebar
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload;
    },

    // Mobile menu
    toggleMobileMenu: (state) => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    setMobileMenuOpen: (state, action) => {
      state.mobileMenuOpen = action.payload;
    },

    // Modal
    openModal: (state, action) => {
      state.activeModal = action.payload.modal;
      state.modalData = action.payload.data || null;
    },
    closeModal: (state) => {
      state.activeModal = null;
      state.modalData = null;
    },
  },
});

export const {
  showSnackbar,
  hideSnackbar,
  setGlobalLoading,
  toggleSidebar,
  setSidebarOpen,
  toggleMobileMenu,
  setMobileMenuOpen,
  openModal,
  closeModal,
} = uiSlice.actions;

// Selectors
export const selectSnackbar = (state) => state.ui.snackbar;
export const selectGlobalLoading = (state) => state.ui.globalLoading;
export const selectSidebarOpen = (state) => state.ui.sidebarOpen;
export const selectActiveModal = (state) => state.ui.activeModal;
export const selectModalData = (state) => state.ui.modalData;

export default uiSlice.reducer;

