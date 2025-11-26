/**
 * Auth Saga
 * Handles authentication side effects using Redux-Saga
 */
import { takeLatest, put, call } from 'redux-saga/effects';
import authController from '../../../controllers/auth.controller';
import {
  loginRequest,
  loginSuccess,
  loginFailure,
  registerRequest,
  registerSuccess,
  registerFailure,
  sendOTPRequest,
  sendOTPSuccess,
  sendOTPFailure,
  verifyOTPRequest,
  verifyOTPSuccess,
  verifyOTPFailure,
  logoutRequest,
  logoutSuccess,
  getCurrentUserRequest,
  getCurrentUserSuccess,
  getCurrentUserFailure,
} from './auth.slice';
import { showSnackbar } from '../../common/store/ui.slice';

/**
 * Login saga worker
 */
function* loginSaga(action) {
  try {
    const result = yield call(authController.login, action.payload);
    
    if (result.success) {
      yield put(loginSuccess(result.data));
      yield put(showSnackbar({ message: 'Login successful!', severity: 'success' }));
    } else {
      yield put(loginFailure(result.error));
      yield put(showSnackbar({ message: result.error, severity: 'error' }));
    }
  } catch (error) {
    yield put(loginFailure(error.message));
    yield put(showSnackbar({ message: 'Login failed', severity: 'error' }));
  }
}

/**
 * Register nurse saga worker
 */
function* registerNurseSaga(action) {
  try {
    const result = yield call(authController.registerNurse, action.payload);
    
    if (result.success) {
      yield put(registerSuccess({ ...result.data, email: action.payload.email }));
      yield put(showSnackbar({ message: 'Registration successful! Please verify your email.', severity: 'success' }));
    } else {
      yield put(registerFailure(result.error));
      yield put(showSnackbar({ message: result.error, severity: 'error' }));
    }
  } catch (error) {
    yield put(registerFailure(error.message));
    yield put(showSnackbar({ message: 'Registration failed', severity: 'error' }));
  }
}

/**
 * Register recruiter saga worker
 */
function* registerRecruiterSaga(action) {
  try {
    const result = yield call(authController.registerRecruiter, action.payload);
    
    if (result.success) {
      yield put(registerSuccess({ ...result.data, email: action.payload.email }));
      yield put(showSnackbar({ message: 'Registration successful! Please verify your email.', severity: 'success' }));
    } else {
      yield put(registerFailure(result.error));
      yield put(showSnackbar({ message: result.error, severity: 'error' }));
    }
  } catch (error) {
    yield put(registerFailure(error.message));
    yield put(showSnackbar({ message: 'Registration failed', severity: 'error' }));
  }
}

/**
 * Send OTP saga worker
 */
function* sendOTPSaga(action) {
  try {
    const result = yield call(authController.sendOTP, action.payload);
    
    if (result.success) {
      yield put(sendOTPSuccess({ email: action.payload.email }));
      yield put(showSnackbar({ message: 'OTP sent successfully!', severity: 'success' }));
    } else {
      yield put(sendOTPFailure(result.error));
      yield put(showSnackbar({ message: result.error, severity: 'error' }));
    }
  } catch (error) {
    yield put(sendOTPFailure(error.message));
    yield put(showSnackbar({ message: 'Failed to send OTP', severity: 'error' }));
  }
}

/**
 * Verify OTP saga worker
 */
function* verifyOTPSaga(action) {
  try {
    const result = yield call(authController.verifyOTP, action.payload);
    
    if (result.success) {
      yield put(verifyOTPSuccess(result.data));
      yield put(showSnackbar({ message: 'Verification successful!', severity: 'success' }));
    } else {
      yield put(verifyOTPFailure(result.error));
      yield put(showSnackbar({ message: result.error, severity: 'error' }));
    }
  } catch (error) {
    yield put(verifyOTPFailure(error.message));
    yield put(showSnackbar({ message: 'Verification failed', severity: 'error' }));
  }
}

/**
 * Logout saga worker
 */
function* logoutSaga() {
  try {
    yield call(authController.logout);
    yield put(logoutSuccess());
    yield put(showSnackbar({ message: 'Logged out successfully', severity: 'success' }));
  } catch (error) {
    // Even if API fails, logout locally
    yield put(logoutSuccess());
  }
}

/**
 * Get current user saga worker
 */
function* getCurrentUserSaga() {
  try {
    const result = yield call(authController.getCurrentUser);
    
    if (result.success) {
      yield put(getCurrentUserSuccess(result.data.user || result.data));
    } else {
      yield put(getCurrentUserFailure(result.error));
    }
  } catch (error) {
    yield put(getCurrentUserFailure(error.message));
  }
}

/**
 * Auth saga watcher
 */
export default function* authSaga() {
  yield takeLatest(loginRequest.type, loginSaga);
  yield takeLatest(registerRequest.type, function* (action) {
    if (action.payload.role === 'recruiter') {
      yield* registerRecruiterSaga(action);
    } else {
      yield* registerNurseSaga(action);
    }
  });
  yield takeLatest(sendOTPRequest.type, sendOTPSaga);
  yield takeLatest(verifyOTPRequest.type, verifyOTPSaga);
  yield takeLatest(logoutRequest.type, logoutSaga);
  yield takeLatest(getCurrentUserRequest.type, getCurrentUserSaga);
}

