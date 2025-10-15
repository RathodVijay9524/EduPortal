import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import uiSlice from './slices/uiSlice';
import studentsSlice from './slices/studentsSlice';
import userSlice from './slices/userSlice';
import schoolSlice from './slices/schoolSlice';
import roleSlice from './slices/roleSlice';
import classSlice from './slices/classSlice';
import subjectSlice from './slices/subjectSlice';
import customFieldSlice from './slices/customFieldSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    ui: uiSlice,
    students: studentsSlice,
    users: userSlice,
    schools: schoolSlice,
    roles: roleSlice,
    classes: classSlice,
    subjects: subjectSlice,
    customFields: customFieldSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Export hooks
export { useAppDispatch, useAppSelector } from './hooks';