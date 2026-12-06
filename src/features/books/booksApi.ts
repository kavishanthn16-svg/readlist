import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { mapSearchResponseToBooks, type OpenLibrarySearchResponse } from './mappers';
import type { Book } from './types';

export interface GetBooksRequest {
  query?: string;
}

export const booksApi = createApi({
  reducerPath: 'booksApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://openlibrary.org/' }),
  endpoints: (builder) => ({
    getBooks: builder.query<Book[], GetBooksRequest | void>({
      query: ({ query = 'subject:fiction' } = {}) => ({
        url: 'search.json',
        params: {
          q: query,
          limit: 20,
          fields: 'key,title,author_name,cover_i,first_publish_year',
        },
      }),
      transformResponse: (response: OpenLibrarySearchResponse) =>
        mapSearchResponseToBooks(response),
    }),
  }),
});

export const { useGetBooksQuery } = booksApi;
