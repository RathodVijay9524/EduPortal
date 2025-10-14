import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import uiSlice from './slices/uiSlice';
import studentsSlice from './slices/studentsSlice';
import userSlice from './slices/userSlice';
import schoolSlice from './slices/schoolSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    ui: uiSlice,
    students: studentsSlice,
    users: userSlice,
    schools: schoolSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Export hooks
export { useAppDispatch, useAppSelector } from './hooks';