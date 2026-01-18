// API Configuration
export const WEATHER_API_BASE_URL = 'https://api.openweathermap.org/data/2.5';
export const WEATHER_API_GEO_URL = 'https://api.openweathermap.org/geo/1.0';
export const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY || '';

// Validate API key in development
if (import.meta.env.DEV && !WEATHER_API_KEY) {
  console.warn(
    '⚠️ VITE_WEATHER_API_KEY is missing!\n' +
    'Please create a .env file with your OpenWeatherMap API key.\n' +
    'Get your free API key from: https://openweathermap.org/api\n' +
    'See .env.example for reference.'
  );
}

// Cache Configuration
export const CACHE_DURATION = 60 * 1000; // 60 seconds in milliseconds
export const MAX_CACHE_ITEMS = 50;

// Refresh Intervals
export const REFRESH_INTERVAL = 60 * 1000; // 60 seconds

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
  {
    id: 'paris-fr',
    name: 'Paris',
    country: 'FR',
    lat: 48.8566,
    lon: 2.3522,
    isFavorite: false,
  },
  {
    id: 'singapore-sg',
    name: 'Singapore',
    country: 'SG',
    lat: 1.3521,
    lon: 103.8198,
    isFavorite: false,
  },
];

// Weather Icon Mapping
export const WEATHER_ICONS: Record<string, string> = {
  '01d': '☀️',
  '01n': '🌙',
  '02d': '⛅',
  '02n': '☁️',
  '03d': '☁️',
  '03n': '☁️',
  '04d': '☁️',
  '04n': '☁️',
  '09d': '🌧️',
  '09n': '🌧️',
  '10d': '🌦️',
  '10n': '🌧️',
  '11d': '⛈️',
  '11n': '⛈️',
  '13d': '❄️',
  '13n': '❄️',
  '50d': '🌫️',
  '50n': '🌫️',
};

// Wind Direction Labels
export const WIND_DIRECTIONS = [
  'N', 'NNE', 'NE', 'ENE',
  'E', 'ESE', 'SE', 'SSE',
  'S', 'SSW', 'SW', 'WSW',
  'W', 'WNW', 'NW', 'NNW',
];

// Local Storage Keys
export const STORAGE_KEYS = {
  favorites: 'weather_favorites',
  settings: 'weather_settings',
  user: 'weather_user',
  cache: 'weather_cache',
};

// Animation Durations
export const ANIMATION = {
  fast: 150,
  normal: 300,
  slow: 500,
};