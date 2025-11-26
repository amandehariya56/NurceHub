/**
 * Notification Redux Slice
 * Manages notification state
 */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notifications: [],
  unreadCount: 0,
  loading: false,
  error: null,
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    fetchNotificationsRequest: (state) => {
      state.loading = true;
    },
    fetchNotificationsSuccess: (state, action) => {
      state.loading = false;
      state.notifications = action.payload;
      state.unreadCount = action.payload.filter(n => !n.read).length;
    },
    fetchNotificationsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    markNotificationReadRequest: (state) => {},
    markNotificationReadSuccess: (state, action) => {
      const idx = state.notifications.findIndex(n => n.id === action.payload);
      if (idx !== -1) {
        state.notifications[idx].read = true;
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    markNotificationReadFailure: (state) => {},

    markAllReadRequest: (state) => {},
    markAllReadSuccess: (state) => {
      state.notifications.forEach(n => n.read = true);
      state.unreadCount = 0;
    },
    markAllReadFailure: (state) => {},

    // Real-time notification
    newNotificationReceived: (state, action) => {
      state.notifications.unshift(action.payload);
      state.unreadCount += 1;
    },

    clearNotifications: (state) => {
      state.notifications = [];
      state.unreadCount = 0;
    },
  },
});

export const {
  fetchNotificationsRequest,
  fetchNotificationsSuccess,
  fetchNotificationsFailure,
  markNotificationReadRequest,
  markNotificationReadSuccess,
  markNotificationReadFailure,
  markAllReadRequest,
  markAllReadSuccess,
  markAllReadFailure,
  newNotificationReceived,
  clearNotifications,
} = notificationSlice.actions;

// Selectors
export const selectNotifications = (state) => state.notifications.notifications;
export const selectUnreadNotificationCount = (state) => state.notifications.unreadCount;
export const selectNotificationsLoading = (state) => state.notifications.loading;

export default notificationSlice.reducer;

