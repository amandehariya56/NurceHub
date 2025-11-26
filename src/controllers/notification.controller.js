/**
 * Notification Controller
 * Provides mock notification data and API abstraction
 */

const USE_MOCK = process.env.REACT_APP_USE_MOCK === 'true' || !process.env.REACT_APP_API_URL;

// Mock notifications data
const mockNotifications = [
  { id: 'n1', type: 'job_match', title: 'New Job Match!', message: 'ICU Nurse position at City Hospital matches your profile.', read: false, createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(), link: '/nurse/jobs/1' },
  { id: 'n2', type: 'application', title: 'Application Viewed', message: 'Metro Medical viewed your application for ER Nurse.', read: false, createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(), link: '/nurse/jobs/2' },
  { id: 'n3', type: 'message', title: 'New Message', message: 'Sarah Johnson from City Hospital sent you a message.', read: false, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), link: '/messages' },
  { id: 'n4', type: 'interview', title: 'Interview Scheduled', message: 'Your interview at General Hospital is confirmed for Monday 10 AM.', read: true, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), link: '/nurse/jobs/3' },
  { id: 'n5', type: 'offer', title: 'Job Offer Received!', message: 'Congratulations! Sunrise Healthcare has sent you an offer.', read: true, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), link: '/nurse/jobs/4' },
  { id: 'n6', type: 'profile', title: 'Complete Your Profile', message: 'Add your certifications to improve job matches by 40%.', read: true, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), link: '/nurse/profile/licenses' },
  { id: 'n7', type: 'job_match', title: 'Recommended Job', message: 'Travel Nurse position in California - $2,500/week.', read: true, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(), link: '/nurse/jobs/5' },
  { id: 'n8', type: 'system', title: 'Welcome to Viscera!', message: 'Complete your profile to start receiving job recommendations.', read: true, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 120).toISOString(), link: '/nurse/profile/general' },
];

const notificationController = {
  getNotifications: async () => {
    if (USE_MOCK) {
      await new Promise(r => setTimeout(r, 300));
      return { success: true, data: mockNotifications };
    }
    // Real API call would go here
    return { success: true, data: [] };
  },

  markAsRead: async (notificationId) => {
    if (USE_MOCK) {
      const notif = mockNotifications.find(n => n.id === notificationId);
      if (notif) notif.read = true;
      return { success: true, data: { id: notificationId } };
    }
    return { success: true, data: { id: notificationId } };
  },

  markAllAsRead: async () => {
    if (USE_MOCK) {
      mockNotifications.forEach(n => n.read = true);
      return { success: true, data: {} };
    }
    return { success: true, data: {} };
  },

  getUnreadCount: async () => {
    if (USE_MOCK) {
      const count = mockNotifications.filter(n => !n.read).length;
      return { success: true, data: { count } };
    }
    return { success: true, data: { count: 0 } };
  },
};

export default notificationController;

