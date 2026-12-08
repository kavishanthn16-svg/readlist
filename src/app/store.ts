import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';

import authReducer from '../features/auth/authSlice';
import { authApi } from '../features/auth/authApi';
import { booksApi } from '../features/books/booksApi';
import favouritesReducer from '../features/favourites/favouritesSlice';
import { loadFavourites, saveFavourites } from '../features/favourites/favouritesStorage';
import networkReducer from '../features/network/networkSlice';
import { netInfoSetupListeners } from '../features/network/netInfoListeners';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    favourites: favouritesReducer,
    network: networkReducer,
    [authApi.reducerPath]: authApi.reducer,
    [booksApi.reducerPath]: booksApi.reducer,
  },
  preloadedState: { favourites: { items: loadFavourites() } },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware, booksApi.middleware),
});

let previousFavourites = JSON.stringify(store.getState().favourites.items);
store.subscribe(() => {
  const favourites = store.getState().favourites.items;
  const serialized = JSON.stringify(favourites);
  if (serialized !== previousFavourites) {
    previousFavourites = serialized;
    saveFavourites(favourites);
  }
});

setupListeners(store.dispatch, netInfoSetupListeners);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
