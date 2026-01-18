export { store } from './store';
export type { RootState, AppDispatch } from './store';

// Auth slice exports
export {
  setLoading,
  loginSuccess,
  loginFailure,
  logout,
  clearError,
  updateUser,
} from './slices/authSlice';

// Settings slice exports
export {
  setTemperatureUnit,
  toggleTemperatureUnit,
  setTheme,
  toggleTheme,
  setAutoRefresh,
  setRefreshInterval,
  setShowAnimations,
  resetSettings,
  loadSettingsFromStorage,
} from './slices/settingsSlice';

// Favorites slice exports
export {
  addFavorite,
  removeFavorite,
  removeFavoriteByCoords,
  toggleFavorite,
  reorderFavorites,
  clearFavorites,
  setFavorites,
  syncFavorites,
  loadFavoritesFromStorage,
} from './slices/favoritesSlice';

// Weather slice exports
export {
  setSelectedCity,
  clearCityWeather,
  clearAllWeather,
  updateCityWeather,
  fetchCityWeather,
  fetchMultipleCitiesWeather,
  refreshAllWeather,
} from './slices/weatherSlice';