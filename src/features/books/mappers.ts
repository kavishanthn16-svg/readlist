import type { Book } from './types';

export interface OpenLibraryDoc {
  key?: unknown;
  title?: unknown;
  author_name?: unknown;
  cover_i?: unknown;
  first_publish_year?: unknown;
}

export interface OpenLibrarySearchResponse {
  docs?: unknown;
}

export function extractWorkId(key: unknown): string | undefined {
  if (typeof key !== 'string') {
    return undefined;
  }

  const match = /^\/works\/([^/]+)$/.exec(key.trim());
  return match?.[1];
}

function stringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === 'string' && item.length > 0);
}

export function mapOpenLibraryDoc(doc: OpenLibraryDoc): Book | undefined {
  const id = extractWorkId(doc.key);
  if (!id) {
    return undefined;
  }

  const title = typeof doc.title === 'string' && doc.title.trim() ? doc.title : 'Untitled';
  const coverId = typeof doc.cover_i === 'number' ? doc.cover_i : undefined;
  const year = typeof doc.first_publish_year === 'number' ? doc.first_publish_year : undefined;

  return { id, title, authors: stringArray(doc.author_name), coverId, year };
}

export function mapSearchResponseToBooks(response: OpenLibrarySearchResponse): Book[] {
  if (!Array.isArray(response.docs)) {
    return [];
  }

  return response.docs
    .filter((doc): doc is OpenLibraryDoc => typeof doc === 'object' && doc !== null)
    .map(mapOpenLibraryDoc)
    .filter((book): book is Book => book !== undefined);
}
