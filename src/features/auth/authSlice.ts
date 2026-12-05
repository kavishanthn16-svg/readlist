import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { User } from './types';

export type AuthStatus = 'restoring' | 'authenticated' | 'unauthenticated';

export interface AuthState {
  user: User | null;
  status: AuthStatus;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  status: 'restoring',
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setRestoring(state) {
      state.status = 'restoring';
      state.error = null;
    },
    setUser(state, action: PayloadAction<User>) {
      state.user = action.payload;
      state.status = 'authenticated';
      state.error = null;
    },
    setAuthenticated(state, action: PayloadAction<User>) {
      state.user = action.payload;
      state.status = 'authenticated';
      state.error = null;
    },
    setUnauthenticated(state, action: PayloadAction<string | undefined>) {
      state.user = null;
      state.status = 'unauthenticated';
      state.error = action.payload ?? null;
    },
    logout(state) {
      state.user = null;
      state.status = 'unauthenticated';
      state.error = null;
    },
  },
});

export const {
  setRestoring,
  setUser,
  setAuthenticated,
  setUnauthenticated,
  logout,
} = authSlice.actions;

export default authSlice.reducer;
