import axios from 'axios';
import { cacheService } from './cacheService';
import { WEATHER_API_BASE_URL, WEATHER_API_GEO_URL, WEATHER_API_KEY } from '../utils/constants';
import type { OneCallResponse, GeocodingResult } from '../types/weather';

// Create axios instance with default config
const weatherApi = axios.create({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
weatherApi.interceptors.request.use(
  (config) => {
    console.log(`[Weather API] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('[Weather API] Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
weatherApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data;

      if (status === 401) {
        if (!WEATHER_API_KEY || WEATHER_API_KEY === '') {
          console.error(
            '❌ [Weather API] 401 Unauthorized - API key is missing!\n' +
            'Please create a .env file with your OpenWeatherMap API key.\n' +
            'Get your free API key from: https://openweathermap.org/api\n' +
            'Format: VITE_WEATHER_API_KEY=your_api_key_here\n' +
            'Make sure to restart the dev server after adding the .env file.'
          );
        } else {
          console.error(
            '❌ [Weather API] 401 Unauthorized - Invalid API key!\n' +
            'Please check that your API key is correct in the .env file.\n' +
            'Current key (first 8 chars):', WEATHER_API_KEY.substring(0, 8) + '...'
          );
        }
      } else {
        console.error(`[Weather API] Error ${status}:`, data);
      }
    } else if (error.request) {
      console.error('[Weather API] No response received:', error.request);
    } else {
      console.error('[Weather API] Error:', error.message);
    }
    return Promise.reject(error);
  }
);

/**
 * Fetch current weather and forecast using One Call API 3.0
 * Falls back to 2.5 if 3.0 fails
 */
export const fetchWeatherData = async (
  lat: number,
  lon: number,
  useCache: boolean = true
): Promise<OneCallResponse> => {
  // Check cache first
  if (useCache) {
    const cached = cacheService.get(lat, lon);
    if (cached) {
      console.log('[Weather API] Returning cached data');
      return cached;
    }
  }

  try {
    // Try One Call API 2.5 (free tier)
    const response = await weatherApi.get<OneCallResponse>(
      `${WEATHER_API_BASE_URL}/onecall`,
      {
        params: {
          lat,
          lon,
          appid: WEATHER_API_KEY,
          units: 'metric',
          exclude: 'minutely',
        },
      }
    );

    // Cache the response
    cacheService.set(lat, lon, response.data);

    return response.data;
  } catch (error) {
    // If One Call fails, try fallback approach
    console.warn('[Weather API] One Call API failed, trying fallback...');
    return await fetchWeatherDataFallback(lat, lon);
  }
};

/**
 * Fallback: Fetch weather using multiple endpoints
 */
const fetchWeatherDataFallback = async (
  lat: number,
  lon: number
): Promise<OneCallResponse> => {
  // Fetch current weather
  const currentResponse = await weatherApi.get(
    `${WEATHER_API_BASE_URL}/weather`,
    {
      params: {
        lat,
        lon,
        appid: WEATHER_API_KEY,
        units: 'metric',
      },
    }
  );

  // Fetch 5-day forecast
  const forecastResponse = await weatherApi.get(
    `${WEATHER_API_BASE_URL}/forecast`,
    {
      params: {
        lat,
        lon,
        appid: WEATHER_API_KEY,
        units: 'metric',
      },
    }
  );

  // Transform to OneCallResponse format
  const current = currentResponse.data;
  const forecast = forecastResponse.data;

  const transformedData: OneCallResponse = {
    lat,
    lon,
    timezone: forecast.city.timezone.toString(),
    timezone_offset: forecast.city.timezone,
    current: {
      dt: current.dt,
      sunrise: current.sys.sunrise,
      sunset: current.sys.sunset,
      temp: current.main.temp,
      feels_like: current.main.feels_like,
      pressure: current.main.pressure,
      humidity: current.main.humidity,
      dew_point: current.main.temp - ((100 - current.main.humidity) / 5), // Approximation
      uvi: 0, // Not available in free API
      clouds: current.clouds.all,
      visibility: current.visibility,
      wind_speed: current.wind.speed,
      wind_deg: current.wind.deg,
      wind_gust: current.wind.gust,
      weather: current.weather,
    },
    hourly: forecast.list.slice(0, 24).map((item: any) => ({
      dt: item.dt,
      temp: item.main.temp,
      feels_like: item.main.feels_like,
      pressure: item.main.pressure,
      humidity: item.main.humidity,
      dew_point: item.main.temp - ((100 - item.main.humidity) / 5),
      uvi: 0,
      clouds: item.clouds.all,
      visibility: item.visibility || 10000,
      wind_speed: item.wind.speed,
      wind_deg: item.wind.deg,
      wind_gust: item.wind.gust,
      weather: item.weather,
      pop: item.pop || 0,
    })),
    daily: transformForecastToDaily(forecast.list),
  };

  // Cache the transformed response
  cacheService.set(lat, lon, transformedData);

  return transformedData;
};

/**
 * Transform 3-hour forecast to daily forecast
 */
const transformForecastToDaily = (forecastList: any[]): any[] => {
  const dailyMap = new Map<string, any>();

  forecastList.forEach((item) => {
    const date = new Date(item.dt * 1000).toDateString();

    if (!dailyMap.has(date)) {
      dailyMap.set(date, {
        dt: item.dt,
        sunrise: 0,
        sunset: 0,
        moonrise: 0,
        moonset: 0,
        moon_phase: 0,
        temp: {
          day: item.main.temp,
          min: item.main.temp_min,
          max: item.main.temp_max,
          night: item.main.temp,
          eve: item.main.temp,
          morn: item.main.temp,
        },
        feels_like: {
          day: item.main.feels_like,
          night: item.main.feels_like,
          eve: item.main.feels_like,
          morn: item.main.feels_like,
        },
        pressure: item.main.pressure,
        humidity: item.main.humidity,
        dew_point: item.main.temp - ((100 - item.main.humidity) / 5),
        wind_speed: item.wind.speed,
        wind_deg: item.wind.deg,
        wind_gust: item.wind.gust,
        weather: item.weather,
        clouds: item.clouds.all,
        pop: item.pop || 0,
        uvi: 0,
      });
    } else {
      const existing = dailyMap.get(date);
      existing.temp.min = Math.min(existing.temp.min, item.main.temp_min);
      existing.temp.max = Math.max(existing.temp.max, item.main.temp_max);
      existing.pop = Math.max(existing.pop, item.pop || 0);
    }
  });

  return Array.from(dailyMap.values()).slice(0, 8);
};

/**
 * Search for cities by name using Geocoding API
 */
export const searchCities = async (
  query: string,
  limit: number = 5
): Promise<GeocodingResult[]> => {
  if (!query.trim()) {
    return [];
  }

  try {
    const response = await weatherApi.get<GeocodingResult[]>(
      `${WEATHER_API_GEO_URL}/direct`,
      {
        params: {
          q: query,
          limit,
          appid: WEATHER_API_KEY,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error('[Weather API] Search error:', error);
    throw error;
  }
};

/**
 * Get city name from coordinates using Reverse Geocoding
 */
export const reverseGeocode = async (
  lat: number,
  lon: number
): Promise<GeocodingResult | null> => {
  try {
    const response = await weatherApi.get<GeocodingResult[]>(
      `${WEATHER_API_GEO_URL}/reverse`,
      {
        params: {
          lat,
          lon,
          limit: 1,
          appid: WEATHER_API_KEY,
        },
      }
    );

    return response.data[0] || null;
  } catch (error) {
    console.error('[Weather API] Reverse geocode error:', error);
    return null;
  }
};

/**
 * Get user's current location
 */
export const getCurrentLocation = (): Promise<GeolocationPosition> => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported'));
      return;
    }

    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0,
    });
  });
};

/**
 * Fetch weather for user's current location
 */
export const fetchCurrentLocationWeather = async (): Promise<{
  location: GeocodingResult;
  weather: OneCallResponse;
}> => {
  const position = await getCurrentLocation();
  const { latitude: lat, longitude: lon } = position.coords;

  const [location, weather] = await Promise.all([
    reverseGeocode(lat, lon),
    fetchWeatherData(lat, lon),
  ]);

  if (!location) {
    throw new Error('Could not determine location name');
  }

  return { location, weather };
};

export default {
  fetchWeatherData,
  searchCities,
  reverseGeocode,
  getCurrentLocation,
  fetchCurrentLocationWeather,
};