import reducer, { add, remove, selectFavourites, selectIsFavourite, toggle, type FavouriteBook } from '../src/features/favourites/favouritesSlice';

const book: FavouriteBook = { id: 'OL1W', title: 'Book', authors: ['Author'], coverId: 7, year: 2020 };

describe('favourites slice', () => {
  it('adds, removes, toggles and prevents duplicates', () => {
    let state = reducer(undefined, add(book));
    state = reducer(state, add(book));
    expect(state.items).toEqual([book]);
    expect(reducer(state, remove(book.id)).items).toEqual([]);
    expect(reducer(state, toggle(book)).items).toEqual([]);
    expect(reducer({ items: [] }, toggle(book)).items).toEqual([book]);
  });

  it('preserves snapshots and selectors report the current state', () => {
    const state = reducer(undefined, add(book));
    const root = { favourites: state } as never;
    expect(selectFavourites(root)).toEqual([book]);
    expect(selectIsFavourite(book.id)(root)).toBe(true);
    expect(selectIsFavourite('missing')(root)).toBe(false);
  });
});
