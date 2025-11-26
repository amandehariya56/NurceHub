/**
 * Messaging Controller
 * Provides abstraction layer between sagas and messaging service
 */
import messagingService from '../services/messaging.service';

const USE_MOCK = process.env.REACT_APP_USE_MOCK === 'true' || !process.env.REACT_APP_API_URL;

// Mock conversations data
const mockConversations = [
  { id: '1', participant: { id: 'u1', name: 'Sarah Johnson', avatar: 'S', role: 'Recruiter', company: 'City Hospital' }, lastMessage: 'Hi! I saw your profile and wanted to discuss a great opportunity...', lastMessageTime: new Date(Date.now() - 1000 * 60 * 5).toISOString(), unreadCount: 2 },
  { id: '2', participant: { id: 'u2', name: 'Michael Chen', avatar: 'M', role: 'Recruiter', company: 'Metro Medical' }, lastMessage: 'Thank you for applying! When are you available for an interview?', lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), unreadCount: 0 },
  { id: '3', participant: { id: 'u3', name: 'Emily Davis', avatar: 'E', role: 'Recruiter', company: 'Sunrise Healthcare' }, lastMessage: 'Great news! We would like to offer you the position.', lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), unreadCount: 1 },
  { id: '4', participant: { id: 'u4', name: 'Dr. Robert Smith', avatar: 'R', role: 'Hiring Manager', company: 'General Hospital' }, lastMessage: 'Looking forward to meeting you on Monday!', lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), unreadCount: 0 },
];

// Mock messages store
const mockMessagesStore = {
  '1': [
    { id: 'm1', senderId: 'u1', content: 'Hi! I saw your profile and I am impressed with your experience.', timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), read: true },
    { id: 'm2', senderId: 'me', content: 'Thank you! I am very interested in new opportunities.', timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString(), read: true },
    { id: 'm3', senderId: 'u1', content: 'We have an exciting ICU position open at City Hospital. Would you be interested?', timestamp: new Date(Date.now() - 1000 * 60 * 20).toISOString(), read: true },
    { id: 'm4', senderId: 'me', content: 'Absolutely! Can you tell me more about the role and compensation?', timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), read: true },
    { id: 'm5', senderId: 'u1', content: 'Hi! I saw your profile and wanted to discuss a great opportunity...', timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), read: false },
  ],
  '2': [
    { id: 'm6', senderId: 'me', content: 'Hello, I applied for the ER Nurse position yesterday.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), read: true },
    { id: 'm7', senderId: 'u2', content: 'Thank you for applying! When are you available for an interview?', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), read: true },
  ],
  '3': [
    { id: 'm8', senderId: 'u3', content: 'We reviewed your application and would like to proceed.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), read: true },
    { id: 'm9', senderId: 'me', content: 'That is great news! What are the next steps?', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(), read: true },
    { id: 'm10', senderId: 'u3', content: 'Great news! We would like to offer you the position.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), read: false },
  ],
  '4': [
    { id: 'm11', senderId: 'u4', content: 'Your interview is scheduled for Monday at 10 AM.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), read: true },
    { id: 'm12', senderId: 'me', content: 'Perfect, I will be there. Thank you!', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 60).toISOString(), read: true },
    { id: 'm13', senderId: 'u4', content: 'Looking forward to meeting you on Monday!', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), read: true },
  ],
};

const messagingController = {
  getConversations: async () => {
    if (USE_MOCK) {
      await new Promise(r => setTimeout(r, 300));
      return { success: true, data: mockConversations };
    }
    try {
      const response = await messagingService.getConversations();
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch conversations' };
    }
  },

  getMessages: async (conversationId) => {
    if (USE_MOCK) {
      await new Promise(r => setTimeout(r, 200));
      const conv = mockConversations.find(c => c.id === conversationId);
      return { success: true, data: { conversation: conv, messages: mockMessagesStore[conversationId] || [] } };
    }
    try {
      const response = await messagingService.getMessages(conversationId);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch messages' };
    }
  },

  sendMessage: async (data) => {
    if (USE_MOCK) {
      await new Promise(r => setTimeout(r, 200));
      const newMsg = { id: 'msg-' + Date.now(), senderId: 'me', content: data.content, timestamp: new Date().toISOString(), read: true };
      if (mockMessagesStore[data.conversationId]) {
        mockMessagesStore[data.conversationId].push(newMsg);
      }
      return { success: true, data: newMsg };
    }
    try {
      const response = await messagingService.sendMessage(data);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to send message' };
    }
  },

  startConversation: async (data) => {
    if (USE_MOCK) {
      await new Promise(r => setTimeout(r, 300));
      const newConv = { id: 'conv-' + Date.now(), participant: data.participant, lastMessage: data.initialMessage, lastMessageTime: new Date().toISOString(), unreadCount: 0 };
      mockConversations.unshift(newConv);
      mockMessagesStore[newConv.id] = [{ id: 'msg-' + Date.now(), senderId: 'me', content: data.initialMessage, timestamp: new Date().toISOString(), read: true }];
      return { success: true, data: newConv };
    }
    try {
      const response = await messagingService.startConversation(data);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to start conversation' };
    }
  },

  markAsRead: async (conversationId) => {
    if (USE_MOCK) {
      const conv = mockConversations.find(c => c.id === conversationId);
      if (conv) conv.unreadCount = 0;
      if (mockMessagesStore[conversationId]) mockMessagesStore[conversationId].forEach(m => m.read = true);
      return { success: true, data: { conversationId } };
    }
    try {
      const response = await messagingService.markAsRead(conversationId);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to mark as read' };
    }
  },

  getUnreadCount: async () => {
    if (USE_MOCK) {
      const count = mockConversations.reduce((sum, c) => sum + c.unreadCount, 0);
      return { success: true, data: { count } };
    }
    try {
      const response = await messagingService.getUnreadCount();
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to get unread count' };
    }
  },
};

export default messagingController;

