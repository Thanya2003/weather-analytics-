import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Droplets, Wind, Eye, Star } from 'lucide-react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { WeatherIcon } from '../Common/WeatherIcon';
import type { CityWeather } from '../../types/weather';
import { formatTemperature, formatWindSpeed, formatHumidity, formatWeatherDescription, formatRelativeTime } from '../../utils/formatters';
import { useFavorites } from '../../hooks/useFavorites';

interface CityCardProps {
  cityWeather: CityWeather;
  onClick: () => void;
  onRetry?: () => void;
  index?: number;
}

export const CityCard: React.FC<CityCardProps> = ({ cityWeather, onClick, onRetry, index = 0 }) => {
  const { temperatureUnit } = useSelector((state: RootState) => state.settings);
  const { isFavorite, toggleFavoriteCity } = useFavorites();
  const { name, country, state, lat, lon, weather, lastUpdated, isLoading, error } = cityWeather;
  const isFav = isFavorite(lat, lon);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    toggleFavoriteCity(cityWeather);
  };

  if (error) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}
        style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-xl)', padding: '1.5rem', border: '1px solid rgba(239, 68, 68, 0.3)', minHeight: '200px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '1rem' }}>
        <p style={{ color: 'var(--error)', fontSize: 'var(--text-sm)' }}>{error}</p>
        {onRetry && (
          <button onClick={onRetry} style={{ padding: '0.5rem 1rem', background: 'var(--accent-gold)', color: 'var(--navy-900)', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer', fontWeight: 600 }}>Retry</button>
        )}
      </motion.div>
    );
  }

  if (!weather) return null;

  const current = weather.current;
  const weatherCode = current.weather[0]?.icon || '01d';
  const description = current.weather[0]?.description || 'Unknown';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}
      onClick={onClick}
      style={{
        background: 'var(--gradient-card)',
        borderRadius: 'var(--radius-xl)',
        padding: '1.5rem',
        border: '1px solid var(--border-primary)',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '200px',
      }}
    >
      {/* Loading overlay */}
      {isLoading && (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(10, 22, 40, 0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 5 }}>
          <div style={{ width: 24, height: 24, border: '3px solid var(--border-primary)', borderTopColor: 'var(--accent-gold)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        </div>
      )}

      {/* Background glow */}
      <div style={{ position: 'absolute', top: '-50%', right: '-30%', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(244, 185, 66, 0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <MapPin size={16} color="var(--accent-gold)" />
          <div>
            <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)' }}>{name}</h3>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{state ? `${state}, ` : ''}{country}</p>
          </div>
        </div>

        {/* IMPROVED: Larger touch target for star button */}
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleFavoriteClick}
          style={{
            background: isFav ? 'rgba(244, 185, 66, 0.25)' : 'rgba(107, 155, 212, 0.1)',
            border: `2px solid ${isFav ? 'var(--accent-gold)' : 'var(--border-secondary)'}`,
            borderRadius: '12px',
            padding: '12px', // Increased padding for better touch
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: '44px', // Minimum touch target size
            minHeight: '44px',
            transition: 'all 0.2s ease',
          }}
        >
          <Star
            size={20}
            color={isFav ? 'var(--accent-gold)' : 'var(--text-tertiary)'}
            fill={isFav ? 'var(--accent-gold)' : 'transparent'}
            strokeWidth={2}
          />
        </motion.button>
      </div>

      {/* Weather info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
        <WeatherIcon code={weatherCode} size={56} animated />
        <div>
          <p style={{ fontSize: '2.5rem', fontWeight: 300, color: 'var(--text-primary)', lineHeight: 1 }}>
            {formatTemperature(current.temp, temperatureUnit, false)}
          </p>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>
            {formatWeatherDescription(description)}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: '0.5rem', padding: '1rem', background: 'rgba(107, 155, 212, 0.08)', borderRadius: 'var(--radius-lg)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem', flex: 1, textAlign: 'center' }}>
          <Droplets size={18} color="var(--accent-blue)" />
          <span style={{ fontSize: 'var(--text-base)', color: 'var(--text-primary)', fontWeight: 600 }}>{formatHumidity(current.humidity)}</span>
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Humidity</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem', flex: 1, textAlign: 'center' }}>
          <Wind size={18} color="var(--accent-teal)" />
          <span style={{ fontSize: 'var(--text-base)', color: 'var(--text-primary)', fontWeight: 600 }}>{formatWindSpeed(current.wind_speed, temperatureUnit)}</span>
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Wind</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem', flex: 1, textAlign: 'center' }}>
          <Eye size={18} color="var(--accent-orange)" />
          <span style={{ fontSize: 'var(--text-base)', color: 'var(--text-primary)', fontWeight: 600 }}>{(current.visibility / 1000).toFixed(1)} km</span>
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Visibility</span>
        </div>
      </div>

      {/* Last updated */}
      {lastUpdated && (
        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: '0.875rem', textAlign: 'right' }}>
          Updated {formatRelativeTime(lastUpdated)}
        </p>
      )}
    </motion.div>
  );
};

export default CityCard;