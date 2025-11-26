/**
 * Recruiter Saga
 * Handles recruiter-related side effects
 */
import { takeLatest, put, call } from 'redux-saga/effects';
import recruiterController from '../../../controllers/recruiter.controller';
import {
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
} from './recruiter.slice';
import { showSnackbar } from '../../common/store/ui.slice';

function* fetchProfileSaga() {
  try {
    const result = yield call(recruiterController.getProfile);
    if (result.success) yield put(fetchProfileSuccess(result.data));
    else yield put(fetchProfileFailure(result.error));
  } catch (error) {
    yield put(fetchProfileFailure(error.message));
  }
}

function* fetchOrganizationSaga() {
  try {
    const result = yield call(recruiterController.getOrganization);
    if (result.success) yield put(fetchOrganizationSuccess(result.data));
    else yield put(fetchOrganizationFailure(result.error));
  } catch (error) {
    yield put(fetchOrganizationFailure(error.message));
  }
}

function* updateOrganizationSaga(action) {
  try {
    const result = yield call(recruiterController.updateOrganization, action.payload);
    if (result.success) {
      yield put(updateOrganizationSuccess(result.data));
      yield put(showSnackbar({ message: 'Organization updated!', severity: 'success' }));
    } else {
      yield put(updateOrganizationFailure(result.error));
      yield put(showSnackbar({ message: result.error, severity: 'error' }));
    }
  } catch (error) {
    yield put(updateOrganizationFailure(error.message));
  }
}

function* fetchJobsSaga(action) {
  try {
    const result = yield call(recruiterController.getJobs, action.payload);
    if (result.success) yield put(fetchJobsSuccess(result.data));
    else yield put(fetchJobsFailure(result.error));
  } catch (error) {
    yield put(fetchJobsFailure(error.message));
  }
}

function* fetchJobSaga(action) {
  try {
    const result = yield call(recruiterController.getJob, action.payload);
    if (result.success) yield put(fetchJobSuccess(result.data));
    else yield put(fetchJobFailure(result.error));
  } catch (error) {
    yield put(fetchJobFailure(error.message));
  }
}

function* createJobSaga(action) {
  try {
    const result = yield call(recruiterController.createJob, action.payload);
    if (result.success) {
      yield put(createJobSuccess(result.data));
      yield put(showSnackbar({ message: 'Job created!', severity: 'success' }));
    } else {
      yield put(createJobFailure(result.error));
      yield put(showSnackbar({ message: result.error, severity: 'error' }));
    }
  } catch (error) {
    yield put(createJobFailure(error.message));
  }
}

function* updateJobSaga(action) {
  try {
    const { jobId, data } = action.payload;
    const result = yield call(recruiterController.updateJob, jobId, data);
    if (result.success) {
      yield put(updateJobSuccess(result.data));
      yield put(showSnackbar({ message: 'Job updated!', severity: 'success' }));
    } else {
      yield put(updateJobFailure(result.error));
    }
  } catch (error) {
    yield put(updateJobFailure(error.message));
  }
}

function* submitJobSaga(action) {
  try {
    const result = yield call(recruiterController.submitForModeration, action.payload);
    if (result.success) {
      yield put(submitJobSuccess(result.data));
      yield put(showSnackbar({ message: 'Job submitted for review!', severity: 'success' }));
    } else {
      yield put(submitJobFailure(result.error));
    }
  } catch (error) {
    yield put(submitJobFailure(error.message));
  }
}

function* publishJobSaga(action) {
  try {
    const result = yield call(recruiterController.publishJob, action.payload);
    if (result.success) {
      yield put(publishJobSuccess(result.data));
      yield put(showSnackbar({ message: 'Job published!', severity: 'success' }));
    } else {
      yield put(publishJobFailure(result.error));
    }
  } catch (error) {
    yield put(publishJobFailure(error.message));
  }
}

function* deleteJobSaga(action) {
  try {
    const result = yield call(recruiterController.deleteJob, action.payload);
    if (result.success) {
      yield put(deleteJobSuccess(action.payload));
      yield put(showSnackbar({ message: 'Job deleted!', severity: 'success' }));
    } else {
      yield put(deleteJobFailure(result.error));
    }
  } catch (error) {
    yield put(deleteJobFailure(error.message));
  }
}

function* fetchApplicantsSaga(action) {
  try {
    const result = yield call(recruiterController.getJobApplicants, action.payload.jobId, action.payload.params);
    if (result.success) yield put(fetchApplicantsSuccess(result.data));
    else yield put(fetchApplicantsFailure(result.error));
  } catch (error) {
    yield put(fetchApplicantsFailure(error.message));
  }
}

function* fetchApplicantSaga(action) {
  try {
    const result = yield call(recruiterController.getApplicantDetails, action.payload);
    if (result.success) yield put(fetchApplicantSuccess(result.data));
    else yield put(fetchApplicantFailure(result.error));
  } catch (error) {
    yield put(fetchApplicantFailure(error.message));
  }
}

function* updateApplicantStatusSaga(action) {
  try {
    const { applicantId, status } = action.payload;
    const result = yield call(recruiterController.updateApplicantStatus, applicantId, status);
    if (result.success) {
      yield put(updateApplicantStatusSuccess(result.data));
      yield put(showSnackbar({ message: `Applicant ${status}!`, severity: 'success' }));
    } else {
      yield put(updateApplicantStatusFailure(result.error));
    }
  } catch (error) {
    yield put(updateApplicantStatusFailure(error.message));
  }
}

function* fetchBillingSaga() {
  try {
    const result = yield call(recruiterController.getBillingHistory);
    if (result.success) yield put(fetchBillingSuccess(result.data));
    else yield put(fetchBillingFailure(result.error));
  } catch (error) {
    yield put(fetchBillingFailure(error.message));
  }
}

function* fetchDashboardSaga() {
  try {
    const result = yield call(recruiterController.getDashboard);
    if (result.success) yield put(fetchDashboardSuccess(result.data));
    else yield put(fetchDashboardFailure(result.error));
  } catch (error) {
    yield put(fetchDashboardFailure(error.message));
  }
}

export default function* recruiterSaga() {
  yield takeLatest(fetchProfileRequest.type, fetchProfileSaga);
  yield takeLatest(fetchOrganizationRequest.type, fetchOrganizationSaga);
  yield takeLatest(updateOrganizationRequest.type, updateOrganizationSaga);
  yield takeLatest(fetchJobsRequest.type, fetchJobsSaga);
  yield takeLatest(fetchJobRequest.type, fetchJobSaga);
  yield takeLatest(createJobRequest.type, createJobSaga);
  yield takeLatest(updateJobRequest.type, updateJobSaga);
  yield takeLatest(submitJobRequest.type, submitJobSaga);
  yield takeLatest(publishJobRequest.type, publishJobSaga);
  yield takeLatest(deleteJobRequest.type, deleteJobSaga);
  yield takeLatest(fetchApplicantsRequest.type, fetchApplicantsSaga);
  yield takeLatest(fetchApplicantRequest.type, fetchApplicantSaga);
  yield takeLatest(updateApplicantStatusRequest.type, updateApplicantStatusSaga);
  yield takeLatest(fetchBillingRequest.type, fetchBillingSaga);
  yield takeLatest(fetchDashboardRequest.type, fetchDashboardSaga);
}

