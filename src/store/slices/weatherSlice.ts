import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { fetchWeatherData } from '../../services/weatherApi';
import type { City, CityWeather, OneCallResponse } from '../../types/weather';

interface WeatherState {
  citiesWeather: Record<string, CityWeather>;
  selectedCity: string | null;
  isRefreshing: boolean;
  lastGlobalRefresh: number | null;
  error: string | null;
}

const initialState: WeatherState = {
  citiesWeather: {},
  selectedCity: null,
  isRefreshing: false,
  lastGlobalRefresh: null,
  error: null,
};

export const fetchCityWeather = createAsyncThunk(
  'weather/fetchCityWeather',
  async (city: City, { rejectWithValue }) => {
    try {
      const weather = await fetchWeatherData(city.lat, city.lon);
      return { city, weather };
    } catch (error) {
      return rejectWithValue({
        cityId: city.id,
        error: error instanceof Error ? error.message : 'Failed to fetch weather',
      });
    }
  }
);

export const fetchMultipleCitiesWeather = createAsyncThunk(
  'weather/fetchMultipleCitiesWeather',
  async (cities: City[], { dispatch }) => {
    const results = await Promise.allSettled(
      cities.map((city) => dispatch(fetchCityWeather(city)).unwrap())
    );
    
    const successful = results
      .filter((r): r is PromiseFulfilledResult<{ city: City; weather: OneCallResponse }> => 
        r.status === 'fulfilled'
      )
      .map((r) => r.value);
    
    return successful;
  }
);

export const refreshAllWeather = createAsyncThunk(
  'weather/refreshAll',
  async (cities: City[], { dispatch }) => {
    return dispatch(fetchMultipleCitiesWeather(cities)).unwrap();
  }
);

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    setSelectedCity: (state, action: PayloadAction<string | null>) => {
      state.selectedCity = action.payload;
    },
    
    clearCityWeather: (state, action: PayloadAction<string>) => {
      delete state.citiesWeather[action.payload];
    },
    
    clearAllWeather: (state) => {
      state.citiesWeather = {};
      state.lastGlobalRefresh = null;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    updateCityWeather: (
      state,
      action: PayloadAction<{ cityId: string; weather: OneCallResponse }>
    ) => {
      const { cityId, weather } = action.payload;
      if (state.citiesWeather[cityId]) {
        state.citiesWeather[cityId].weather = weather;
        state.citiesWeather[cityId].lastUpdated = Date.now();
        state.citiesWeather[cityId].error = null;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCityWeather.pending, (state, action) => {
        const cityId = action.meta.arg.id;
        if (!state.citiesWeather[cityId]) {
          state.citiesWeather[cityId] = {
            ...action.meta.arg,
            weather: null,
            lastUpdated: null,
            isLoading: true,
            error: null,
          };
        } else {
          state.citiesWeather[cityId].isLoading = true;
          state.citiesWeather[cityId].error = null;
        }
      })
      .addCase(fetchCityWeather.fulfilled, (state, action) => {
        const { city, weather } = action.payload;
        state.citiesWeather[city.id] = {
          ...city,
          weather,
          lastUpdated: Date.now(),
          isLoading: false,
          error: null,
        };
      })
      .addCase(fetchCityWeather.rejected, (state, action) => {
        const payload = action.payload as { cityId: string; error: string } | undefined;
        if (payload) {
          const { cityId, error } = payload;
          if (state.citiesWeather[cityId]) {
            state.citiesWeather[cityId].isLoading = false;
            state.citiesWeather[cityId].error = error;
          }
        }
      })
      .addCase(fetchMultipleCitiesWeather.pending, (state) => {
        state.isRefreshing = true;
        state.error = null;
      })
      .addCase(fetchMultipleCitiesWeather.fulfilled, (state) => {
        state.isRefreshing = false;
        state.lastGlobalRefresh = Date.now();
      })
      .addCase(fetchMultipleCitiesWeather.rejected, (state, action) => {
        state.isRefreshing = false;
        state.error = action.error.message || 'Failed to fetch weather data';
      })
      .addCase(refreshAllWeather.pending, (state) => {
        state.isRefreshing = true;
      })
      .addCase(refreshAllWeather.fulfilled, (state) => {
        state.isRefreshing = false;
        state.lastGlobalRefresh = Date.now();
      })
      .addCase(refreshAllWeather.rejected, (state, action) => {
        state.isRefreshing = false;
        state.error = action.error.message || 'Failed to refresh weather';
      });
  },
});

export const {
  setSelectedCity,
  clearCityWeather,
  clearAllWeather,
  setError,
  updateCityWeather,
} = weatherSlice.actions;

export default weatherSlice.reducer;