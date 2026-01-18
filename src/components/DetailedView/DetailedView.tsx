import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, Droplets, Eye, Gauge, Sun, Thermometer } from 'lucide-react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { WeatherIcon } from '../Common/WeatherIcon';
import { WindCompass } from '../Common/WindCompass';
import { TemperatureChart } from '../Charts/TemperatureChart';
import { PrecipitationChart } from '../Charts/PrecipitationChart';
import { WindChart } from '../Charts/WindChart';
import type { CityWeather } from '../../types/weather';
import { formatTemperature, formatHumidity, formatPressure, formatUVIndex, formatWeatherDescription, formatTime } from '../../utils/formatters';
import { useFavorites } from '../../hooks/useFavorites';
import { format, fromUnixTime, isToday } from 'date-fns';
import { DataFreshness } from '../Common/DataFreshness';

interface DetailedViewProps {
  cityWeather: CityWeather;
  onBack: () => void;
  onRefresh?: () => void;
}

export const DetailedView: React.FC<DetailedViewProps> = ({ cityWeather, onBack, onRefresh }) => {
  const { temperatureUnit } = useSelector((state: RootState) => state.settings);
  const { isFavorite, toggleFavoriteCity } = useFavorites();
  const { name, country, state, lat, lon, weather } = cityWeather;
  const isFav = isFavorite(lat, lon);

  if (!weather) return null;

  const { current, hourly, daily } = weather;
  const weatherCode = current.weather[0]?.icon || '01d';
  const description = current.weather[0]?.description || 'Unknown';
  const uvInfo = formatUVIndex(current.uvi);

  const windSpeed = temperatureUnit === 'fahrenheit' ? Math.round(current.wind_speed * 2.237) : Math.round(current.wind_speed * 3.6);
  const windUnit = temperatureUnit === 'fahrenheit' ? 'mph' : 'km/h';



  const handleFavoriteClick = () => {
    toggleFavoriteCity(cityWeather);
  };

  const stats = [
    { icon: Droplets, label: 'Humidity', value: formatHumidity(current.humidity), color: 'var(--accent-blue)' },
    { icon: Gauge, label: 'Pressure', value: formatPressure(current.pressure), color: 'var(--accent-purple)' },
    { icon: Eye, label: 'Visibility', value: `${(current.visibility / 1000).toFixed(1)} km`, color: 'var(--accent-orange)' },
    { icon: Sun, label: 'UV Index', value: uvInfo.value, subtext: uvInfo.level, color: uvInfo.color },
    { icon: Thermometer, label: 'Feels Like', value: formatTemperature(current.feels_like, temperatureUnit), color: 'var(--accent-gold)' },
  ];

  // Format day name properly
  const formatDayName = (timestamp: number): string => {
    const date = fromUnixTime(timestamp);
    if (isToday(date)) return 'Today';
    return format(date, 'EEE');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {/* Header with Back, Title, and Favorite */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button onClick={onBack} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-primary)', borderRadius: '12px', padding: '0.75rem', cursor: 'pointer', color: 'var(--text-primary)' }}>
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {name}
              <button onClick={handleFavoriteClick} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}>
                <Star size={24} fill={isFav ? 'var(--accent-gold)' : 'transparent'} color={isFav ? 'var(--accent-gold)' : 'var(--text-tertiary)'} />
              </button>
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>{state ? `${state}, ` : ''}{country}</p>
              <DataFreshness lastUpdated={cityWeather.lastUpdated} variant="minimal" />
            </div>
          </div>
        </div>
      </div>

      {/* Current Weather Hero with Wind Compass */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        style={{ background: 'var(--gradient-card)', borderRadius: 'var(--radius-2xl)', padding: '2rem', border: '1px solid var(--border-primary)', marginBottom: '1.5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-30%', right: '-10%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(244, 185, 66, 0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <WeatherIcon code={weatherCode} size={100} animated />
            <div>
              <p style={{ fontSize: '4rem', fontWeight: 300, color: 'var(--text-primary)', lineHeight: 1 }}>{formatTemperature(current.temp, temperatureUnit)}</p>
              <p style={{ fontSize: 'var(--text-lg)', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{formatWeatherDescription(description)}</p>
            </div>
          </div>

          <WindCompass degrees={current.wind_deg} speed={windSpeed} unit={windUnit} size="md" />

          <div style={{ display: 'flex', gap: '2rem' }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>Sunrise</p>
              <p style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--accent-gold)' }}>{formatTime(current.sunrise)}</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>Sunset</p>
              <p style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--accent-orange)' }}>{formatTime(current.sunset)}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {stats.map((stat) => (
          <div key={stat.label} style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-xl)', padding: '1.25rem', border: '1px solid var(--border-primary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <stat.icon size={18} color={stat.color} />
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>{stat.label}</span>
            </div>
            <p style={{ fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--text-primary)' }}>{stat.value}</p>
            {stat.subtext && <p style={{ fontSize: 'var(--text-xs)', color: stat.color, marginTop: '0.25rem' }}>{stat.subtext}</p>}
          </div>
        ))}
      </motion.div>

      {/* Extended 8-Day Forecast */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-xl)', padding: '1.5rem', border: '1px solid var(--border-primary)', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)' }}>8-Day Forecast</h3>
          <DataFreshness lastUpdated={cityWeather.lastUpdated} onRefresh={onRefresh} />
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', width: '100%' }}>
          {daily.slice(0, 8).map((day, index) => {
            const dayName = formatDayName(day.dt);
            const isCurrentDay = index === 0;

            return (
              <div key={day.dt} style={{
                flex: 1,
                padding: '1rem 0.5rem',
                background: isCurrentDay ? 'rgba(244, 185, 66, 0.1)' : 'rgba(107, 155, 212, 0.05)',
                borderRadius: 'var(--radius-lg)',
                textAlign: 'center',
                border: isCurrentDay ? '1px solid var(--accent-gold)' : '1px solid transparent'
              }}>
                <p style={{
                  fontSize: 'var(--text-sm)',
                  fontWeight: 600,
                  color: isCurrentDay ? 'var(--accent-gold)' : 'var(--text-primary)',
                  marginBottom: '0.75rem'
                }}>
                  {dayName}
                </p>
                <WeatherIcon code={day.weather[0]?.icon || '01d'} size={36} animated={false} />
                <div style={{ marginTop: '0.75rem' }}>
                  {/* High temperature with label */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem', marginBottom: '0.375rem' }}>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--accent-orange)', fontWeight: 600 }}>High</span>
                    <span style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {formatTemperature(day.temp.max, temperatureUnit)}
                    </span>
                  </div>
                  {/* Low temperature with label */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--accent-blue)', fontWeight: 600 }}>Low</span>
                    <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
                      {formatTemperature(day.temp.min, temperatureUnit)}
                    </span>
                  </div>
                </div>
                {/* Rain probability if > 0 */}
                {day.pop > 0 && (
                  <p style={{
                    fontSize: 'var(--text-xs)',
                    color: 'var(--accent-blue)',
                    marginTop: '0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.25rem'
                  }}>
                    <Droplets size={10} />
                    {Math.round(day.pop * 100)}%
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Charts */}
      <div style={{ display: 'grid', gap: '1.5rem' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <TemperatureChart data={hourly} dailyData={daily} />
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <PrecipitationChart data={hourly} />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <WindChart data={hourly} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default DetailedView;