import * as Keychain from 'react-native-keychain';

const AUTH_SERVICE = 'com.readlist.auth';
const TOKEN_USERNAME = 'accessToken';

export async function saveToken(accessToken: string): Promise<void> {
  const result = await Keychain.setGenericPassword(
    TOKEN_USERNAME,
    accessToken,
    { service: AUTH_SERVICE },
  );

  if (result === false) {
    throw new Error('Secure token storage is unavailable');
  }
}

export async function getToken(): Promise<string | null> {
  const credentials = await Keychain.getGenericPassword({
    service: AUTH_SERVICE,
  });

  return credentials === false ? null : credentials.password;
}

export async function clearToken(): Promise<void> {
  const cleared = await Keychain.resetGenericPassword({
    service: AUTH_SERVICE,
  });

  if (!cleared) {
    throw new Error('Secure token storage could not be cleared');
  }
}
