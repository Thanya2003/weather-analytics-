import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { storage } from '../../utils/helpers';
import { STORAGE_KEYS } from '../../utils/constants';
import type { City } from '../../types/weather';

interface FavoritesState {
  cities: City[];
  isLoading: boolean;
  error: string | null;
}

const loadFavorites = (): City[] => {
  return storage.get<City[]>(STORAGE_KEYS.favorites, []);
};

const initialState: FavoritesState = {
  cities: loadFavorites(),
  isLoading: false,
  error: null,
};

export const syncFavorites = createAsyncThunk(
  'favorites/sync',
  async (_, { getState }) => {
    const state = getState() as { favorites: FavoritesState };
    return state.favorites.cities;
  }
);

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<City>) => {
      const city = { ...action.payload, isFavorite: true };
      const exists = state.cities.some(
        (c) => Math.abs(c.lat - city.lat) < 0.01 && Math.abs(c.lon - city.lon) < 0.01
      );
      if (!exists) {
        state.cities.push(city);
        storage.set(STORAGE_KEYS.favorites, state.cities);
      }
    },
    
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.cities = state.cities.filter((city) => city.id !== action.payload);
      storage.set(STORAGE_KEYS.favorites, state.cities);
    },
    
    removeFavoriteByCoords: (state, action: PayloadAction<{ lat: number; lon: number }>) => {
      const { lat, lon } = action.payload;
      state.cities = state.cities.filter(
        (city) => !(Math.abs(city.lat - lat) < 0.01 && Math.abs(city.lon - lon) < 0.01)
      );
      storage.set(STORAGE_KEYS.favorites, state.cities);
    },
    
    toggleFavorite: (state, action: PayloadAction<City>) => {
      const city = action.payload;
      const existingIndex = state.cities.findIndex(
        (c) => Math.abs(c.lat - city.lat) < 0.01 && Math.abs(c.lon - city.lon) < 0.01
      );
      
      if (existingIndex > -1) {
        state.cities.splice(existingIndex, 1);
      } else {
        state.cities.push({ ...city, isFavorite: true });
      }
      storage.set(STORAGE_KEYS.favorites, state.cities);
    },
    
    reorderFavorites: (state, action: PayloadAction<City[]>) => {
      state.cities = action.payload;
      storage.set(STORAGE_KEYS.favorites, state.cities);
    },
    
    clearFavorites: (state) => {
      state.cities = [];
      storage.set(STORAGE_KEYS.favorites, []);
    },
    
    setFavorites: (state, action: PayloadAction<City[]>) => {
      state.cities = action.payload.map(city => ({ ...city, isFavorite: true }));
      storage.set(STORAGE_KEYS.favorites, state.cities);
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    loadFavoritesFromStorage: (state) => {
      state.cities = loadFavorites();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(syncFavorites.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(syncFavorites.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cities = action.payload;
      })
      .addCase(syncFavorites.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to sync favorites';
      });
  },
});

export const {
  addFavorite,
  removeFavorite,
  removeFavoriteByCoords,
  toggleFavorite,
  reorderFavorites,
  clearFavorites,
  setFavorites,
  setError,
  loadFavoritesFromStorage,
} = favoritesSlice.actions;

export default favoritesSlice.reducer;