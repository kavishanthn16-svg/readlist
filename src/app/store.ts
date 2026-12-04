import { configureStore } from '@reduxjs/toolkit';

// Feature reducers will be registered here as they are implemented.
export const store = configureStore({
  reducer: {},
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
