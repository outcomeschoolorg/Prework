import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import contentReducer from '../features/content/contentSlice';
import usersReducer from '../features/users/usersSlice';
import outreachReducer from '../features/outreach/outreachSlice';
import assessmentReducer from '../features/assessment/assessmentSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    content: contentReducer,
    users: usersReducer,
    outreach: outreachReducer,
    assessment: assessmentReducer,
  },
});
