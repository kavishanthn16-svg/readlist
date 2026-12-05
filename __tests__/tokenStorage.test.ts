import * as Keychain from 'react-native-keychain';

import { clearToken, getToken, saveToken } from '../src/features/auth/tokenStorage';

jest.mock('react-native-keychain', () => ({
  setGenericPassword: jest.fn(),
  getGenericPassword: jest.fn(),
  resetGenericPassword: jest.fn(),
}));

const setGenericPassword = Keychain.setGenericPassword as jest.MockedFunction<
  typeof Keychain.setGenericPassword
>;
const getGenericPassword = Keychain.getGenericPassword as jest.MockedFunction<
  typeof Keychain.getGenericPassword
>;
const resetGenericPassword = Keychain.resetGenericPassword as jest.MockedFunction<
  typeof Keychain.resetGenericPassword
>;

describe('tokenStorage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('stores the access token using the dedicated Keychain service', async () => {
    setGenericPassword.mockResolvedValue({
      service: 'com.readlist.auth',
      storage: 'keychain',
    });

    await saveToken('test-token');

    expect(setGenericPassword).toHaveBeenCalledWith(
      'accessToken',
      'test-token',
      { service: 'com.readlist.auth' },
    );
  });

  it('returns the stored token without exposing it elsewhere', async () => {
    getGenericPassword.mockResolvedValue({
      username: 'accessToken',
      password: 'test-token',
      service: 'com.readlist.auth',
      storage: 'keychain',
    });

    await expect(getToken()).resolves.toBe('test-token');
    expect(getGenericPassword).toHaveBeenCalledWith({ service: 'com.readlist.auth' });
  });

  it('clears the secure token', async () => {
    resetGenericPassword.mockResolvedValue(true);

    await clearToken();

    expect(resetGenericPassword).toHaveBeenCalledWith({ service: 'com.readlist.auth' });
  });
});
