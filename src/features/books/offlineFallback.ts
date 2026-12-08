import type { FavouriteBook } from '../favourites/favouritesSlice';
import type { CachedDetails, CachedList } from './cache';
import type { Book, BookDetails } from './types';

export function chooseListData(liveBooks: Book[] | undefined, cached: CachedList | null, isOffline: boolean) {
  if (!isOffline && liveBooks) return { books: liveBooks, source: 'live' as const, savedAt: undefined };
  if (cached) return { books: cached.books, source: 'cache' as const, savedAt: cached.savedAt };
  return { books: [], source: 'none' as const, savedAt: undefined };
}

export function favouriteToDetails(book: FavouriteBook): BookDetails {
  return {
    id: book.id,
    title: book.title,
    authors: book.authors,
    coverId: book.coverId,
    year: book.year,
    subjects: [],
  };
}

export function chooseDetailsData(liveDetails: BookDetails | undefined, cached: CachedDetails | null, favourite: FavouriteBook | undefined, isOffline: boolean) {
  if (!isOffline && liveDetails) return { data: liveDetails, source: 'live' as const, savedAt: undefined };
  if (cached) return { data: cached.data, source: 'cache' as const, savedAt: cached.savedAt };
  if (favourite) return { data: favouriteToDetails(favourite), source: 'favourite' as const, savedAt: undefined };
  return { data: undefined, source: 'none' as const, savedAt: undefined };
}
