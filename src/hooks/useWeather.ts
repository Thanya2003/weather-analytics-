import { useCallback, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store/store';
import {
  fetchCityWeather,
  fetchMultipleCitiesWeather,
  setSelectedCity,
  clearCityWeather,
} from '../store/slices/weatherSlice';
import type { City, CityWeather } from '../types/weather';
import { REFRESH_INTERVAL } from '../utils/constants';

export function useWeather() {
  const dispatch = useDispatch<AppDispatch>();
  const refreshIntervalRef = useRef<number | null>(null);
  
  const {
    citiesWeather,
    selectedCity,
    isRefreshing,
    lastGlobalRefresh,
    error,
  } = useSelector((state: RootState) => state.weather);
  
  const { temperatureUnit, autoRefresh, refreshInterval } = useSelector(
    (state: RootState) => state.settings
  );

  const fetchWeather = useCallback(
    async (city: City) => {
      return dispatch(fetchCityWeather(city)).unwrap();
    },
    [dispatch]
  );

  const fetchWeatherForCities = useCallback(
    async (cities: City[]) => {
      return dispatch(fetchMultipleCitiesWeather(cities)).unwrap();
    },
    [dispatch]
  );

  const getCityWeather = useCallback(
    (cityId: string): CityWeather | undefined => {
      return citiesWeather[cityId];
    },
    [citiesWeather]
  );

  const getSelectedCityWeather = useCallback((): CityWeather | undefined => {
    if (!selectedCity) return undefined;
    return citiesWeather[selectedCity];
  }, [citiesWeather, selectedCity]);

  const selectCity = useCallback(
    (cityId: string | null) => {
      dispatch(setSelectedCity(cityId));
    },
    [dispatch]
  );

  const clearWeather = useCallback(
    (cityId: string) => {
      dispatch(clearCityWeather(cityId));
    },
    [dispatch]
  );

  const needsRefresh = useCallback(
    (cityId: string): boolean => {
      const cityWeather = citiesWeather[cityId];
      if (!cityWeather?.lastUpdated) return true;
      return Date.now() - cityWeather.lastUpdated > refreshInterval;
    },
    [citiesWeather, refreshInterval]
  );

  const getAllCitiesWeather = useCallback((): CityWeather[] => {
    return Object.values(citiesWeather);
  }, [citiesWeather]);

  const setupAutoRefresh = useCallback(
    (cities: City[]) => {
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
      }

      if (!autoRefresh || cities.length === 0) return;

      refreshIntervalRef.current = window.setInterval(() => {
        dispatch(fetchMultipleCitiesWeather(cities));
      }, refreshInterval || REFRESH_INTERVAL);

      return () => {
        if (refreshIntervalRef.current) {
          clearInterval(refreshIntervalRef.current);
        }
      };
    },
    [dispatch, autoRefresh, refreshInterval]
  );

  useEffect(() => {
    return () => {
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
      }
    };
  }, []);

  return {
    citiesWeather,
    selectedCity,
    isRefreshing,
    lastGlobalRefresh,
    error,
    temperatureUnit,
    fetchWeather,
    fetchWeatherForCities,
    getCityWeather,
    getSelectedCityWeather,
    selectCity,
    clearWeather,
    needsRefresh,
    getAllCitiesWeather,
    setupAutoRefresh,
  };
}

export default useWeather;