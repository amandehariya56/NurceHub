/**
 * Nurse Redux Slice
 * Manages nurse profile, applications, saved jobs, and dashboard state
 */
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Profile sections
  profile: {
    generalInfo: null,
    preferences: null,
    licenses: null,
    skills: null,
    experience: null,
    availability: null,
    compensation: null,
    travel: null,
    documents: null,
  },
  
  // Resumes
  resumes: [],
  selectedResumeId: null,
  
  // Applications
  applications: [],
  applicationsLoading: false,
  
  // Saved jobs
  savedJobs: [],
  savedJobsLoading: false,
  
  // Dashboard stats
  dashboard: null,
  
  // Loading states
  loading: false,
  profileLoading: false,
  resumeLoading: false,
  
  // Error
  error: null,
};

const nurseSlice = createSlice({
  name: 'nurse',
  initialState,
  reducers: {
    // Fetch profile
    fetchProfileRequest: (state) => {
      state.profileLoading = true;
      state.error = null;
    },
    fetchProfileSuccess: (state, action) => {
      state.profileLoading = false;
      state.profile = action.payload;
    },
    fetchProfileFailure: (state, action) => {
      state.profileLoading = false;
      state.error = action.payload;
    },

    // Update general info
    updateGeneralInfoRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    updateGeneralInfoSuccess: (state, action) => {
      state.loading = false;
      state.profile.generalInfo = action.payload;
    },
    updateGeneralInfoFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Update preferences
    updatePreferencesRequest: (state) => {
      state.loading = true;
    },
    updatePreferencesSuccess: (state, action) => {
      state.loading = false;
      state.profile.preferences = action.payload;
    },
    updatePreferencesFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Update licenses
    updateLicensesRequest: (state) => {
      state.loading = true;
    },
    updateLicensesSuccess: (state, action) => {
      state.loading = false;
      state.profile.licenses = action.payload;
    },
    updateLicensesFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Update skills
    updateSkillsRequest: (state) => {
      state.loading = true;
    },
    updateSkillsSuccess: (state, action) => {
      state.loading = false;
      state.profile.skills = action.payload;
    },
    updateSkillsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Update experience
    updateExperienceRequest: (state) => {
      state.loading = true;
    },
    updateExperienceSuccess: (state, action) => {
      state.loading = false;
      state.profile.experience = action.payload;
    },
    updateExperienceFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Update availability
    updateAvailabilityRequest: (state) => {
      state.loading = true;
    },
    updateAvailabilitySuccess: (state, action) => {
      state.loading = false;
      state.profile.availability = action.payload;
    },
    updateAvailabilityFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Update compensation
    updateCompensationRequest: (state) => {
      state.loading = true;
    },
    updateCompensationSuccess: (state, action) => {
      state.loading = false;
      state.profile.compensation = action.payload;
    },
    updateCompensationFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Update travel
    updateTravelRequest: (state) => {
      state.loading = true;
    },
    updateTravelSuccess: (state, action) => {
      state.loading = false;
      state.profile.travel = action.payload;
    },
    updateTravelFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Update documents
    updateDocumentsRequest: (state) => {
      state.loading = true;
    },
    updateDocumentsSuccess: (state, action) => {
      state.loading = false;
      state.profile.documents = action.payload;
    },
    updateDocumentsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Resume actions
    fetchResumesRequest: (state) => {
      state.resumeLoading = true;
    },
    fetchResumesSuccess: (state, action) => {
      state.resumeLoading = false;
      state.resumes = action.payload;
    },
    fetchResumesFailure: (state, action) => {
      state.resumeLoading = false;
      state.error = action.payload;
    },

    uploadResumeRequest: (state) => {
      state.resumeLoading = true;
    },
    uploadResumeSuccess: (state, action) => {
      state.resumeLoading = false;
      state.resumes.push(action.payload);
    },
    uploadResumeFailure: (state, action) => {
      state.resumeLoading = false;
      state.error = action.payload;
    },

    deleteResumeRequest: (state) => {
      state.resumeLoading = true;
    },
    deleteResumeSuccess: (state, action) => {
      state.resumeLoading = false;
      state.resumes = state.resumes.filter((r) => r.id !== action.payload);
    },
    deleteResumeFailure: (state, action) => {
      state.resumeLoading = false;
      state.error = action.payload;
    },

    setSelectedResume: (state, action) => {
      state.selectedResumeId = action.payload;
    },

    // Applications
    fetchApplicationsRequest: (state) => {
      state.applicationsLoading = true;
    },
    fetchApplicationsSuccess: (state, action) => {
      state.applicationsLoading = false;
      state.applications = action.payload;
    },
    fetchApplicationsFailure: (state, action) => {
      state.applicationsLoading = false;
      state.error = action.payload;
    },

    // Saved jobs
    fetchSavedJobsRequest: (state) => {
      state.savedJobsLoading = true;
    },
    fetchSavedJobsSuccess: (state, action) => {
      state.savedJobsLoading = false;
      state.savedJobs = action.payload;
    },
    fetchSavedJobsFailure: (state, action) => {
      state.savedJobsLoading = false;
      state.error = action.payload;
    },

    saveJobRequest: (state) => {
      state.loading = true;
    },
    saveJobSuccess: (state, action) => {
      state.loading = false;
      state.savedJobs.push(action.payload);
    },
    saveJobFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    unsaveJobRequest: (state) => {
      state.loading = true;
    },
    unsaveJobSuccess: (state, action) => {
      state.loading = false;
      state.savedJobs = state.savedJobs.filter((j) => j.id !== action.payload);
    },
    unsaveJobFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Dashboard
    fetchDashboardRequest: (state) => {
      state.loading = true;
    },
    fetchDashboardSuccess: (state, action) => {
      state.loading = false;
      state.dashboard = action.payload;
    },
    fetchDashboardFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },
  },
});

// Export all actions
export const {
  fetchProfileRequest,
  fetchProfileSuccess,
  fetchProfileFailure,
  updateGeneralInfoRequest,
  updateGeneralInfoSuccess,
  updateGeneralInfoFailure,
  updatePreferencesRequest,
  updatePreferencesSuccess,
  updatePreferencesFailure,
  updateLicensesRequest,
  updateLicensesSuccess,
  updateLicensesFailure,
  updateSkillsRequest,
  updateSkillsSuccess,
  updateSkillsFailure,
  updateExperienceRequest,
  updateExperienceSuccess,
  updateExperienceFailure,
  updateAvailabilityRequest,
  updateAvailabilitySuccess,
  updateAvailabilityFailure,
  updateCompensationRequest,
  updateCompensationSuccess,
  updateCompensationFailure,
  updateTravelRequest,
  updateTravelSuccess,
  updateTravelFailure,
  updateDocumentsRequest,
  updateDocumentsSuccess,
  updateDocumentsFailure,
  fetchResumesRequest,
  fetchResumesSuccess,
  fetchResumesFailure,
  uploadResumeRequest,
  uploadResumeSuccess,
  uploadResumeFailure,
  deleteResumeRequest,
  deleteResumeSuccess,
  deleteResumeFailure,
  setSelectedResume,
  fetchApplicationsRequest,
  fetchApplicationsSuccess,
  fetchApplicationsFailure,
  fetchSavedJobsRequest,
  fetchSavedJobsSuccess,
  fetchSavedJobsFailure,
  saveJobRequest,
  saveJobSuccess,
  saveJobFailure,
  unsaveJobRequest,
  unsaveJobSuccess,
  unsaveJobFailure,
  fetchDashboardRequest,
  fetchDashboardSuccess,
  fetchDashboardFailure,
  clearError,
} = nurseSlice.actions;

// Selectors
export const selectNurseProfile = (state) => state.nurse.profile;
export const selectProfile = (state) => state.nurse.profile;
export const selectProfileLoading = (state) => state.nurse.profileLoading;
export const selectNurseResumes = (state) => state.nurse.resumes;
export const selectResumes = (state) => state.nurse.resumes;
export const selectResumesLoading = (state) => state.nurse.resumeLoading;
export const selectDocuments = (state) => state.nurse.profile?.documents || [];
export const selectDocumentsLoading = (state) => state.nurse.loading;
export const selectUploadProgress = (state) => state.nurse.uploadProgress || 0;
export const selectNurseApplications = (state) => state.nurse.applications;
export const selectNurseSavedJobs = (state) => state.nurse.savedJobs;
export const selectNurseLoading = (state) => state.nurse.loading;
export const selectNurseError = (state) => state.nurse.error;

// Action aliases for profile updates
export const updateProfileRequest = (payload) => {
  const { section, data } = payload;
  const actionMap = {
    generalInfo: 'nurse/updateGeneralInfoRequest',
    preferences: 'nurse/updatePreferencesRequest',
    licenses: 'nurse/updateLicensesRequest',
    skills: 'nurse/updateSkillsRequest',
    experience: 'nurse/updateExperienceRequest',
    availability: 'nurse/updateAvailabilityRequest',
    compensation: 'nurse/updateCompensationRequest',
    travel: 'nurse/updateTravelRequest',
    documents: 'nurse/updateDocumentsRequest',
  };
  return { type: actionMap[section] || 'nurse/updateGeneralInfoRequest', payload: data };
};

export const fetchDocumentsRequest = () => ({ type: 'nurse/fetchProfileRequest' });
export const uploadDocumentRequest = (payload) => ({ type: 'nurse/uploadDocumentRequest', payload });
export const deleteDocumentRequest = (payload) => ({ type: 'nurse/deleteDocumentRequest', payload });
export const setPrimaryResumeRequest = (payload) => ({ type: 'nurse/setPrimaryResumeRequest', payload });

export default nurseSlice.reducer;

