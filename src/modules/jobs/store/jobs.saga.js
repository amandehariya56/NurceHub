/**
 * Jobs Saga
 * Handles job-related side effects
 */
import { takeLatest, put, call, select } from 'redux-saga/effects';
import jobsController from '../../../controllers/jobs.controller';
import {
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
  selectJobsFilters,
} from './jobs.slice';
import { showSnackbar } from '../../common/store/ui.slice';
import { setLastCoverLetter } from '../../../utils/storage';

/**
 * Fetch jobs with current filters
 */
function* fetchJobsSaga(action) {
  try {
    // Get current filters from state
    const filters = yield select(selectJobsFilters);
    const params = { ...filters, ...action.payload };
    
    const result = yield call(jobsController.getJobs, params);
    
    if (result.success) {
      yield put(fetchJobsSuccess(result.data));
    } else {
      yield put(fetchJobsFailure(result.error));
      yield put(showSnackbar({ message: result.error, severity: 'error' }));
    }
  } catch (error) {
    yield put(fetchJobsFailure(error.message));
    yield put(showSnackbar({ message: 'Error loading jobs', severity: 'error' }));
  }
}

/**
 * Fetch recommended jobs for nurse
 */
function* fetchRecommendedSaga() {
  try {
    const result = yield call(jobsController.getRecommendedJobs);
    
    if (result.success) {
      yield put(fetchRecommendedSuccess(result.data));
    } else {
      yield put(fetchRecommendedFailure(result.error));
    }
  } catch (error) {
    yield put(fetchRecommendedFailure(error.message));
  }
}

/**
 * Fetch single job details
 */
function* fetchJobDetailsSaga(action) {
  try {
    const result = yield call(jobsController.getJobDetails, action.payload);
    
    if (result.success) {
      yield put(fetchJobDetailsSuccess(result.data));
    } else {
      yield put(fetchJobDetailsFailure(result.error));
      yield put(showSnackbar({ message: 'Job not found', severity: 'error' }));
    }
  } catch (error) {
    yield put(fetchJobDetailsFailure(error.message));
  }
}

/**
 * Apply for a job
 */
function* applyJobSaga(action) {
  try {
    const { jobId, resumeId, coverLetter } = action.payload;
    
    const result = yield call(jobsController.applyForJob, {
      jobId,
      resumeId,
      coverLetter,
    });
    
    if (result.success) {
      yield put(applyJobSuccess());
      
      // Save cover letter for next application
      if (coverLetter) {
        setLastCoverLetter(coverLetter);
      }
      
      yield put(showSnackbar({ 
        message: 'Application submitted successfully!', 
        severity: 'success' 
      }));
    } else {
      yield put(applyJobFailure(result.error));
      yield put(showSnackbar({ message: result.error, severity: 'error' }));
    }
  } catch (error) {
    yield put(applyJobFailure(error.message));
    yield put(showSnackbar({ message: 'Failed to submit application', severity: 'error' }));
  }
}

/**
 * Fetch filter options (specialties, locations, etc.)
 */
function* fetchFilterOptionsSaga() {
  try {
    const result = yield call(jobsController.getFilterOptions);
    
    if (result.success) {
      yield put(fetchFilterOptionsSuccess(result.data));
    } else {
      yield put(fetchFilterOptionsFailure(result.error));
    }
  } catch (error) {
    yield put(fetchFilterOptionsFailure(error.message));
  }
}

/**
 * Jobs saga watcher
 */
export default function* jobsSaga() {
  yield takeLatest(fetchJobsRequest.type, fetchJobsSaga);
  yield takeLatest(fetchRecommendedRequest.type, fetchRecommendedSaga);
  yield takeLatest(fetchJobDetailsRequest.type, fetchJobDetailsSaga);
  yield takeLatest(applyJobRequest.type, applyJobSaga);
  yield takeLatest(fetchFilterOptionsRequest.type, fetchFilterOptionsSaga);
}

