import reducer, { logout, setAuthenticated, setRestoring, setUnauthenticated } from '../src/features/auth/authSlice';
import type { User } from '../src/features/auth/types';

const user: User = { id: 1, username: 'reader', email: 'reader@example.com', firstName: 'Read', lastName: 'Er' };

describe('auth slice', () => {
  it('moves from restoring to authenticated and clears stale errors', () => {
    let state = reducer(undefined, setUnauthenticated('Previous error'));
    state = reducer(state, setRestoring());
    expect(state).toEqual({ user: null, status: 'restoring', error: null });

    expect(reducer(state, setAuthenticated(user))).toEqual({ user, status: 'authenticated', error: null });
  });

  it('clears the user and preserves an explicit unauthenticated reason', () => {
    const authenticated = reducer(undefined, setAuthenticated(user));
    expect(reducer(authenticated, setUnauthenticated('Session expired'))).toEqual({
      user: null,
      status: 'unauthenticated',
      error: 'Session expired',
    });
  });

  it('logout clears both authenticated state and errors', () => {
    const state = reducer(reducer(undefined, setUnauthenticated('Error')), setAuthenticated(user));
    expect(reducer(state, logout())).toEqual({ user: null, status: 'unauthenticated', error: null });
  });
});
