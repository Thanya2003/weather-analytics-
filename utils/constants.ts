// API Configuration
export const WEATHER_API_BASE_URL = 'https://api.openweathermap.org/data/2.5';
export const WEATHER_API_GEO_URL = 'https://api.openweathermap.org/geo/1.0';
export const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

// Cache Configuration
export const CACHE_DURATION = 60 * 1000; // 60 seconds in milliseconds
export const MAX_CACHE_ITEMS = 50;

// Default Cities for Dashboard
export const DEFAULT_CITIES = [
  {
    id: 'london-uk',
    name: 'London',
    country: 'GB',
    lat: 51.5074,
    lon: -0.1278,
    isFavorite: false,
  },
  {
    id: 'new-york-us',
    name: 'New York',
    country: 'US',
    state: 'NY',
    lat: 40.7128,
    lon: -74.006,
    isFavorite: false,
  },
  {
    id: 'tokyo-jp',
    name: 'Tokyo',
    country: 'JP',
    lat: 35.6762,
    lon: 139.6503,
    isFavorite: false,
  },
  {
    id: 'bangalore-in',
    name: 'Bangalore',
    country: 'IN',
    state: 'Karnataka',
    lat: 12.9716,
    lon: 77.5946,
    isFavorite: false,
  },
  {
    id: 'sydney-au',
    name: 'Sydney',
    country: 'AU',
    lat: -33.8688,
    lon: 151.2093,
    isFavorite: false,
  },
  {
    id: 'dubai-ae',
    name: 'Dubai',
    country: 'AE',
    lat: 25.2048,
    lon: 55.2708,
    isFavorite: false,
  },
];

// Weather Icon Mapping
export const WEATHER_ICONS: Record<string, string> = {
  '01d': '☀️', // Clear sky day
  '01n': '🌙', // Clear sky night
  '02d': '⛅', // Few clouds day
  '02n': '☁️', // Few clouds night
  '03d': '☁️', // Scattered clouds
  '03n': '☁️',
  '04d': '☁️', // Broken clouds
  '04n': '☁️',
  '09d': '🌧️', // Shower rain
  '09n': '🌧️',
  '10d': '🌦️', // Rain day
  '10n': '🌧️', // Rain night
  '11d': '⛈️', // Thunderstorm
  '11n': '⛈️',
  '13d': '❄️', // Snow
  '13n': '❄️',
  '50d': '🌫️', // Mist
  '50n': '🌫️',
};

// Wind Direction Labels
export const WIND_DIRECTIONS = [
  'N', 'NNE', 'NE', 'ENE',
  'E', 'ESE', 'SE', 'SSE',
  'S', 'SSW', 'SW', 'WSW',
  'W', 'WNW', 'NW', 'NNW',
];

// Color Palette - Navy Blue Theme
export const COLORS = {
  // Primary Navy Blues
  navy: {
    900: '#0a1628',
    800: '#0f2744',
    700: '#1a365d',
    600: '#234876',
    500: '#2d5a8f',
    400: '#4a7ab5',
    300: '#6b9bd4',
    200: '#9ec5e8',
    100: '#d1e5f7',
    50: '#e8f2fc',
  },
  // Accent Colors
  accent: {
    gold: '#f4b942',
    orange: '#f97316',
    teal: '#14b8a6',
    red: '#ef4444',
    green: '#22c55e',
    purple: '#a855f7',
  },
  // Neutrals
  neutral: {
    white: '#ffffff',
    gray100: '#f3f4f6',
    gray200: '#e5e7eb',
    gray300: '#d1d5db',
    gray400: '#9ca3af',
    gray500: '#6b7280',
    gray600: '#4b5563',
    gray700: '#374151',
    gray800: '#1f2937',
    gray900: '#111827',
    black: '#000000',
  },
  // Semantic
  success: '#22c55e',
  warning: '#f4b942',
  error: '#ef4444',
  info: '#3b82f6',
};

// Chart Colors
export const CHART_COLORS = {
  temperature: '#f4b942',
  feelsLike: '#f97316',
  humidity: '#14b8a6',
  precipitation: '#3b82f6',
  wind: '#a855f7',
  pressure: '#6b9bd4',
  uvi: '#ef4444',
};

// Local Storage Keys
export const STORAGE_KEYS = {
  favorites: 'weather_favorites',
  settings: 'weather_settings',
  user: 'weather_user',
  cache: 'weather_cache',
};

// Refresh Intervals
export const REFRESH_INTERVAL = 60 * 1000; // 60 seconds

// Animation Durations
export const ANIMATION = {
  fast: 150,
  normal: 300,
  slow: 500,
};