import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect } from 'react';

import AuthNavigator from './AuthNavigator';
import TabNavigator from './TabNavigator';
import type { RootStackParamList } from './types';
import { LoadingView } from '../../components/StateViews';
import { authApi } from '../../features/auth/authApi';
import {
  setAuthenticated,
  setRestoring,
  setUnauthenticated,
} from '../../features/auth/authSlice';
import { clearToken, getToken } from '../../features/auth/tokenStorage';
import { useAppDispatch, useAppSelector } from '../hooks';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const dispatch = useAppDispatch();
  const { status } = useAppSelector((state) => state.auth);

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      dispatch(setRestoring());

      try {
        const accessToken = await getToken();

        if (!active) {
          return;
        }

        if (!accessToken) {
          dispatch(setUnauthenticated());
          return;
        }

        try {
          const user = await dispatch(
            authApi.endpoints.getCurrentUser.initiate(accessToken),
          ).unwrap();

          if (active) {
            dispatch(setAuthenticated(user));
          }
        } catch (error) {
          const isUnauthorized =
            typeof error === 'object' &&
            error !== null &&
            'status' in error &&
            error.status === 401;

          if (isUnauthorized) {
            await clearToken();
          }

          if (active) {
            dispatch(
              setUnauthenticated(
                isUnauthorized
                  ? undefined
                  : 'We could not restore your session. Please sign in again.',
              ),
            );
          }
        }
      } catch {
        if (active) {
          dispatch(setUnauthenticated('Secure session storage is unavailable.'));
        }
      }
    }

    restoreSession();

    return () => {
      active = false;
    };
  }, [dispatch]);

  if (status === 'restoring') {
    return <LoadingView message="Restoring your session..." />;
  }

  return (
    <Stack.Navigator key={status} screenOptions={{ headerShown: false }}>
      {status === 'authenticated' ? (
        <Stack.Screen name="Main" component={TabNavigator} />
      ) : (
        <Stack.Screen name="Auth" component={AuthNavigator} />
      )}
    </Stack.Navigator>
  );
}
