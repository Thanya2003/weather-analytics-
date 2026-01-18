import { format, fromUnixTime, isToday, isTomorrow } from 'date-fns';
import { WIND_DIRECTIONS } from './constants';
import type { TemperatureUnit } from '../types/weather';

/**
 * Convert Kelvin to Celsius
 */
export const kelvinToCelsius = (kelvin: number): number => {
  return Math.round(kelvin - 273.15);
};

/**
 * Convert Kelvin to Fahrenheit
 */
export const kelvinToFahrenheit = (kelvin: number): number => {
  return Math.round((kelvin - 273.15) * 9/5 + 32);
};

/**
 * Convert Celsius to Fahrenheit
 */
export const celsiusToFahrenheit = (celsius: number): number => {
  return Math.round(celsius * 9/5 + 32);
};

/**
 * Convert Fahrenheit to Celsius
 */
export const fahrenheitToCelsius = (fahrenheit: number): number => {
  return Math.round((fahrenheit - 32) * 5/9);
};

/**
 * Format temperature based on unit preference
 */
export const formatTemperature = (
  temp: number,
  unit: TemperatureUnit = 'celsius',
  includeUnit: boolean = true
): string => {
  const value = unit === 'fahrenheit' ? celsiusToFahrenheit(temp) : Math.round(temp);
  const unitSymbol = unit === 'fahrenheit' ? '°F' : '°C';
  return includeUnit ? `${value}${unitSymbol}` : `${value}°`;
};

/**
 * Format wind speed (m/s to km/h or mph)
 */
export const formatWindSpeed = (
  speedMs: number,
  unit: TemperatureUnit = 'celsius'
): string => {
  if (unit === 'fahrenheit') {
    // Convert to mph
    const mph = Math.round(speedMs * 2.237);
    return `${mph} mph`;
  }
  // Convert to km/h
  const kmh = Math.round(speedMs * 3.6);
  return `${kmh} km/h`;
};

/**
 * Get wind direction from degrees
 */
export const getWindDirection = (degrees: number): string => {
  const index = Math.round(degrees / 22.5) % 16;
  return WIND_DIRECTIONS[index];
};

/**
 * Format visibility (meters to km or miles)
 */
export const formatVisibility = (
  meters: number,
  unit: TemperatureUnit = 'celsius'
): string => {
  if (unit === 'fahrenheit') {
    const miles = (meters / 1609.34).toFixed(1);
    return `${miles} mi`;
  }
  const km = (meters / 1000).toFixed(1);
  return `${km} km`;
};

/**
 * Format pressure
 */
export const formatPressure = (hPa: number): string => {
  return `${hPa} hPa`;
};

/**
 * Format humidity
 */
export const formatHumidity = (percentage: number): string => {
  return `${Math.round(percentage)}%`;
};

/**
 * Format UV Index with level
 */
export const formatUVIndex = (uvi: number): { value: string; level: string; color: string } => {
  const value = Math.round(uvi);
  let level: string;
  let color: string;

  if (value <= 2) {
    level = 'Low';
    color = '#22c55e';
  } else if (value <= 5) {
    level = 'Moderate';
    color = '#f4b942';
  } else if (value <= 7) {
    level = 'High';
    color = '#f97316';
  } else if (value <= 10) {
    level = 'Very High';
    color = '#ef4444';
  } else {
    level = 'Extreme';
    color = '#a855f7';
  }

  return { value: value.toString(), level, color };
};

/**
 * Format precipitation probability
 */
export const formatPrecipitation = (pop: number): string => {
  return `${Math.round(pop * 100)}%`;
};

/**
 * Format Unix timestamp to time string
 */
export const formatTime = (timestamp: number, timezone?: string): string => {
  const date = fromUnixTime(timestamp);
  return format(date, 'h:mm a');
};

/**
 * Format Unix timestamp to hour string
 */
export const formatHour = (timestamp: number): string => {
  const date = fromUnixTime(timestamp);
  return format(date, 'ha');
};

/**
 * Format Unix timestamp to day string
 */
export const formatDay = (timestamp: number): string => {
  const date = fromUnixTime(timestamp);
  
  if (isToday(date)) return 'Today';
  if (isTomorrow(date)) return 'Tomorrow';
  
  return format(date, 'EEE');
};

/**
 * Format Unix timestamp to full date string
 */
export const formatDate = (timestamp: number): string => {
  const date = fromUnixTime(timestamp);
  return format(date, 'MMM d, yyyy');
};

/**
 * Format Unix timestamp to short date
 */
export const formatShortDate = (timestamp: number): string => {
  const date = fromUnixTime(timestamp);
  return format(date, 'MMM d');
};

/**
 * Format relative time (e.g., "5 min ago")
 */
export const formatRelativeTime = (timestamp: number): string => {
  const now = Date.now();
  const diff = now - timestamp;
  
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  
  if (seconds < 60) return 'Just now';
  if (minutes < 60) return `${minutes} min ago`;
  if (hours < 24) return `${hours}h ago`;
  
  return formatDate(Math.floor(timestamp / 1000));
};

/**
 * Capitalize first letter of each word
 */
export const capitalizeWords = (str: string): string => {
  return str
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

/**
 * Get weather description
 */
export const formatWeatherDescription = (description: string): string => {
  return capitalizeWords(description);
};

/**
 * Format city display name
 */
export const formatCityName = (
  name: string,
  country: string,
  state?: string
): string => {
  if (state) {
    return `${name}, ${state}, ${country}`;
  }
  return `${name}, ${country}`;
};

/**
 * Generate unique city ID
 */
export const generateCityId = (name: string, country: string, lat: number, lon: number): string => {
  return `${name.toLowerCase().replace(/\s+/g, '-')}-${country.toLowerCase()}-${lat.toFixed(2)}-${lon.toFixed(2)}`;
};