/**
 * Nurse Controller
 * Provides abstraction layer between sagas and nurse service
 */
import nurseService from '../services/nurse.service';

const nurseController = {
  /**
   * Get complete nurse profile
   */
  getProfile: async () => {
    try {
      const response = await nurseService.getProfile();
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch profile' };
    }
  },

  /**
   * Update general info section
   */
  updateGeneralInfo: async (data) => {
    try {
      const response = await nurseService.updateGeneralInfo(data);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to update general info' };
    }
  },

  /**
   * Upload profile photo
   */
  uploadPhoto: async (file) => {
    try {
      const formData = new FormData();
      formData.append('photo', file);
      const response = await nurseService.uploadPhoto(formData);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to upload photo' };
    }
  },

  /**
   * Update preferences
   */
  updatePreferences: async (data) => {
    try {
      const response = await nurseService.updatePreferences(data);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to update preferences' };
    }
  },

  /**
   * Update licenses and credentials
   */
  updateLicenses: async (data) => {
    try {
      const response = await nurseService.updateLicenses(data);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to update licenses' };
    }
  },

  /**
   * Update skills
   */
  updateSkills: async (data) => {
    try {
      const response = await nurseService.updateSkills(data);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to update skills' };
    }
  },

  /**
   * Update experience
   */
  updateExperience: async (data) => {
    try {
      const response = await nurseService.updateExperience(data);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to update experience' };
    }
  },

  /**
   * Update availability
   */
  updateAvailability: async (data) => {
    try {
      const response = await nurseService.updateAvailability(data);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to update availability' };
    }
  },

  /**
   * Update compensation preferences
   */
  updateCompensation: async (data) => {
    try {
      const response = await nurseService.updateCompensation(data);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to update compensation' };
    }
  },

  /**
   * Update travel preferences
   */
  updateTravel: async (data) => {
    try {
      const response = await nurseService.updateTravel(data);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to update travel preferences' };
    }
  },

  /**
   * Update documents
   */
  updateDocuments: async (data) => {
    try {
      const response = await nurseService.updateDocuments(data);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to update documents' };
    }
  },

  // Resume Management
  getResumes: async () => {
    try {
      const response = await nurseService.getResumes();
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch resumes' };
    }
  },

  uploadResume: async (file, label) => {
    try {
      const formData = new FormData();
      formData.append('resume', file);
      formData.append('label', label);
      const response = await nurseService.uploadResume(formData);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to upload resume' };
    }
  },

  deleteResume: async (resumeId) => {
    try {
      const response = await nurseService.deleteResume(resumeId);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to delete resume' };
    }
  },

  // Applications
  getApplications: async (params) => {
    try {
      const response = await nurseService.getApplications(params);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch applications' };
    }
  },

  getSavedJobs: async () => {
    try {
      const response = await nurseService.getSavedJobs();
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch saved jobs' };
    }
  },

  saveJob: async (jobId) => {
    try {
      const response = await nurseService.saveJob(jobId);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to save job' };
    }
  },

  getDashboard: async () => {
    try {
      const response = await nurseService.getDashboard();
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch dashboard' };
    }
  },
};

export default nurseController;

