import NetInfo from '@react-native-community/netinfo';

import { netInfoSetupListeners } from '../src/features/network/netInfoListeners';
import reducer, { setNetworkStatus } from '../src/features/network/networkSlice';
import { chooseDetailsData, chooseListData, favouriteToDetails } from '../src/features/books/offlineFallback';

const emitNetworkState = (NetInfo as unknown as { __emit: (state: { isConnected: boolean; isInternetReachable: boolean }) => void }).__emit;

describe('network state and offline fallback', () => {
  it('keeps unknown connectivity distinct from confirmed offline', () => {
    let state = reducer(undefined, { type: 'init' });
    expect(state.isOnline).toBeNull();
    state = reducer(state, setNetworkStatus({ isConnected: true, isInternetReachable: true }));
    expect(state.isOnline).toBe(true);
    state = reducer(state, setNetworkStatus({ isConnected: false, isInternetReachable: false }));
    expect(state.isOnline).toBe(false);
  });

  it('uses live data online and cached data offline', () => {
    const book = { id: 'OL1W', title: 'Book', authors: [] };
    const cached = { version: 1 as const, queryKey: 'fiction', books: [book], savedAt: 1000 };
    expect(chooseListData([], cached, false).source).toBe('live');
    expect(chooseListData(undefined, cached, true).books).toEqual([book]);
  });

  it('uses a favourite snapshot when no details cache exists', () => {
    const favourite = { id: 'OL1W', title: 'Book', authors: ['Author'], year: 2020 };
    const result = chooseDetailsData(undefined, null, favourite, true);
    expect(result.source).toBe('favourite');
    expect(favouriteToDetails(favourite).subjects).toEqual([]);
  });

  it('dispatches RTK Query offline and online transitions from NetInfo', async () => {
    const dispatch = jest.fn();
    const actions = { onFocus: jest.fn(), onFocusLost: jest.fn(), onOnline: jest.fn(() => ({ type: 'online' })), onOffline: jest.fn(() => ({ type: 'offline' })) };
    const unsubscribe = netInfoSetupListeners(dispatch, actions as never);
    emitNetworkState({ isConnected: false, isInternetReachable: false });
    emitNetworkState({ isConnected: true, isInternetReachable: true });
    expect(dispatch).toHaveBeenCalledWith(expect.objectContaining({ type: 'network/setNetworkStatus' }));
    expect(dispatch).toHaveBeenCalledWith({ type: 'offline' });
    expect(dispatch).toHaveBeenCalledWith({ type: 'online' });
    unsubscribe();
  });
});
