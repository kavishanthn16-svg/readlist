import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import type {
  LoginResponse,
  RegistrationResponse,
  User,
} from './types';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegistrationRequest {
  firstName: string;
  lastName: string;
  username: string;
  password: string;
}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/' }),
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({
        url: 'auth/login',
        method: 'POST',
        body,
      }),
    }),
    register: builder.mutation<RegistrationResponse, RegistrationRequest>({
      query: (body) => ({
        url: 'users/add',
        method: 'POST',
        body,
      }),
    }),
    getCurrentUser: builder.query<User, string>({
      query: (accessToken) => ({
        url: 'auth/me',
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
} = authApi;

export function getApiErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (typeof error === 'object' && error !== null && 'data' in error) {
    const data = error.data;

    if (
      typeof data === 'object' &&
      data !== null &&
      'message' in data &&
      typeof data.message === 'string'
    ) {
      return data.message;
    }
  }

  return fallback;
}
