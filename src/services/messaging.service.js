/**
 * Messaging Service
 * Handles chat and messaging-related API calls
 */
import api from './api';

const MESSAGING_ENDPOINTS = {
  CONVERSATIONS: '/messages/conversations',
  MESSAGES: '/messages',
  SEND: '/messages/send',
  READ: '/messages/read',
  UNREAD_COUNT: '/messages/unread-count',
};

const messagingService = {
  /**
   * Get all conversations for current user
   */
  getConversations: async () => {
    return api.get(MESSAGING_ENDPOINTS.CONVERSATIONS);
  },

  /**
   * Get messages in a conversation
   * @param {string} conversationId
   * @param {Object} params - { page, limit }
   */
  getMessages: async (conversationId, params = {}) => {
    return api.get(`${MESSAGING_ENDPOINTS.MESSAGES}/${conversationId}`, { params });
  },

  /**
   * Send a message
   * @param {Object} data - { conversationId, recipientId, content }
   */
  sendMessage: async (data) => {
    return api.post(MESSAGING_ENDPOINTS.SEND, data);
  },

  /**
   * Start a new conversation
   * @param {Object} data - { recipientId, initialMessage }
   */
  startConversation: async (data) => {
    return api.post(MESSAGING_ENDPOINTS.CONVERSATIONS, data);
  },

  /**
   * Mark messages as read
   * @param {string} conversationId
   */
  markAsRead: async (conversationId) => {
    return api.post(`${MESSAGING_ENDPOINTS.READ}/${conversationId}`);
  },

  /**
   * Get unread message count
   */
  getUnreadCount: async () => {
    return api.get(MESSAGING_ENDPOINTS.UNREAD_COUNT);
  },

  /**
   * Delete a conversation
   * @param {string} conversationId
   */
  deleteConversation: async (conversationId) => {
    return api.delete(`${MESSAGING_ENDPOINTS.CONVERSATIONS}/${conversationId}`);
  },
};

export default messagingService;

