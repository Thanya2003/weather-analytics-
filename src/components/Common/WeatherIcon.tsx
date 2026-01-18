import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Cloud, CloudRain, CloudSnow, CloudLightning, CloudFog, CloudSun, CloudMoon } from 'lucide-react';

interface WeatherIconProps {
  code: string;
  size?: number;
  animated?: boolean;
  className?: string;
}

const getIconComponent = (code: string) => {
  const iconMap: Record<string, React.ElementType> = {
    '01d': Sun, '01n': Moon, '02d': CloudSun, '02n': CloudMoon,
    '03d': Cloud, '03n': Cloud, '04d': Cloud, '04n': Cloud,
    '09d': CloudRain, '09n': CloudRain, '10d': CloudRain, '10n': CloudRain,
    '11d': CloudLightning, '11n': CloudLightning,
    '13d': CloudSnow, '13n': CloudSnow, '50d': CloudFog, '50n': CloudFog,
  };
  return iconMap[code] || Cloud;
};

const getIconColor = (code: string): string => {
  if (code.startsWith('01')) return '#f4b942';
  if (code.startsWith('02')) return '#9ec5e8';
  if (code.startsWith('03') || code.startsWith('04')) return '#6b9bd4';
  if (code.startsWith('09') || code.startsWith('10')) return '#3b82f6';
  if (code.startsWith('11')) return '#a855f7';
  if (code.startsWith('13')) return '#e5e7eb';
  if (code.startsWith('50')) return '#9ca3af';
  return '#6b9bd4';
};

export const WeatherIcon: React.FC<WeatherIconProps> = ({ code, size = 48, animated = true, className }) => {
  const IconComponent = getIconComponent(code);
  const color = getIconColor(code);

  if (animated) {
    return (
      <motion.div
        className={className}
        animate={{ y: [0, -3, 0], scale: [1, 1.02, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <IconComponent size={size} color={color} strokeWidth={1.5} style={{ filter: `drop-shadow(0 0 10px ${color}40)` }} />
      </motion.div>
    );
  }

  return (
    <div className={className} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <IconComponent size={size} color={color} strokeWidth={1.5} style={{ filter: `drop-shadow(0 0 10px ${color}40)` }} />
    </div>
  );
};

export const WeatherBadge: React.FC<{ code: string; description: string; size?: 'sm' | 'md' | 'lg' }> = ({ code, description, size = 'md' }) => {
  const sizeStyles = {
    sm: { iconSize: 16, fontSize: '0.75rem', padding: '0.25rem 0.5rem' },
    md: { iconSize: 20, fontSize: '0.875rem', padding: '0.375rem 0.75rem' },
    lg: { iconSize: 24, fontSize: '1rem', padding: '0.5rem 1rem' },
  };
  const { iconSize, fontSize, padding } = sizeStyles[size];

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding, background: 'rgba(107, 155, 212, 0.15)', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-primary)' }}>
      <WeatherIcon code={code} size={iconSize} animated={false} />
      <span style={{ color: 'var(--text-secondary)', fontSize, textTransform: 'capitalize' }}>{description}</span>
    </div>
  );
};

export const WeatherHeroIcon: React.FC<{ code: string; temp: number; unit?: string }> = ({ code, temp, unit = '°' }) => {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
      <WeatherIcon code={code} size={80} animated />
      <div style={{ display: 'flex', alignItems: 'flex-start' }}>
        <span style={{ fontSize: '4.5rem', fontWeight: 300, color: 'var(--text-primary)', lineHeight: 1 }}>{Math.round(temp)}</span>
        <span style={{ fontSize: '2rem', fontWeight: 300, color: 'var(--text-secondary)', marginTop: '0.5rem' }}>{unit}</span>
      </div>
    </motion.div>
  );
};

export const StatIcon: React.FC<{ type: string; size?: number; color?: string }> = ({ type, size = 20, color = 'var(--text-secondary)' }) => {
  const icons: Record<string, React.ElementType> = { humidity: CloudRain, wind: Cloud, rain: CloudRain, pressure: Cloud, uv: Sun, visibility: Sun };
  const Icon = icons[type] || Cloud;
  return <Icon size={size} color={color} strokeWidth={1.5} />;
};

export default WeatherIcon;