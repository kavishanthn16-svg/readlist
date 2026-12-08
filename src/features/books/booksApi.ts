import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { mapSearchResponseToBooks, mapWorkResponseToBookDetails, type OpenLibrarySearchResponse, type OpenLibraryWorkResponse } from './mappers';
import type { Book, BookDetails } from './types';
import { saveDetails, saveList } from './cache';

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
      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          const queryKey = arg?.query ?? 'subject:fiction';
          saveList(queryKey, data, Date.now());
        } catch {
          // Failed requests must not replace a valid cache entry.
        }
      },
    }),
    getBookById: builder.query<BookDetails, string>({
      async queryFn(bookId, _api, _extraOptions, fetchWithBQ) {
        const workResult = await fetchWithBQ(`works/${encodeURIComponent(bookId)}.json`);
        if (workResult.error) return { error: workResult.error };

        const work = workResult.data as OpenLibraryWorkResponse;
        const authorKeys = Array.isArray(work.authors)
          ? work.authors.flatMap((entry) => {
              if (typeof entry !== 'object' || entry === null || !('author' in entry)) return [];
              const author = entry.author;
              return typeof author === 'object' && author !== null && 'key' in author && typeof author.key === 'string' ? [author.key] : [];
            })
          : [];
        const authorResults = await Promise.all(authorKeys.map((key) => fetchWithBQ(`${key.replace(/^\//, '')}.json`)));
        const authorNames = authorResults.flatMap((result) => {
          const data = result.data as { name?: unknown } | undefined;
          return typeof data?.name === 'string' && data.name.trim() ? [data.name] : [];
        });

        return { data: mapWorkResponseToBookDetails(work, authorNames) };
      },
      onQueryStarted: async (id, { queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          saveDetails(id, data, Date.now());
        } catch {
          // Failed requests must not replace a valid cache entry.
        }
      },
    }),
  }),
});

export const { useGetBooksQuery, useGetBookByIdQuery } = booksApi;
