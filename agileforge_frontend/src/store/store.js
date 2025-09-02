import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import adminSlice from './slices/adminSlice'; 
import userSlice from './slices/userSlice';
import uiSlice from './slices/uiSlice';
import workspaceSlice from './slices/workspaceSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    user: userSlice,
     admin: adminSlice, 
    ui: uiSlice,
     workspace: workspaceSlice, 
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export default store;