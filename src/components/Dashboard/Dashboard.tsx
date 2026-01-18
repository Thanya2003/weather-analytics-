import React, { useEffect, useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, TrendingUp, Clock } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../../store/store';
import { fetchCityWeather, setSelectedCity } from '../../store/slices/weatherSlice';
import { CityCard } from '../CityCard';
import { DetailedView } from '../DetailedView';
import { SearchBar } from '../Search';
import { Settings } from '../Settings';
import { Layout } from '../Layout';
import { SkeletonCard } from '../Common/LoadingSpinner';
import { RateLimitWarning } from '../Common/RateLimitWarning';
import { DEFAULT_CITIES, REFRESH_INTERVAL } from '../../utils/constants';
import { generateCityId } from '../../utils/formatters';
import type { City, CityWeather, GeocodingResult } from '../../types/weather';
import { useFavorites } from '../../hooks/useFavorites';

export const Dashboard: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { citiesWeather, selectedCity, isRefreshing, error } = useSelector((state: RootState) => state.weather);
  const { autoRefresh, refreshInterval } = useSelector((state: RootState) => state.settings);
  const { favorites } = useFavorites();

  const [activeView, setActiveView] = useState<'dashboard' | 'favorites' | 'detailed'>('dashboard');
  const [searchOpen, setSearchOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [displayCities, setDisplayCities] = useState<City[]>([]);

  // Rate limit state
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [rateLimitRetryAfter, setRateLimitRetryAfter] = useState(60);

  // Check for rate limit errors
  useEffect(() => {
    if (error && (error.includes('429') || error.toLowerCase().includes('rate limit') || error.toLowerCase().includes('too many requests'))) {
      setIsRateLimited(true);
      setRateLimitRetryAfter(60); // Default 60 seconds
    }
  }, [error]);

  // Combine default cities with favorites
  useEffect(() => {
    const allCities = [...DEFAULT_CITIES];
    favorites.forEach((fav) => {
      const exists = allCities.some((c) => Math.abs(c.lat - fav.lat) < 0.01 && Math.abs(c.lon - fav.lon) < 0.01);
      if (!exists) allCities.push(fav);
    });
    setDisplayCities(allCities);
  }, [favorites]);

  // Fetch weather for all cities on mount
  useEffect(() => {
    if (isRateLimited) return; // Don't fetch if rate limited

    displayCities.forEach((city) => {
      if (!citiesWeather[city.id]) {
        dispatch(fetchCityWeather(city));
      }
    });
  }, [displayCities, dispatch, citiesWeather, isRateLimited]);

  // Auto-refresh
  useEffect(() => {
    if (!autoRefresh || isRateLimited) return;

    const interval = setInterval(() => {
      displayCities.forEach((city) => {
        dispatch(fetchCityWeather(city));
      });
    }, refreshInterval || REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval, displayCities, dispatch, isRateLimited]);

  const handleRefresh = useCallback(() => {
    if (isRateLimited) return;
    displayCities.forEach((city) => {
      dispatch(fetchCityWeather(city));
    });
  }, [displayCities, dispatch, isRateLimited]);

  const handleCityClick = useCallback((city: CityWeather) => {
    dispatch(setSelectedCity(city.id));
    setActiveView('detailed');
  }, [dispatch]);

  const handleCitySelect = useCallback((result: GeocodingResult) => {
    if (isRateLimited) return;

    const cityId = generateCityId(result.name, result.country, result.lat, result.lon);
    const newCity: City = { id: cityId, name: result.name, country: result.country, state: result.state, lat: result.lat, lon: result.lon, isFavorite: false };
    dispatch(fetchCityWeather(newCity));
    dispatch(setSelectedCity(cityId));
    setActiveView('detailed');
  }, [dispatch, isRateLimited]);

  const handleBack = useCallback(() => {
    dispatch(setSelectedCity(null));
    setActiveView('dashboard');
  }, [dispatch]);

  const handleSidebarCitySelect = useCallback((city: City) => {
    if (!citiesWeather[city.id] && !isRateLimited) {
      dispatch(fetchCityWeather(city));
    }
    dispatch(setSelectedCity(city.id));
    setActiveView('detailed');
  }, [dispatch, citiesWeather, isRateLimited]);

  const selectedCityWeather = selectedCity ? citiesWeather[selectedCity] : null;
  const filteredCities = activeView === 'favorites' ? displayCities.filter((c) => favorites.some((f) => f.id === c.id)) : displayCities;

  return (
    <>
      <Layout activeView={activeView} onViewChange={(view) => { setActiveView(view); dispatch(setSelectedCity(null)); }} onSearchClick={() => setSearchOpen(true)} onSettingsClick={() => setSettingsOpen(true)} onRefresh={handleRefresh} isRefreshing={isRefreshing} onCitySelect={handleSidebarCitySelect} selectedCityId={selectedCity}>

        {/* Rate Limit Warning */}
        <RateLimitWarning
          isRateLimited={isRateLimited}
          retryAfter={rateLimitRetryAfter}
          onDismiss={() => setIsRateLimited(false)}
          variant="banner"
        />

        <AnimatePresence mode="wait">
          {activeView === 'detailed' && selectedCityWeather ? (
            <motion.div key="detailed" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <DetailedView
                cityWeather={selectedCityWeather}
                onBack={handleBack}
                onRefresh={() => !isRateLimited && dispatch(fetchCityWeather(selectedCityWeather))}
              />
            </motion.div>
          ) : (
            <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div style={{ marginBottom: '2rem' }}>
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                  {activeView === 'favorites' ? <TrendingUp size={24} color="var(--accent-gold)" /> : <MapPin size={24} color="var(--accent-gold)" />}
                  <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
                    {activeView === 'favorites' ? 'Favorite Cities' : 'Weather Dashboard'}
                  </h1>
                </motion.div>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Clock size={14} /> Real-time weather updates • Auto-refresh every {(refreshInterval || REFRESH_INTERVAL) / 1000}s
                  {isRateLimited && <span style={{ color: 'var(--error)', marginLeft: '0.5rem' }}>• Rate limited</span>}
                </motion.p>
              </div>

              {filteredCities.length === 0 ? (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ padding: '4rem 2rem', textAlign: 'center', background: 'var(--bg-card)', borderRadius: 'var(--radius-xl)', border: '1px dashed var(--border-primary)' }}>
                  <TrendingUp size={48} color="var(--text-tertiary)" style={{ marginBottom: '1rem' }} />
                  <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>No favorite cities yet</h3>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>Star cities from the dashboard to add them to your favorites</p>
                </motion.div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
                  {filteredCities.map((city, index) => {
                    const cityWeather = citiesWeather[city.id];
                    if (!cityWeather) return <SkeletonCard key={city.id} />;
                    return <CityCard key={city.id} cityWeather={cityWeather} onClick={() => handleCityClick(cityWeather)} onRetry={() => !isRateLimited && dispatch(fetchCityWeather(city))} index={index} />;
                  })}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </Layout>

      <SearchBar isOpen={searchOpen} onClose={() => setSearchOpen(false)} onCitySelect={handleCitySelect} />
      <Settings isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
};

export default Dashboard;