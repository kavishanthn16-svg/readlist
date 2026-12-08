import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface ConnectivityState {
  isConnected: boolean | null;
  isInternetReachable: boolean | null;
  isOnline: boolean | null;
}

const initialState: ConnectivityState = {
  isConnected: null,
  isInternetReachable: null,
  isOnline: null,
};

function deriveOnline(isConnected: boolean | null, isInternetReachable: boolean | null): boolean | null {
  if (isConnected === null || isInternetReachable === null) return null;
  return isConnected && isInternetReachable;
}

const networkSlice = createSlice({
  name: 'network',
  initialState,
  reducers: {
    setNetworkStatus(state, action: PayloadAction<Pick<ConnectivityState, 'isConnected' | 'isInternetReachable'>>) {
      state.isConnected = action.payload.isConnected;
      state.isInternetReachable = action.payload.isInternetReachable;
      state.isOnline = deriveOnline(state.isConnected, state.isInternetReachable);
    },
  },
});

export const { setNetworkStatus } = networkSlice.actions;
export const selectNetworkStatus = (state: { network: ConnectivityState }) => state.network;
export const selectIsOffline = (state: { network: ConnectivityState }) => state.network.isOnline === false;
export default networkSlice.reducer;
