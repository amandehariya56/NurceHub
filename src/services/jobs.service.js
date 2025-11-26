/**
 * Jobs Service
 * Handles public job listing and application-related API calls
 */
import api from './api';

const JOBS_ENDPOINTS = {
  LIST: '/jobs',
  DETAILS: '/jobs',
  APPLY: '/jobs/apply',
  FILTERS: '/jobs/filters',
  SEARCH: '/jobs/search',
  RECOMMENDED: '/jobs/recommended',
};

const jobsService = {
  /**
   * Get job listings with filters
   * @param {Object} params - Filters: specialty, location, shiftType, salary, etc.
   */
  getJobs: async (params = {}) => {
    return api.get(JOBS_ENDPOINTS.LIST, { params });
  },

  /**
   * Get recommended jobs for logged-in nurse
   */
  getRecommendedJobs: async () => {
    return api.get(JOBS_ENDPOINTS.RECOMMENDED);
  },

  /**
   * Search jobs with keyword
   * @param {Object} params - { keyword, location, ... }
   */
  searchJobs: async (params) => {
    return api.get(JOBS_ENDPOINTS.SEARCH, { params });
  },

  /**
   * Get single job details
   * @param {string} jobId
   */
  getJobDetails: async (jobId) => {
    return api.get(`${JOBS_ENDPOINTS.DETAILS}/${jobId}`);
  },

  /**
   * Apply for a job
   * @param {Object} data - { jobId, resumeId, coverLetter }
   */
  applyForJob: async (data) => {
    return api.post(JOBS_ENDPOINTS.APPLY, data);
  },

  /**
   * Get available filter options (specialties, locations, etc.)
   */
  getFilterOptions: async () => {
    return api.get(JOBS_ENDPOINTS.FILTERS);
  },

  /**
   * Withdraw job application
   * @param {string} applicationId
   */
  withdrawApplication: async (applicationId) => {
    return api.delete(`${JOBS_ENDPOINTS.APPLY}/${applicationId}`);
  },

  /**
   * Get application status
   * @param {string} applicationId
   */
  getApplicationStatus: async (applicationId) => {
    return api.get(`${JOBS_ENDPOINTS.APPLY}/${applicationId}/status`);
  },
};

export default jobsService;

