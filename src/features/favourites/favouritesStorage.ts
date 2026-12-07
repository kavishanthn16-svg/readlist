import { createMMKV } from 'react-native-mmkv';

import type { FavouriteBook } from './favouritesSlice';

const FAVOURITES_KEY = 'readlist.favourites';
const storage = createMMKV({ id: 'readlist-favourites' });

function isFavouriteBook(value: unknown): value is FavouriteBook {
  if (typeof value !== 'object' || value === null) return false;
  const book = value as Partial<FavouriteBook>;
  return typeof book.id === 'string' && book.id.length > 0 && typeof book.title === 'string' && Array.isArray(book.authors) && book.authors.every((author) => typeof author === 'string') && (book.coverId === undefined || typeof book.coverId === 'number') && (book.year === undefined || typeof book.year === 'number');
}

export function saveFavourites(favourites: FavouriteBook[]): void {
  try {
    storage.set(FAVOURITES_KEY, JSON.stringify(favourites.filter(isFavouriteBook)));
  } catch {
    // Persistence failure must not prevent in-memory favourites from working.
  }
}

export function loadFavourites(): FavouriteBook[] {
  try {
    const raw = storage.getString(FAVOURITES_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isFavouriteBook) : [];
  } catch {
    return [];
  }
}

export function clearFavourites(): void {
  try {
    storage.remove(FAVOURITES_KEY);
  } catch {
    // Clearing storage is best effort and does not change Redux state.
  }
}
