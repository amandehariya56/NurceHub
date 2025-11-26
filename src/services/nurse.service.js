/**
 * Nurse Service
 * Handles all nurse-related API calls: profile, preferences, documents, applications
 */
import api, { uploadApi } from './api';

const NURSE_ENDPOINTS = {
  PROFILE: '/nurse/profile',
  GENERAL_INFO: '/nurse/profile/general',
  PREFERENCES: '/nurse/profile/preferences',
  LICENSES: '/nurse/profile/licenses',
  SKILLS: '/nurse/profile/skills',
  EXPERIENCE: '/nurse/profile/experience',
  AVAILABILITY: '/nurse/profile/availability',
  COMPENSATION: '/nurse/profile/compensation',
  TRAVEL: '/nurse/profile/travel',
  DOCUMENTS: '/nurse/profile/documents',
  RESUMES: '/nurse/resumes',
  APPLICATIONS: '/nurse/applications',
  SAVED_JOBS: '/nurse/saved-jobs',
  DASHBOARD: '/nurse/dashboard',
};

const nurseService = {
  // ============ Profile Management ============
  
  /**
   * Get complete nurse profile
   */
  getProfile: async () => {
    return api.get(NURSE_ENDPOINTS.PROFILE);
  },

  /**
   * Update general info section
   * @param {Object} data - { fullName, displayName, gender, contactNumber, city, state, country }
   */
  updateGeneralInfo: async (data) => {
    return api.put(NURSE_ENDPOINTS.GENERAL_INFO, data);
  },

  /**
   * Upload profile photo
   * @param {FormData} formData - Contains profile photo file
   */
  uploadPhoto: async (formData) => {
    return uploadApi.post(`${NURSE_ENDPOINTS.PROFILE}/photo`, formData);
  },

  /**
   * Update preferences section
   */
  updatePreferences: async (data) => {
    return api.put(NURSE_ENDPOINTS.PREFERENCES, data);
  },

  /**
   * Update licenses and credentials
   */
  updateLicenses: async (data) => {
    return api.put(NURSE_ENDPOINTS.LICENSES, data);
  },

  /**
   * Update skills and specialties
   */
  updateSkills: async (data) => {
    return api.put(NURSE_ENDPOINTS.SKILLS, data);
  },

  /**
   * Update experience and work preferences
   */
  updateExperience: async (data) => {
    return api.put(NURSE_ENDPOINTS.EXPERIENCE, data);
  },

  /**
   * Update availability info
   */
  updateAvailability: async (data) => {
    return api.put(NURSE_ENDPOINTS.AVAILABILITY, data);
  },

  /**
   * Update compensation preferences
   */
  updateCompensation: async (data) => {
    return api.put(NURSE_ENDPOINTS.COMPENSATION, data);
  },

  /**
   * Update travel preferences
   */
  updateTravel: async (data) => {
    return api.put(NURSE_ENDPOINTS.TRAVEL, data);
  },

  /**
   * Update compliance documents
   */
  updateDocuments: async (data) => {
    return api.put(NURSE_ENDPOINTS.DOCUMENTS, data);
  },

  // ============ Resume Management ============
  
  /**
   * Get all uploaded resumes
   */
  getResumes: async () => {
    return api.get(NURSE_ENDPOINTS.RESUMES);
  },

  /**
   * Upload a new resume
   * @param {FormData} formData - Contains resume file and label
   */
  uploadResume: async (formData) => {
    return uploadApi.post(NURSE_ENDPOINTS.RESUMES, formData);
  },

  /**
   * Delete a resume
   * @param {string} resumeId
   */
  deleteResume: async (resumeId) => {
    return api.delete(`${NURSE_ENDPOINTS.RESUMES}/${resumeId}`);
  },

  /**
   * Set default resume for applications
   * @param {string} resumeId
   */
  setDefaultResume: async (resumeId) => {
    return api.put(`${NURSE_ENDPOINTS.RESUMES}/${resumeId}/default`);
  },

  // ============ Applications ============
  
  /**
   * Get nurse's job applications
   */
  getApplications: async (params = {}) => {
    return api.get(NURSE_ENDPOINTS.APPLICATIONS, { params });
  },

  /**
   * Get saved jobs
   */
  getSavedJobs: async () => {
    return api.get(NURSE_ENDPOINTS.SAVED_JOBS);
  },

  /**
   * Save a job
   */
  saveJob: async (jobId) => {
    return api.post(`${NURSE_ENDPOINTS.SAVED_JOBS}/${jobId}`);
  },

  /**
   * Unsave a job
   */
  unsaveJob: async (jobId) => {
    return api.delete(`${NURSE_ENDPOINTS.SAVED_JOBS}/${jobId}`);
  },

  /**
   * Get dashboard statistics
   */
  getDashboard: async () => {
    return api.get(NURSE_ENDPOINTS.DASHBOARD);
  },
};

export default nurseService;

