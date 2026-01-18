import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store/store';
import {
  addFavorite,
  removeFavorite,
  toggleFavorite,
  clearFavorites,
} from '../store/slices/favoritesSlice';
import type { City } from '../types/weather';

/**
 * Custom hook for managing favorite cities
 */
export function useFavorites() {
  const dispatch = useDispatch<AppDispatch>();
  
  const { cities: favorites, isLoading, error } = useSelector(
    (state: RootState) => state.favorites
  );

  /**
   * Check if a city is in favorites
   */
  const isFavorite = useCallback(
    (lat: number, lon: number): boolean => {
      return favorites.some(
        (city) =>
          Math.abs(city.lat - lat) < 0.01 && Math.abs(city.lon - lon) < 0.01
      );
    },
    [favorites]
  );

  /**
   * Check if a city by ID is in favorites
   */
  const isFavoriteById = useCallback(
    (cityId: string): boolean => {
      return favorites.some((city) => city.id === cityId);
    },
    [favorites]
  );

  /**
   * Add a city to favorites
   */
  const addToFavorites = useCallback(
    (city: City) => {
      dispatch(addFavorite(city));
    },
    [dispatch]
  );

  /**
   * Remove a city from favorites
   */
  const removeFromFavorites = useCallback(
    (cityId: string) => {
      dispatch(removeFavorite(cityId));
    },
    [dispatch]
  );

  /**
   * Toggle favorite status of a city
   */
  const toggleFavoriteCity = useCallback(
    (city: City) => {
      dispatch(toggleFavorite(city));
    },
    [dispatch]
  );

  /**
   * Clear all favorites
   */
  const clearAllFavorites = useCallback(() => {
    dispatch(clearFavorites());
  }, [dispatch]);

  /**
   * Get favorite city by coordinates
   */
  const getFavoriteByCoords = useCallback(
    (lat: number, lon: number): City | undefined => {
      return favorites.find(
        (city) =>
          Math.abs(city.lat - lat) < 0.01 && Math.abs(city.lon - lon) < 0.01
      );
    },
    [favorites]
  );

  return {
    favorites,
    isLoading,
    error,
    isFavorite,
    isFavoriteById,
    addToFavorites,
    removeFromFavorites,
    toggleFavoriteCity,
    clearAllFavorites,
    getFavoriteByCoords,
    favoritesCount: favorites.length,
  };
}

export default useFavorites;