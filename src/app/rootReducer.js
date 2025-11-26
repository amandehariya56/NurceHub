/**
 * Root Reducer
 * Combines all module reducers into a single root reducer
 */
import { combineReducers } from '@reduxjs/toolkit';
import authReducer from '../modules/auth/store/auth.slice';
import nurseReducer from '../modules/nurse/store/nurse.slice';
import recruiterReducer from '../modules/recruiter/store/recruiter.slice';
import jobsReducer from '../modules/jobs/store/jobs.slice';
import messageReducer from '../modules/messaging/store/message.slice';
import notificationReducer from '../modules/common/store/notification.slice';
import uiReducer from '../modules/common/store/ui.slice';

const rootReducer = combineReducers({
  auth: authReducer,
  nurse: nurseReducer,
  recruiter: recruiterReducer,
  jobs: jobsReducer,
  messages: messageReducer,
  notifications: notificationReducer,
  ui: uiReducer,
});

export default rootReducer;

