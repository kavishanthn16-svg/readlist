import { createMMKV } from 'react-native-mmkv';

/** Shared ordinary application storage. Authentication tokens remain in Keychain. */
export const appStorage = createMMKV({ id: 'readlist-app' });
