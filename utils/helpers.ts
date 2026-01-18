import type { City, CityWeather, HourlyWeather, DailyWeather, ChartDataPoint, DailyChartDataPoint } from '../types/weather';
import { formatHour, formatDay, formatShortDate } from './formatters';

/**
 * Check if data needs refresh (older than 60 seconds)
 */
export const needsRefresh = (lastUpdated: number | null, maxAge: number = 60000): boolean => {
  if (!lastUpdated) return true;
  return Date.now() - lastUpdated > maxAge;
};

/**
 * Debounce function
 */
export const debounce = <T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return (...args: Parameters<T>) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      func(...args);
    }, wait);
  };
};

/**
 * Throttle function
 */
export const throttle = <T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle = false;

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
};

/**
 * Convert hourly weather data to chart format
 */
export const hourlyToChartData = (
  hourly: HourlyWeather[],
  limit: number = 24
): ChartDataPoint[] => {
  return hourly.slice(0, limit).map((hour) => ({
    time: formatHour(hour.dt),
    timestamp: hour.dt,
    temperature: Math.round(hour.temp),
    feelsLike: Math.round(hour.feels_like),
    humidity: hour.humidity,
    precipitation: Math.round(hour.pop * 100),
    windSpeed: Math.round(hour.wind_speed * 3.6), // Convert to km/h
    windDeg: hour.wind_deg,
    pressure: hour.pressure,
    uvi: hour.uvi,
  }));
};

/**
 * Convert daily weather data to chart format
 */
export const dailyToChartData = (daily: DailyWeather[]): DailyChartDataPoint[] => {
  return daily.map((day) => ({
    day: formatDay(day.dt),
    date: formatShortDate(day.dt),
    tempMax: Math.round(day.temp.max),
    tempMin: Math.round(day.temp.min),
    humidity: day.humidity,
    precipitation: Math.round(day.pop * 100),
    windSpeed: Math.round(day.wind_speed * 3.6),
    uvi: Math.round(day.uvi),
  }));
};

/**
 * Get background gradient based on weather condition and time
 */
export const getWeatherGradient = (
  weatherCode: string,
  isNight: boolean = false
): string => {
  const gradients: Record<string, string> = {
    // Clear
    '01d': 'linear-gradient(135deg, #4a7ab5 0%, #1a365d 100%)',
    '01n': 'linear-gradient(135deg, #0f2744 0%, #0a1628 100%)',
    // Few clouds
    '02d': 'linear-gradient(135deg, #6b9bd4 0%, #234876 100%)',
    '02n': 'linear-gradient(135deg, #1a365d 0%, #0f2744 100%)',
    // Scattered/Broken clouds
    '03d': 'linear-gradient(135deg, #9ec5e8 0%, #4a7ab5 100%)',
    '03n': 'linear-gradient(135deg, #234876 0%, #0f2744 100%)',
    '04d': 'linear-gradient(135deg, #9ca3af 0%, #4a7ab5 100%)',
    '04n': 'linear-gradient(135deg, #374151 0%, #1a365d 100%)',
    // Rain
    '09d': 'linear-gradient(135deg, #6b7280 0%, #1a365d 100%)',
    '09n': 'linear-gradient(135deg, #374151 0%, #0a1628 100%)',
    '10d': 'linear-gradient(135deg, #4b5563 0%, #234876 100%)',
    '10n': 'linear-gradient(135deg, #1f2937 0%, #0f2744 100%)',
    // Thunderstorm
    '11d': 'linear-gradient(135deg, #374151 0%, #0f2744 100%)',
    '11n': 'linear-gradient(135deg, #1f2937 0%, #0a1628 100%)',
    // Snow
    '13d': 'linear-gradient(135deg, #e5e7eb 0%, #9ec5e8 100%)',
    '13n': 'linear-gradient(135deg, #d1d5db 0%, #6b9bd4 100%)',
    // Mist
    '50d': 'linear-gradient(135deg, #d1d5db 0%, #6b7280 100%)',
    '50n': 'linear-gradient(135deg, #4b5563 0%, #374151 100%)',
  };

  return gradients[weatherCode] || gradients[isNight ? '01n' : '01d'];
};

/**
 * Get weather icon URL from OpenWeatherMap
 */
export const getWeatherIconUrl = (iconCode: string, size: '2x' | '4x' = '2x'): string => {
  return `https://openweathermap.org/img/wn/${iconCode}@${size}.png`;
};

/**
 * Sort cities - favorites first, then alphabetically
 */
export const sortCities = (cities: City[]): City[] => {
  return [...cities].sort((a, b) => {
    if (a.isFavorite && !b.isFavorite) return -1;
    if (!a.isFavorite && b.isFavorite) return 1;
    return a.name.localeCompare(b.name);
  });
};

/**
 * Filter cities by search term
 */
export const filterCities = (cities: City[], searchTerm: string): City[] => {
  const term = searchTerm.toLowerCase().trim();
  if (!term) return cities;
  
  return cities.filter(
    city =>
      city.name.toLowerCase().includes(term) ||
      city.country.toLowerCase().includes(term) ||
      (city.state && city.state.toLowerCase().includes(term))
  );
};

/**
 * Check if two cities are the same (by coordinates)
 */
export const isSameCity = (city1: City, city2: City): boolean => {
  return (
    Math.abs(city1.lat - city2.lat) < 0.01 &&
    Math.abs(city1.lon - city2.lon) < 0.01
  );
};

/**
 * Merge city with weather data
 */
export const mergeCityWeather = (
  city: City,
  weather: CityWeather | undefined
): CityWeather => {
  if (weather) {
    return { ...weather, ...city };
  }
  return {
    ...city,
    weather: null,
    lastUpdated: null,
    isLoading: false,
    error: null,
  };
};

/**
 * Get air quality level description
 */
export const getAirQualityLevel = (aqi: number): { level: string; color: string } => {
  if (aqi <= 50) return { level: 'Good', color: '#22c55e' };
  if (aqi <= 100) return { level: 'Moderate', color: '#f4b942' };
  if (aqi <= 150) return { level: 'Unhealthy for Sensitive', color: '#f97316' };
  if (aqi <= 200) return { level: 'Unhealthy', color: '#ef4444' };
  if (aqi <= 300) return { level: 'Very Unhealthy', color: '#a855f7' };
  return { level: 'Hazardous', color: '#7c2d12' };
};

/**
 * Calculate feels like description
 */
export const getFeelsLikeDescription = (temp: number, feelsLike: number): string => {
  const diff = feelsLike - temp;
  
  if (Math.abs(diff) < 2) return 'Similar to actual';
  if (diff > 0) return `Feels warmer due to humidity`;
  return `Feels colder due to wind`;
};

/**
 * Get comfort level based on temperature and humidity
 */
export const getComfortLevel = (temp: number, humidity: number): string => {
  if (temp < 0) return 'Very Cold';
  if (temp < 10) return 'Cold';
  if (temp < 18) return 'Cool';
  if (temp < 24 && humidity < 60) return 'Comfortable';
  if (temp < 24 && humidity >= 60) return 'Slightly Humid';
  if (temp < 30 && humidity < 50) return 'Warm';
  if (temp < 30 && humidity >= 50) return 'Hot & Humid';
  if (temp >= 30) return 'Very Hot';
  return 'Comfortable';
};

/**
 * Local storage helpers
 */
export const storage = {
  get: <T>(key: string, defaultValue: T): T => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  },
  
  set: <T>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  },
  
  remove: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  },
};

/**
 * Generate random ID
 */
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Clamp a number between min and max
 */
export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};