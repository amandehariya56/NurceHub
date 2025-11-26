/**
 * Nurse Saga
 * Handles nurse-related side effects
 */
import { takeLatest, put, call } from 'redux-saga/effects';
import nurseController from '../../../controllers/nurse.controller';
import {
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
  fetchResumesRequest,
  fetchResumesSuccess,
  fetchResumesFailure,
  uploadResumeRequest,
  uploadResumeSuccess,
  uploadResumeFailure,
  deleteResumeRequest,
  deleteResumeSuccess,
  deleteResumeFailure,
  fetchApplicationsRequest,
  fetchApplicationsSuccess,
  fetchApplicationsFailure,
  fetchSavedJobsRequest,
  fetchSavedJobsSuccess,
  fetchSavedJobsFailure,
  saveJobRequest,
  saveJobSuccess,
  saveJobFailure,
  fetchDashboardRequest,
  fetchDashboardSuccess,
  fetchDashboardFailure,
} from './nurse.slice';
import { showSnackbar } from '../../common/store/ui.slice';

// Profile saga workers
function* fetchProfileSaga() {
  try {
    const result = yield call(nurseController.getProfile);
    if (result.success) {
      yield put(fetchProfileSuccess(result.data));
    } else {
      yield put(fetchProfileFailure(result.error));
    }
  } catch (error) {
    yield put(fetchProfileFailure(error.message));
  }
}

function* updateGeneralInfoSaga(action) {
  try {
    const result = yield call(nurseController.updateGeneralInfo, action.payload);
    if (result.success) {
      yield put(updateGeneralInfoSuccess(result.data));
      yield put(showSnackbar({ message: 'Profile updated successfully!', severity: 'success' }));
    } else {
      yield put(updateGeneralInfoFailure(result.error));
      yield put(showSnackbar({ message: result.error, severity: 'error' }));
    }
  } catch (error) {
    yield put(updateGeneralInfoFailure(error.message));
    yield put(showSnackbar({ message: 'Failed to update profile', severity: 'error' }));
  }
}

function* updatePreferencesSaga(action) {
  try {
    const result = yield call(nurseController.updatePreferences, action.payload);
    if (result.success) {
      yield put(updatePreferencesSuccess(result.data));
      yield put(showSnackbar({ message: 'Preferences updated!', severity: 'success' }));
    } else {
      yield put(updatePreferencesFailure(result.error));
    }
  } catch (error) {
    yield put(updatePreferencesFailure(error.message));
  }
}

function* updateLicensesSaga(action) {
  try {
    const result = yield call(nurseController.updateLicenses, action.payload);
    if (result.success) {
      yield put(updateLicensesSuccess(result.data));
      yield put(showSnackbar({ message: 'Licenses updated!', severity: 'success' }));
    } else {
      yield put(updateLicensesFailure(result.error));
    }
  } catch (error) {
    yield put(updateLicensesFailure(error.message));
  }
}

function* updateSkillsSaga(action) {
  try {
    const result = yield call(nurseController.updateSkills, action.payload);
    if (result.success) {
      yield put(updateSkillsSuccess(result.data));
      yield put(showSnackbar({ message: 'Skills updated!', severity: 'success' }));
    } else {
      yield put(updateSkillsFailure(result.error));
    }
  } catch (error) {
    yield put(updateSkillsFailure(error.message));
  }
}

function* updateExperienceSaga(action) {
  try {
    const result = yield call(nurseController.updateExperience, action.payload);
    if (result.success) {
      yield put(updateExperienceSuccess(result.data));
      yield put(showSnackbar({ message: 'Experience updated!', severity: 'success' }));
    } else {
      yield put(updateExperienceFailure(result.error));
    }
  } catch (error) {
    yield put(updateExperienceFailure(error.message));
  }
}

function* updateAvailabilitySaga(action) {
  try {
    const result = yield call(nurseController.updateAvailability, action.payload);
    if (result.success) {
      yield put(updateAvailabilitySuccess(result.data));
      yield put(showSnackbar({ message: 'Availability updated!', severity: 'success' }));
    } else {
      yield put(updateAvailabilityFailure(result.error));
    }
  } catch (error) {
    yield put(updateAvailabilityFailure(error.message));
  }
}

function* updateCompensationSaga(action) {
  try {
    const result = yield call(nurseController.updateCompensation, action.payload);
    if (result.success) {
      yield put(updateCompensationSuccess(result.data));
      yield put(showSnackbar({ message: 'Compensation updated!', severity: 'success' }));
    } else {
      yield put(updateCompensationFailure(result.error));
    }
  } catch (error) {
    yield put(updateCompensationFailure(error.message));
  }
}

function* updateTravelSaga(action) {
  try {
    const result = yield call(nurseController.updateTravel, action.payload);
    if (result.success) {
      yield put(updateTravelSuccess(result.data));
      yield put(showSnackbar({ message: 'Travel preferences updated!', severity: 'success' }));
    } else {
      yield put(updateTravelFailure(result.error));
    }
  } catch (error) {
    yield put(updateTravelFailure(error.message));
  }
}

// Resume sagas
function* fetchResumesSaga() {
  try {
    const result = yield call(nurseController.getResumes);
    if (result.success) {
      yield put(fetchResumesSuccess(result.data));
    } else {
      yield put(fetchResumesFailure(result.error));
    }
  } catch (error) {
    yield put(fetchResumesFailure(error.message));
  }
}

function* uploadResumeSaga(action) {
  try {
    const { file, label } = action.payload;
    const result = yield call(nurseController.uploadResume, file, label);
    if (result.success) {
      yield put(uploadResumeSuccess(result.data));
      yield put(showSnackbar({ message: 'Resume uploaded!', severity: 'success' }));
    } else {
      yield put(uploadResumeFailure(result.error));
      yield put(showSnackbar({ message: result.error, severity: 'error' }));
    }
  } catch (error) {
    yield put(uploadResumeFailure(error.message));
  }
}

function* deleteResumeSaga(action) {
  try {
    const result = yield call(nurseController.deleteResume, action.payload);
    if (result.success) {
      yield put(deleteResumeSuccess(action.payload));
      yield put(showSnackbar({ message: 'Resume deleted!', severity: 'success' }));
    } else {
      yield put(deleteResumeFailure(result.error));
    }
  } catch (error) {
    yield put(deleteResumeFailure(error.message));
  }
}

// Applications & Saved Jobs
function* fetchApplicationsSaga(action) {
  try {
    const result = yield call(nurseController.getApplications, action.payload);
    if (result.success) {
      yield put(fetchApplicationsSuccess(result.data));
    } else {
      yield put(fetchApplicationsFailure(result.error));
    }
  } catch (error) {
    yield put(fetchApplicationsFailure(error.message));
  }
}

function* fetchSavedJobsSaga() {
  try {
    const result = yield call(nurseController.getSavedJobs);
    if (result.success) {
      yield put(fetchSavedJobsSuccess(result.data));
    } else {
      yield put(fetchSavedJobsFailure(result.error));
    }
  } catch (error) {
    yield put(fetchSavedJobsFailure(error.message));
  }
}

function* saveJobSaga(action) {
  try {
    const result = yield call(nurseController.saveJob, action.payload);
    if (result.success) {
      yield put(saveJobSuccess(result.data));
      yield put(showSnackbar({ message: 'Job saved!', severity: 'success' }));
    } else {
      yield put(saveJobFailure(result.error));
    }
  } catch (error) {
    yield put(saveJobFailure(error.message));
  }
}

function* fetchDashboardSaga() {
  try {
    const result = yield call(nurseController.getDashboard);
    if (result.success) {
      yield put(fetchDashboardSuccess(result.data));
    } else {
      yield put(fetchDashboardFailure(result.error));
    }
  } catch (error) {
    yield put(fetchDashboardFailure(error.message));
  }
}

// Watcher saga
export default function* nurseSaga() {
  yield takeLatest(fetchProfileRequest.type, fetchProfileSaga);
  yield takeLatest(updateGeneralInfoRequest.type, updateGeneralInfoSaga);
  yield takeLatest(updatePreferencesRequest.type, updatePreferencesSaga);
  yield takeLatest(updateLicensesRequest.type, updateLicensesSaga);
  yield takeLatest(updateSkillsRequest.type, updateSkillsSaga);
  yield takeLatest(updateExperienceRequest.type, updateExperienceSaga);
  yield takeLatest(updateAvailabilityRequest.type, updateAvailabilitySaga);
  yield takeLatest(updateCompensationRequest.type, updateCompensationSaga);
  yield takeLatest(updateTravelRequest.type, updateTravelSaga);
  yield takeLatest(fetchResumesRequest.type, fetchResumesSaga);
  yield takeLatest(uploadResumeRequest.type, uploadResumeSaga);
  yield takeLatest(deleteResumeRequest.type, deleteResumeSaga);
  yield takeLatest(fetchApplicationsRequest.type, fetchApplicationsSaga);
  yield takeLatest(fetchSavedJobsRequest.type, fetchSavedJobsSaga);
  yield takeLatest(saveJobRequest.type, saveJobSaga);
  yield takeLatest(fetchDashboardRequest.type, fetchDashboardSaga);
}

