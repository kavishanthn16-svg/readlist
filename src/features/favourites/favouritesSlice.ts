import { createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { RootState } from '../../app/store';

export interface FavouriteBook {
  id: string;
  title: string;
  authors: string[];
  coverId?: number;
  year?: number;
}

export interface FavouritesState {
  items: FavouriteBook[];
}

const initialState: FavouritesState = { items: [] };

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    add(state, action: PayloadAction<FavouriteBook>) {
      if (!state.items.some((book) => book.id === action.payload.id)) state.items.push(action.payload);
    },
    remove(state, action: PayloadAction<string>) {
      state.items = state.items.filter((book) => book.id !== action.payload);
    },
    toggle(state, action: PayloadAction<FavouriteBook>) {
      const exists = state.items.some((book) => book.id === action.payload.id);
      state.items = exists ? state.items.filter((book) => book.id !== action.payload.id) : [...state.items, action.payload];
    },
  },
});

export const { add, remove, toggle } = favouritesSlice.actions;
export default favouritesSlice.reducer;

export const selectFavourites = (state: RootState) => state.favourites.items;
export const selectIsFavourite = (id: string) => createSelector(selectFavourites, (items) => items.some((book) => book.id === id));
