/**
 * Root Saga
 * Combines all module sagas using the all effect
 */
import { all, fork } from 'redux-saga/effects';
import authSaga from '../modules/auth/store/auth.saga';
import nurseSaga from '../modules/nurse/store/nurse.saga';
import recruiterSaga from '../modules/recruiter/store/recruiter.saga';
import jobsSaga from '../modules/jobs/store/jobs.saga';
import messageSaga from '../modules/messaging/store/message.saga';
import notificationSaga from '../modules/common/store/notification.saga';

/**
 * Root saga that forks all module sagas
 * Using fork allows all sagas to run concurrently
 */
export default function* rootSaga() {
  yield all([
    fork(authSaga),
    fork(nurseSaga),
    fork(recruiterSaga),
    fork(jobsSaga),
    fork(messageSaga),
    fork(notificationSaga),
  ]);
}

