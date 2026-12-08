import type { Book, BookDetails } from './types';
import { appStorage } from '../../services/mmkvStorage';

const CACHE_VERSION = 1;
const LIST_PREFIX = `readlist.cache.v${CACHE_VERSION}.list.`;
const DETAILS_PREFIX = `readlist.cache.v${CACHE_VERSION}.details.`;

export interface CachedList {
  version: typeof CACHE_VERSION;
  queryKey: string;
  books: Book[];
  savedAt: number;
}

export interface CachedDetails {
  version: typeof CACHE_VERSION;
  id: string;
  data: BookDetails;
  savedAt: number;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isBook(value: unknown): value is Book {
  if (typeof value !== 'object' || value === null) return false;
  const book = value as Partial<Book>;
  return typeof book.id === 'string' && book.id.length > 0 && typeof book.title === 'string' && isStringArray(book.authors) && (book.coverId === undefined || typeof book.coverId === 'number') && (book.year === undefined || typeof book.year === 'number');
}

function isBookDetails(value: unknown): value is BookDetails {
  if (!isBook(value)) return false;
  const details = value as Partial<BookDetails>;
  return isStringArray(details.subjects) && (details.description === undefined || typeof details.description === 'string') && (details.firstPublishDate === undefined || typeof details.firstPublishDate === 'string');
}

function isTimestamp(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0;
}

function listStorageKey(queryKey: string) {
  return `${LIST_PREFIX}${encodeURIComponent(queryKey)}`;
}

function detailsStorageKey(id: string) {
  return `${DETAILS_PREFIX}${encodeURIComponent(id)}`;
}

export function saveList(queryKey: string, books: Book[], savedAt = Date.now()): void {
  try {
    if (!Number.isFinite(savedAt) || savedAt <= 0 || !books.every(isBook)) return;
    const entry: CachedList = { version: CACHE_VERSION, queryKey, books, savedAt };
    appStorage.set(listStorageKey(queryKey), JSON.stringify(entry));
  } catch {
    // Cache failures must never affect a successful network response.
  }
}

export function loadList(queryKey: string): CachedList | null {
  try {
    const raw = appStorage.getString(listStorageKey(queryKey));
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return null;
    const entry = parsed as Partial<CachedList>;
    return entry.version === CACHE_VERSION && entry.queryKey === queryKey && Array.isArray(entry.books) && entry.books.every(isBook) && isTimestamp(entry.savedAt)
      ? entry as CachedList
      : null;
  } catch {
    return null;
  }
}

export function saveDetails(id: string, data: BookDetails, savedAt = Date.now()): void {
  try {
    if (!id || !isBookDetails(data) || !Number.isFinite(savedAt) || savedAt <= 0) return;
    const entry: CachedDetails = { version: CACHE_VERSION, id, data, savedAt };
    appStorage.set(detailsStorageKey(id), JSON.stringify(entry));
  } catch {
    // Cache failures must never affect a successful network response.
  }
}

export function loadDetails(id: string): CachedDetails | null {
  try {
    const raw = appStorage.getString(detailsStorageKey(id));
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return null;
    const entry = parsed as Partial<CachedDetails>;
    return entry.version === CACHE_VERSION && entry.id === id && isBookDetails(entry.data) && isTimestamp(entry.savedAt)
      ? entry as CachedDetails
      : null;
  } catch {
    return null;
  }
}

export function formatSavedAt(savedAt: number): string {
  return new Date(savedAt).toLocaleString();
}
