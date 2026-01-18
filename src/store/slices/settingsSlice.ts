import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { storage } from '../../utils/helpers';
import { STORAGE_KEYS } from '../../utils/constants';
import type { TemperatureUnit } from '../../types/weather';

interface SettingsState {
  temperatureUnit: TemperatureUnit;
  theme: 'dark' | 'light';
  autoRefresh: boolean;
  refreshInterval: number;
  showAnimations: boolean;
}

const loadSettings = (): Partial<SettingsState> => {
  return storage.get<Partial<SettingsState>>(STORAGE_KEYS.settings, {});
};

const defaultSettings: SettingsState = {
  temperatureUnit: 'celsius',
  theme: 'dark',
  autoRefresh: true,
  refreshInterval: 60000,
  showAnimations: true,
};

const savedSettings = loadSettings();

const initialState: SettingsState = {
  ...defaultSettings,
  ...savedSettings,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setTemperatureUnit: (state, action: PayloadAction<TemperatureUnit>) => {
      state.temperatureUnit = action.payload;
      storage.set(STORAGE_KEYS.settings, state);
    },
    
    toggleTemperatureUnit: (state) => {
      state.temperatureUnit = state.temperatureUnit === 'celsius' ? 'fahrenheit' : 'celsius';
      storage.set(STORAGE_KEYS.settings, state);
    },
    
    setTheme: (state, action: PayloadAction<'dark' | 'light'>) => {
      state.theme = action.payload;
      storage.set(STORAGE_KEYS.settings, state);
    },
    
    toggleTheme: (state) => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      storage.set(STORAGE_KEYS.settings, state);
    },
    
    setAutoRefresh: (state, action: PayloadAction<boolean>) => {
      state.autoRefresh = action.payload;
      storage.set(STORAGE_KEYS.settings, state);
    },
    
    setRefreshInterval: (state, action: PayloadAction<number>) => {
      state.refreshInterval = action.payload;
      storage.set(STORAGE_KEYS.settings, state);
    },
    
    setShowAnimations: (state, action: PayloadAction<boolean>) => {
      state.showAnimations = action.payload;
      storage.set(STORAGE_KEYS.settings, state);
    },
    
    resetSettings: (state) => {
      Object.assign(state, defaultSettings);
      storage.set(STORAGE_KEYS.settings, state);
    },
    
    loadSettingsFromStorage: (state) => {
      const saved = loadSettings();
      Object.assign(state, { ...defaultSettings, ...saved });
    },
  },
});

export const {
  setTemperatureUnit,
  toggleTemperatureUnit,
  setTheme,
  toggleTheme,
  setAutoRefresh,
  setRefreshInterval,
  setShowAnimations,
  resetSettings,
  loadSettingsFromStorage,
} = settingsSlice.actions;

export default settingsSlice.reducer;