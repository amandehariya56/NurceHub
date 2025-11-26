/**
 * Recruiter Redux Slice
 * Manages recruiter profile, organization, jobs, and applicants state
 */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  profile: null,
  organization: null,
  
  // Jobs management
  jobs: [],
  currentJob: null,
  jobsLoading: false,
  
  // Applicants
  applicants: [],
  currentApplicant: null,
  applicantsLoading: false,
  
  // Billing
  billingHistory: [],
  subscriptionPlans: [],
  currentSubscription: null,
  
  // Dashboard
  dashboard: null,
  
  // Loading states
  loading: false,
  
  // Error
  error: null,
};

const recruiterSlice = createSlice({
  name: 'recruiter',
  initialState,
  reducers: {
    // Profile
    fetchProfileRequest: (state) => { state.loading = true; },
    fetchProfileSuccess: (state, action) => {
      state.loading = false;
      state.profile = action.payload;
    },
    fetchProfileFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Organization
    fetchOrganizationRequest: (state) => { state.loading = true; },
    fetchOrganizationSuccess: (state, action) => {
      state.loading = false;
      state.organization = action.payload;
    },
    fetchOrganizationFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    updateOrganizationRequest: (state) => { state.loading = true; },
    updateOrganizationSuccess: (state, action) => {
      state.loading = false;
      state.organization = action.payload;
    },
    updateOrganizationFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Jobs
    fetchJobsRequest: (state) => { state.jobsLoading = true; },
    fetchJobsSuccess: (state, action) => {
      state.jobsLoading = false;
      state.jobs = action.payload;
    },
    fetchJobsFailure: (state, action) => {
      state.jobsLoading = false;
      state.error = action.payload;
    },

    fetchJobRequest: (state) => { state.loading = true; },
    fetchJobSuccess: (state, action) => {
      state.loading = false;
      state.currentJob = action.payload;
    },
    fetchJobFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    createJobRequest: (state) => { state.loading = true; },
    createJobSuccess: (state, action) => {
      state.loading = false;
      state.jobs.unshift(action.payload);
      state.currentJob = action.payload;
    },
    createJobFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    updateJobRequest: (state) => { state.loading = true; },
    updateJobSuccess: (state, action) => {
      state.loading = false;
      const index = state.jobs.findIndex(j => j.id === action.payload.id);
      if (index !== -1) state.jobs[index] = action.payload;
      state.currentJob = action.payload;
    },
    updateJobFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    submitJobRequest: (state) => { state.loading = true; },
    submitJobSuccess: (state, action) => {
      state.loading = false;
      const index = state.jobs.findIndex(j => j.id === action.payload.id);
      if (index !== -1) state.jobs[index] = action.payload;
    },
    submitJobFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    publishJobRequest: (state) => { state.loading = true; },
    publishJobSuccess: (state, action) => {
      state.loading = false;
      const index = state.jobs.findIndex(j => j.id === action.payload.id);
      if (index !== -1) state.jobs[index] = action.payload;
    },
    publishJobFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    deleteJobRequest: (state) => { state.loading = true; },
    deleteJobSuccess: (state, action) => {
      state.loading = false;
      state.jobs = state.jobs.filter(j => j.id !== action.payload);
    },
    deleteJobFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Applicants
    fetchApplicantsRequest: (state) => { state.applicantsLoading = true; },
    fetchApplicantsSuccess: (state, action) => {
      state.applicantsLoading = false;
      state.applicants = action.payload;
    },
    fetchApplicantsFailure: (state, action) => {
      state.applicantsLoading = false;
      state.error = action.payload;
    },

    fetchApplicantRequest: (state) => { state.loading = true; },
    fetchApplicantSuccess: (state, action) => {
      state.loading = false;
      state.currentApplicant = action.payload;
    },
    fetchApplicantFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    updateApplicantStatusRequest: (state) => { state.loading = true; },
    updateApplicantStatusSuccess: (state, action) => {
      state.loading = false;
      const index = state.applicants.findIndex(a => a.id === action.payload.id);
      if (index !== -1) state.applicants[index] = action.payload;
    },
    updateApplicantStatusFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Billing
    fetchBillingRequest: (state) => { state.loading = true; },
    fetchBillingSuccess: (state, action) => {
      state.loading = false;
      state.billingHistory = action.payload;
    },
    fetchBillingFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Dashboard
    fetchDashboardRequest: (state) => { state.loading = true; },
    fetchDashboardSuccess: (state, action) => {
      state.loading = false;
      state.dashboard = action.payload;
    },
    fetchDashboardFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    clearError: (state) => { state.error = null; },
    clearCurrentJob: (state) => { state.currentJob = null; },
    clearCurrentApplicant: (state) => { state.currentApplicant = null; },
  },
});

export const {
  fetchProfileRequest, fetchProfileSuccess, fetchProfileFailure,
  fetchOrganizationRequest, fetchOrganizationSuccess, fetchOrganizationFailure,
  updateOrganizationRequest, updateOrganizationSuccess, updateOrganizationFailure,
  fetchJobsRequest, fetchJobsSuccess, fetchJobsFailure,
  fetchJobRequest, fetchJobSuccess, fetchJobFailure,
  createJobRequest, createJobSuccess, createJobFailure,
  updateJobRequest, updateJobSuccess, updateJobFailure,
  submitJobRequest, submitJobSuccess, submitJobFailure,
  publishJobRequest, publishJobSuccess, publishJobFailure,
  deleteJobRequest, deleteJobSuccess, deleteJobFailure,
  fetchApplicantsRequest, fetchApplicantsSuccess, fetchApplicantsFailure,
  fetchApplicantRequest, fetchApplicantSuccess, fetchApplicantFailure,
  updateApplicantStatusRequest, updateApplicantStatusSuccess, updateApplicantStatusFailure,
  fetchBillingRequest, fetchBillingSuccess, fetchBillingFailure,
  fetchDashboardRequest, fetchDashboardSuccess, fetchDashboardFailure,
  clearError, clearCurrentJob, clearCurrentApplicant,
} = recruiterSlice.actions;

// Selectors
export const selectRecruiterProfile = (state) => state.recruiter.profile;
export const selectOrganization = (state) => state.recruiter.organization;
export const selectOrganizationLoading = (state) => state.recruiter.loading;
export const selectRecruiterJobs = (state) => state.recruiter.jobs;
export const selectMyJobs = (state) => state.recruiter.jobs;
export const selectCurrentJob = (state) => state.recruiter.currentJob;
export const selectJobsLoading = (state) => state.recruiter.jobsLoading;
export const selectApplicants = (state) => state.recruiter.applicants;
export const selectApplicantsLoading = (state) => state.recruiter.applicantsLoading;
export const selectRecruiterLoading = (state) => state.recruiter.loading;
export const selectRecruiterDashboard = (state) => state.recruiter.dashboard;

// Aliases for component imports
export const fetchMyJobsRequest = fetchJobsRequest;
export const fetchJobApplicantsRequest = fetchApplicantsRequest;
export const uploadLogoRequest = (payload) => ({ type: 'recruiter/uploadLogoRequest', payload });

export default recruiterSlice.reducer;

