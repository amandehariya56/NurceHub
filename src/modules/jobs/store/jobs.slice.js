/**
 * Jobs Redux Slice
 * Manages public job listings and application state
 */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Job listings
  jobs: [],
  recommendedJobs: [],
  currentJob: null,
  
  // Filters
  filters: {
    keyword: '',
    location: '',
    specialty: '',
    shiftType: '',
    contractType: '',
    salaryMin: null,
    salaryMax: null,
    workMode: [],
    hospitalType: '',
    experience: '',
  },
  filterOptions: {
    specialties: [],
    locations: [],
    shiftTypes: [],
    contractTypes: [],
  },
  
  // Pagination
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    hasMore: true,
  },
  
  // Application state
  applyingJobId: null,
  applicationSuccess: false,
  
  // Loading states
  loading: false,
  detailsLoading: false,
  applying: false,
  
  // Error
  error: null,
};

const jobsSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    // Fetch jobs
    fetchJobsRequest: (state, action) => {
      state.loading = true;
      state.error = null;
    },
    fetchJobsSuccess: (state, action) => {
      state.loading = false;
      state.jobs = action.payload.jobs || action.payload;
      state.pagination = action.payload.pagination || state.pagination;
    },
    fetchJobsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Fetch recommended jobs
    fetchRecommendedRequest: (state) => {
      state.loading = true;
    },
    fetchRecommendedSuccess: (state, action) => {
      state.loading = false;
      state.recommendedJobs = action.payload;
    },
    fetchRecommendedFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Fetch job details
    fetchJobDetailsRequest: (state) => {
      state.detailsLoading = true;
    },
    fetchJobDetailsSuccess: (state, action) => {
      state.detailsLoading = false;
      state.currentJob = action.payload;
    },
    fetchJobDetailsFailure: (state, action) => {
      state.detailsLoading = false;
      state.error = action.payload;
    },

    // Apply for job
    applyJobRequest: (state, action) => {
      state.applying = true;
      state.applyingJobId = action.payload.jobId;
      state.applicationSuccess = false;
    },
    applyJobSuccess: (state) => {
      state.applying = false;
      state.applicationSuccess = true;
      state.applyingJobId = null;
    },
    applyJobFailure: (state, action) => {
      state.applying = false;
      state.error = action.payload;
      state.applyingJobId = null;
    },

    // Filter options
    fetchFilterOptionsRequest: (state) => {
      state.loading = true;
    },
    fetchFilterOptionsSuccess: (state, action) => {
      state.loading = false;
      state.filterOptions = action.payload;
    },
    fetchFilterOptionsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Update filters
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      state.pagination.page = 1; // Reset to first page when filters change
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
      state.pagination.page = 1;
    },

    // Pagination
    setPage: (state, action) => {
      state.pagination.page = action.payload;
    },

    // Clear states
    clearCurrentJob: (state) => {
      state.currentJob = null;
    },
    clearApplicationSuccess: (state) => {
      state.applicationSuccess = false;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  fetchJobsRequest,
  fetchJobsSuccess,
  fetchJobsFailure,
  fetchRecommendedRequest,
  fetchRecommendedSuccess,
  fetchRecommendedFailure,
  fetchJobDetailsRequest,
  fetchJobDetailsSuccess,
  fetchJobDetailsFailure,
  applyJobRequest,
  applyJobSuccess,
  applyJobFailure,
  fetchFilterOptionsRequest,
  fetchFilterOptionsSuccess,
  fetchFilterOptionsFailure,
  setFilters,
  resetFilters,
  setPage,
  clearCurrentJob,
  clearApplicationSuccess,
  clearError,
} = jobsSlice.actions;

// Selectors
export const selectJobs = (state) => state.jobs.jobs;
export const selectRecommendedJobs = (state) => state.jobs.recommendedJobs;
export const selectCurrentJob = (state) => state.jobs.currentJob;
export const selectJobsFilters = (state) => state.jobs.filters;
export const selectJobsLoading = (state) => state.jobs.loading;
export const selectApplying = (state) => state.jobs.applying;
export const selectApplicationSuccess = (state) => state.jobs.applicationSuccess;

export default jobsSlice.reducer;

