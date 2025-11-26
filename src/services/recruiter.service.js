/**
 * Recruiter Service
 * Handles all recruiter-related API calls: organization, jobs, applicants, billing
 */
import api, { uploadApi } from './api';

const RECRUITER_ENDPOINTS = {
  PROFILE: '/recruiter/profile',
  ORGANIZATION: '/recruiter/organization',
  JOBS: '/recruiter/jobs',
  APPLICANTS: '/recruiter/applicants',
  BILLING: '/recruiter/billing',
  DASHBOARD: '/recruiter/dashboard',
  SUBSCRIPTIONS: '/recruiter/subscriptions',
};

const recruiterService = {
  // ============ Profile & Organization ============
  
  /**
   * Get recruiter profile
   */
  getProfile: async () => {
    return api.get(RECRUITER_ENDPOINTS.PROFILE);
  },

  /**
   * Update recruiter profile
   */
  updateProfile: async (data) => {
    return api.put(RECRUITER_ENDPOINTS.PROFILE, data);
  },

  /**
   * Get organization details
   */
  getOrganization: async () => {
    return api.get(RECRUITER_ENDPOINTS.ORGANIZATION);
  },

  /**
   * Create/Update organization
   * @param {Object} data - Organization fields as per PDF spec
   */
  updateOrganization: async (data) => {
    return api.put(RECRUITER_ENDPOINTS.ORGANIZATION, data);
  },

  /**
   * Upload organization logo
   */
  uploadOrgLogo: async (formData) => {
    return uploadApi.post(`${RECRUITER_ENDPOINTS.ORGANIZATION}/logo`, formData);
  },

  // ============ Job Management ============
  
  /**
   * Get all jobs posted by recruiter
   */
  getJobs: async (params = {}) => {
    return api.get(RECRUITER_ENDPOINTS.JOBS, { params });
  },

  /**
   * Get single job details
   */
  getJob: async (jobId) => {
    return api.get(`${RECRUITER_ENDPOINTS.JOBS}/${jobId}`);
  },

  /**
   * Create a new job (draft)
   */
  createJob: async (data) => {
    return api.post(RECRUITER_ENDPOINTS.JOBS, data);
  },

  /**
   * Update job details
   */
  updateJob: async (jobId, data) => {
    return api.put(`${RECRUITER_ENDPOINTS.JOBS}/${jobId}`, data);
  },

  /**
   * Submit job for moderation
   */
  submitForModeration: async (jobId) => {
    return api.post(`${RECRUITER_ENDPOINTS.JOBS}/${jobId}/submit`);
  },

  /**
   * Publish job (after payment)
   */
  publishJob: async (jobId) => {
    return api.post(`${RECRUITER_ENDPOINTS.JOBS}/${jobId}/publish`);
  },

  /**
   * Unpublish/deactivate job
   */
  unpublishJob: async (jobId) => {
    return api.post(`${RECRUITER_ENDPOINTS.JOBS}/${jobId}/unpublish`);
  },

  /**
   * Delete job
   */
  deleteJob: async (jobId) => {
    return api.delete(`${RECRUITER_ENDPOINTS.JOBS}/${jobId}`);
  },

  // ============ Applicant Management ============
  
  /**
   * Get applicants for a job
   */
  getJobApplicants: async (jobId, params = {}) => {
    return api.get(`${RECRUITER_ENDPOINTS.JOBS}/${jobId}/applicants`, { params });
  },

  /**
   * Get applicant details
   */
  getApplicantDetails: async (applicantId) => {
    return api.get(`${RECRUITER_ENDPOINTS.APPLICANTS}/${applicantId}`);
  },

  /**
   * Update applicant status (shortlist, decline, etc.)
   */
  updateApplicantStatus: async (applicantId, status) => {
    return api.put(`${RECRUITER_ENDPOINTS.APPLICANTS}/${applicantId}/status`, { status });
  },

  /**
   * Add internal note to applicant
   */
  addApplicantNote: async (applicantId, note) => {
    return api.post(`${RECRUITER_ENDPOINTS.APPLICANTS}/${applicantId}/notes`, { note });
  },

  /**
   * Download applicant resume
   */
  downloadResume: async (applicantId) => {
    return api.get(`${RECRUITER_ENDPOINTS.APPLICANTS}/${applicantId}/resume`, {
      responseType: 'blob',
    });
  },

  // ============ Billing & Payments ============
  
  /**
   * Get billing history
   */
  getBillingHistory: async () => {
    return api.get(RECRUITER_ENDPOINTS.BILLING);
  },

  /**
   * Create payment intent for job publishing
   */
  createPaymentIntent: async (jobId) => {
    return api.post(`${RECRUITER_ENDPOINTS.BILLING}/payment-intent`, { jobId });
  },

  /**
   * Get subscription plans
   */
  getSubscriptionPlans: async () => {
    return api.get(RECRUITER_ENDPOINTS.SUBSCRIPTIONS);
  },

  /**
   * Subscribe to a plan
   */
  subscribe: async (planId, paymentMethodId) => {
    return api.post(`${RECRUITER_ENDPOINTS.SUBSCRIPTIONS}`, { planId, paymentMethodId });
  },

  /**
   * Get dashboard stats
   */
  getDashboard: async () => {
    return api.get(RECRUITER_ENDPOINTS.DASHBOARD);
  },
};

export default recruiterService;

