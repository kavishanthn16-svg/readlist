import NetInfo, { type NetInfoState } from '@react-native-community/netinfo';
import type { AnyAction, ThunkDispatch } from '@reduxjs/toolkit';

import { setNetworkStatus } from './networkSlice';

type ListenerDispatch = ThunkDispatch<unknown, unknown, AnyAction>;
type RtkActions = Parameters<NonNullable<Parameters<typeof import('@reduxjs/toolkit/query').setupListeners>[1]>>[1];

function statusPayload(state: NetInfoState) {
  return {
    isConnected: state.isConnected,
    isInternetReachable: state.isInternetReachable,
  };
}

export function netInfoSetupListeners(dispatch: ListenerDispatch, actions: RtkActions) {
  let active = true;
  let previousOnline: boolean | null = null;

  const applyStatus = (state: NetInfoState) => {
    if (!active) return;
    dispatch(setNetworkStatus(statusPayload(state)));

    const nextOnline = state.isConnected !== null && state.isInternetReachable !== null
      ? state.isConnected && state.isInternetReachable
      : null;

    if (nextOnline !== null && nextOnline !== previousOnline) {
      dispatch(nextOnline ? actions.onOnline() : actions.onOffline());
    }
    previousOnline = nextOnline;
  };

  const unsubscribe = NetInfo.addEventListener(applyStatus);
  NetInfo.fetch().then(applyStatus).catch(() => undefined);

  return () => {
    active = false;
    unsubscribe();
  };
}
