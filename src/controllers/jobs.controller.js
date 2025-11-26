/**
 * Jobs Controller
 * Provides abstraction layer between sagas and jobs service
 */
import jobsService from '../services/jobs.service';

const jobsController = {
  /**
   * Get jobs with filters
   */
  getJobs: async (params) => {
    try {
      const response = await jobsService.getJobs(params);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch jobs' };
    }
  },

  /**
   * Get recommended jobs
   */
  getRecommendedJobs: async () => {
    try {
      const response = await jobsService.getRecommendedJobs();
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch recommended jobs' };
    }
  },

  /**
   * Search jobs
   */
  searchJobs: async (params) => {
    try {
      const response = await jobsService.searchJobs(params);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to search jobs' };
    }
  },

  /**
   * Get job details
   */
  getJobDetails: async (jobId) => {
    try {
      const response = await jobsService.getJobDetails(jobId);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch job details' };
    }
  },

  /**
   * Apply for a job
   */
  applyForJob: async (data) => {
    try {
      const response = await jobsService.applyForJob(data);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to apply for job' };
    }
  },

  /**
   * Get filter options
   */
  getFilterOptions: async () => {
    try {
      const response = await jobsService.getFilterOptions();
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch filters' };
    }
  },

  /**
   * Withdraw application
   */
  withdrawApplication: async (applicationId) => {
    try {
      const response = await jobsService.withdrawApplication(applicationId);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to withdraw application' };
    }
  },
};

export default jobsController;

