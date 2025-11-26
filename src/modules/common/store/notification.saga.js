/**
 * Notification Saga
 * Handles notification side effects
 */
import { takeLatest, put, call } from 'redux-saga/effects';
import notificationController from '../../../controllers/notification.controller';
import {
  fetchNotificationsRequest,
  fetchNotificationsSuccess,
  fetchNotificationsFailure,
  markNotificationReadRequest,
  markNotificationReadSuccess,
  markNotificationReadFailure,
  markAllReadRequest,
  markAllReadSuccess,
  markAllReadFailure,
} from './notification.slice';

function* fetchNotificationsSaga() {
  try {
    const result = yield call(notificationController.getNotifications);
    if (result.success) {
      yield put(fetchNotificationsSuccess(result.data));
    } else {
      yield put(fetchNotificationsFailure(result.error));
    }
  } catch (error) {
    yield put(fetchNotificationsFailure(error.message));
  }
}

function* markNotificationReadSaga(action) {
  try {
    const result = yield call(notificationController.markAsRead, action.payload);
    if (result.success) {
      yield put(markNotificationReadSuccess(action.payload));
    } else {
      yield put(markNotificationReadFailure(result.error));
    }
  } catch (error) {
    yield put(markNotificationReadFailure(error.message));
  }
}

function* markAllReadSaga() {
  try {
    const result = yield call(notificationController.markAllAsRead);
    if (result.success) {
      yield put(markAllReadSuccess());
    } else {
      yield put(markAllReadFailure(result.error));
    }
  } catch (error) {
    yield put(markAllReadFailure(error.message));
  }
}

export default function* notificationSaga() {
  yield takeLatest(fetchNotificationsRequest.type, fetchNotificationsSaga);
  yield takeLatest(markNotificationReadRequest.type, markNotificationReadSaga);
  yield takeLatest(markAllReadRequest.type, markAllReadSaga);
}

