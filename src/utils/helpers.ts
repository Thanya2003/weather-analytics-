import type { City, CityWeather, HourlyWeather, DailyWeather, ChartDataPoint, DailyChartDataPoint } from '../types/weather';
import { formatHour, formatDay, formatShortDate } from './formatters';

export const needsRefresh = (lastUpdated: number | null, maxAge: number = 60000): boolean => {
  if (!lastUpdated) return true;
  return Date.now() - lastUpdated > maxAge;
};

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
    windSpeed: Math.round(hour.wind_speed * 3.6),
    windDeg: hour.wind_deg,
    pressure: hour.pressure,
    uvi: hour.uvi,
  }));
};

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

export const getWeatherIconUrl = (iconCode: string, size: '2x' | '4x' = '2x'): string => {
  return `https://openweathermap.org/img/wn/${iconCode}@${size}.png`;
};

export const sortCities = (cities: City[]): City[] => {
  return [...cities].sort((a, b) => {
    if (a.isFavorite && !b.isFavorite) return -1;
    if (!a.isFavorite && b.isFavorite) return 1;
    return a.name.localeCompare(b.name);
  });
};

export const isSameCity = (city1: City, city2: City): boolean => {
  return (
    Math.abs(city1.lat - city2.lat) < 0.01 &&
    Math.abs(city1.lon - city2.lon) < 0.01
  );
};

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

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};

// Storage helper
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