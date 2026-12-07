import type { Book } from './types';
import type { BookDetails } from './types';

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

export interface OpenLibraryWorkResponse {
  key?: unknown;
  title?: unknown;
  description?: unknown;
  subjects?: unknown;
  authors?: unknown;
  covers?: unknown;
  first_publish_date?: unknown;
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

function subjectArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (typeof item === 'string' && item.trim()) return [item];
    if (typeof item === 'object' && item !== null && 'name' in item && typeof item.name === 'string' && item.name.trim()) return [item.name];
    return [];
  });
}

export function getDescription(value: unknown): string | undefined {
  if (typeof value === 'string' && value.trim()) return value;
  if (typeof value === 'object' && value !== null && 'value' in value && typeof value.value === 'string' && value.value.trim()) return value.value;
  return undefined;
}

export function mapWorkResponseToBookDetails(response: OpenLibraryWorkResponse, authorNames: string[] = []): BookDetails {
  const id = extractWorkId(response.key) ?? '';
  const title = typeof response.title === 'string' && response.title.trim() ? response.title : 'Untitled';
  const covers = Array.isArray(response.covers) ? response.covers.filter((cover): cover is number => typeof cover === 'number') : [];
  const firstPublishDate = typeof response.first_publish_date === 'string' && response.first_publish_date.trim() ? response.first_publish_date : undefined;

  return {
    id,
    title,
    authors: authorNames.filter((name) => name.trim().length > 0),
    coverId: covers[0],
    description: getDescription(response.description),
    subjects: subjectArray(response.subjects),
    firstPublishDate,
    year: firstPublishDate ? Number(firstPublishDate.slice(0, 4)) || undefined : undefined,
  };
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
