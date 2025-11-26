/**
 * Recruiter Controller
 * Provides abstraction layer between sagas and recruiter service
 */
import recruiterService from '../services/recruiter.service';

const recruiterController = {
  // Profile & Organization
  getProfile: async () => {
    try {
      const response = await recruiterService.getProfile();
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch profile' };
    }
  },

  updateProfile: async (data) => {
    try {
      const response = await recruiterService.updateProfile(data);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to update profile' };
    }
  },

  getOrganization: async () => {
    try {
      const response = await recruiterService.getOrganization();
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch organization' };
    }
  },

  updateOrganization: async (data) => {
    try {
      const response = await recruiterService.updateOrganization(data);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to update organization' };
    }
  },

  // Job Management
  getJobs: async (params) => {
    try {
      const response = await recruiterService.getJobs(params);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch jobs' };
    }
  },

  getJob: async (jobId) => {
    try {
      const response = await recruiterService.getJob(jobId);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch job' };
    }
  },

  createJob: async (data) => {
    try {
      const response = await recruiterService.createJob(data);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to create job' };
    }
  },

  updateJob: async (jobId, data) => {
    try {
      const response = await recruiterService.updateJob(jobId, data);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to update job' };
    }
  },

  submitForModeration: async (jobId) => {
    try {
      const response = await recruiterService.submitForModeration(jobId);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to submit job' };
    }
  },

  publishJob: async (jobId) => {
    try {
      const response = await recruiterService.publishJob(jobId);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to publish job' };
    }
  },

  unpublishJob: async (jobId) => {
    try {
      const response = await recruiterService.unpublishJob(jobId);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to unpublish job' };
    }
  },

  deleteJob: async (jobId) => {
    try {
      const response = await recruiterService.deleteJob(jobId);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to delete job' };
    }
  },

  // Applicant Management
  getJobApplicants: async (jobId, params) => {
    try {
      const response = await recruiterService.getJobApplicants(jobId, params);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch applicants' };
    }
  },

  getApplicantDetails: async (applicantId) => {
    try {
      const response = await recruiterService.getApplicantDetails(applicantId);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch applicant' };
    }
  },

  updateApplicantStatus: async (applicantId, status) => {
    try {
      const response = await recruiterService.updateApplicantStatus(applicantId, status);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to update applicant status' };
    }
  },

  addApplicantNote: async (applicantId, note) => {
    try {
      const response = await recruiterService.addApplicantNote(applicantId, note);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to add note' };
    }
  },

  // Billing
  getBillingHistory: async () => {
    try {
      const response = await recruiterService.getBillingHistory();
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch billing history' };
    }
  },

  createPaymentIntent: async (jobId) => {
    try {
      const response = await recruiterService.createPaymentIntent(jobId);
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to create payment' };
    }
  },

  getDashboard: async () => {
    try {
      const response = await recruiterService.getDashboard();
      return { success: true, data: response };
    } catch (error) {
      return { success: false, error: error.message || 'Failed to fetch dashboard' };
    }
  },
};

export default recruiterController;

