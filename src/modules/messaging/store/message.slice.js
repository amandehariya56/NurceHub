/**
 * Message Redux Slice
 * Manages conversations and messages state
 */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  conversations: [],
  currentConversation: null,
  messages: [],
  unreadCount: 0,
  
  loading: false,
  messagesLoading: false,
  sending: false,
  
  error: null,
};

const messageSlice = createSlice({
  name: 'messages',
  initialState,
  reducers: {
    // Conversations
    fetchConversationsRequest: (state) => {
      state.loading = true;
    },
    fetchConversationsSuccess: (state, action) => {
      state.loading = false;
      state.conversations = action.payload;
    },
    fetchConversationsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Messages
    fetchMessagesRequest: (state) => {
      state.messagesLoading = true;
    },
    fetchMessagesSuccess: (state, action) => {
      state.messagesLoading = false;
      state.messages = action.payload.messages || action.payload;
      state.currentConversation = action.payload.conversation || state.currentConversation;
    },
    fetchMessagesFailure: (state, action) => {
      state.messagesLoading = false;
      state.error = action.payload;
    },

    // Send message
    sendMessageRequest: (state) => {
      state.sending = true;
    },
    sendMessageSuccess: (state, action) => {
      state.sending = false;
      state.messages.push(action.payload);
    },
    sendMessageFailure: (state, action) => {
      state.sending = false;
      state.error = action.payload;
    },

    // Start conversation
    startConversationRequest: (state) => {
      state.loading = true;
    },
    startConversationSuccess: (state, action) => {
      state.loading = false;
      state.conversations.unshift(action.payload);
      state.currentConversation = action.payload;
    },
    startConversationFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Unread count
    fetchUnreadCountRequest: (state) => {},
    fetchUnreadCountSuccess: (state, action) => {
      state.unreadCount = action.payload;
    },
    fetchUnreadCountFailure: (state) => {},

    // Mark as read
    markAsReadRequest: (state) => {},
    markAsReadSuccess: (state, action) => {
      const idx = state.conversations.findIndex(c => c.id === action.payload);
      if (idx !== -1) {
        state.conversations[idx].unreadCount = 0;
      }
      state.unreadCount = Math.max(0, state.unreadCount - 1);
    },
    markAsReadFailure: (state) => {},

    // Real-time message received
    newMessageReceived: (state, action) => {
      const { conversationId, message } = action.payload;
      if (state.currentConversation?.id === conversationId) {
        state.messages.push(message);
      }
      // Update unread count
      state.unreadCount += 1;
    },

    // Set current conversation
    setCurrentConversation: (state, action) => {
      state.currentConversation = action.payload;
    },

    // Clear
    clearMessages: (state) => {
      state.messages = [];
      state.currentConversation = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  fetchConversationsRequest,
  fetchConversationsSuccess,
  fetchConversationsFailure,
  fetchMessagesRequest,
  fetchMessagesSuccess,
  fetchMessagesFailure,
  sendMessageRequest,
  sendMessageSuccess,
  sendMessageFailure,
  startConversationRequest,
  startConversationSuccess,
  startConversationFailure,
  fetchUnreadCountRequest,
  fetchUnreadCountSuccess,
  fetchUnreadCountFailure,
  markAsReadRequest,
  markAsReadSuccess,
  markAsReadFailure,
  newMessageReceived,
  setCurrentConversation,
  clearMessages,
  clearError,
} = messageSlice.actions;

// Selectors
export const selectConversations = (state) => state.messages.conversations;
export const selectMessages = (state) => state.messages.messages;
export const selectCurrentConversation = (state) => state.messages.currentConversation;
export const selectUnreadCount = (state) => state.messages.unreadCount;
export const selectMessagesLoading = (state) => state.messages.messagesLoading;
export const selectSending = (state) => state.messages.sending;

export default messageSlice.reducer;

