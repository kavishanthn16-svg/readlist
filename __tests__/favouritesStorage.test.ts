import { createMMKV } from 'react-native-mmkv';

import { clearFavourites, loadFavourites, saveFavourites } from '../src/features/favourites/favouritesStorage';
import type { FavouriteBook } from '../src/features/favourites/favouritesSlice';

jest.mock('react-native-mmkv');

const storage = createMMKV();
const book: FavouriteBook = { id: 'OL1W', title: 'Book', authors: ['Author'], coverId: 7, year: 2020 };

describe('favourites storage', () => {
  beforeEach(() => { jest.clearAllMocks(); clearFavourites(); });

  it('saves and loads serialized snapshots', () => {
    saveFavourites([book]);
    expect(loadFavourites()).toEqual([book]);
  });

  it('handles empty, corrupted and partially optional data safely', () => {
    expect(loadFavourites()).toEqual([]);
    (storage.getString as jest.Mock).mockReturnValueOnce('{bad json');
    expect(loadFavourites()).toEqual([]);
    (storage.getString as jest.Mock).mockReturnValueOnce(JSON.stringify([{ id: 'OL2W', title: 'Book 2', authors: [] }]));
    expect(loadFavourites()).toEqual([{ id: 'OL2W', title: 'Book 2', authors: [] }]);
  });

  it('clears persisted favourites', () => {
    saveFavourites([book]);
    clearFavourites();
    expect(loadFavourites()).toEqual([]);
  });
});
