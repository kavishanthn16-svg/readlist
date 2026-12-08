const listeners = new Set();
const defaultState = { isConnected: true, isInternetReachable: true };

module.exports = {
  addEventListener: jest.fn((listener) => {
    listeners.add(listener);
    listener(defaultState);
    return () => listeners.delete(listener);
  }),
  fetch: jest.fn(() => Promise.resolve(defaultState)),
  __emit: (state) => listeners.forEach((listener) => listener(state)),
};
