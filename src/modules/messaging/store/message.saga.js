/**
 * Message Saga
 * Handles messaging side effects
 */
import { takeLatest, put, call } from 'redux-saga/effects';
import messagingController from '../../../controllers/messaging.controller';
import {
  fetchConversationsRequest,
  fetchConversationsSuccess,
  fetchConversationsFailure,
  fetchMessagesRequest,
  fetchMessagesSuccess,
  fetchMessagesFailure,
  sendMessageRequest,
  sendMessageSuccess,
  sendMessageFailure,
  startConversationRequest,
  startConversationSuccess,
  startConversationFailure,
  fetchUnreadCountRequest,
  fetchUnreadCountSuccess,
  fetchUnreadCountFailure,
  markAsReadRequest,
  markAsReadSuccess,
  markAsReadFailure,
} from './message.slice';
import { showSnackbar } from '../../common/store/ui.slice';

function* fetchConversationsSaga() {
  try {
    const result = yield call(messagingController.getConversations);
    if (result.success) {
      yield put(fetchConversationsSuccess(result.data));
    } else {
      yield put(fetchConversationsFailure(result.error));
    }
  } catch (error) {
    yield put(fetchConversationsFailure(error.message));
  }
}

function* fetchMessagesSaga(action) {
  try {
    const { conversationId, params } = action.payload;
    const result = yield call(messagingController.getMessages, conversationId, params);
    if (result.success) {
      yield put(fetchMessagesSuccess(result.data));
    } else {
      yield put(fetchMessagesFailure(result.error));
    }
  } catch (error) {
    yield put(fetchMessagesFailure(error.message));
  }
}

function* sendMessageSaga(action) {
  try {
    const result = yield call(messagingController.sendMessage, action.payload);
    if (result.success) {
      yield put(sendMessageSuccess(result.data));
    } else {
      yield put(sendMessageFailure(result.error));
      yield put(showSnackbar({ message: result.error, severity: 'error' }));
    }
  } catch (error) {
    yield put(sendMessageFailure(error.message));
  }
}

function* startConversationSaga(action) {
  try {
    const result = yield call(messagingController.startConversation, action.payload);
    if (result.success) {
      yield put(startConversationSuccess(result.data));
    } else {
      yield put(startConversationFailure(result.error));
      yield put(showSnackbar({ message: result.error, severity: 'error' }));
    }
  } catch (error) {
    yield put(startConversationFailure(error.message));
  }
}

function* fetchUnreadCountSaga() {
  try {
    const result = yield call(messagingController.getUnreadCount);
    if (result.success) {
      yield put(fetchUnreadCountSuccess(result.data.count || 0));
    } else {
      yield put(fetchUnreadCountFailure(result.error));
    }
  } catch (error) {
    yield put(fetchUnreadCountFailure(error.message));
  }
}

function* markAsReadSaga(action) {
  try {
    const result = yield call(messagingController.markAsRead, action.payload);
    if (result.success) {
      yield put(markAsReadSuccess(action.payload));
    } else {
      yield put(markAsReadFailure(result.error));
    }
  } catch (error) {
    yield put(markAsReadFailure(error.message));
  }
}

export default function* messageSaga() {
  yield takeLatest(fetchConversationsRequest.type, fetchConversationsSaga);
  yield takeLatest(fetchMessagesRequest.type, fetchMessagesSaga);
  yield takeLatest(sendMessageRequest.type, sendMessageSaga);
  yield takeLatest(startConversationRequest.type, startConversationSaga);
  yield takeLatest(fetchUnreadCountRequest.type, fetchUnreadCountSaga);
  yield takeLatest(markAsReadRequest.type, markAsReadSaga);
}

