import React from 'react';
import { motion } from 'framer-motion';

interface WindCompassProps {
  degrees: number;
  speed: number;
  unit?: 'km/h' | 'mph';
  size?: 'sm' | 'md' | 'lg';
}

export const WindCompass: React.FC<WindCompassProps> = ({ 
  degrees, 
  speed, 
  unit = 'km/h',
  size = 'md' 
}) => {
  const sizes = {
    sm: { container: 80, arrow: 24, font: '0.625rem', speedFont: '0.875rem' },
    md: { container: 120, arrow: 32, font: '0.6875rem', speedFont: '1.125rem' },
    lg: { container: 160, arrow: 40, font: '0.75rem', speedFont: '1.5rem' },
  };

  const { container, arrow, font, speedFont } = sizes[size];
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  
  // Get cardinal direction from degrees
  const getCardinalDirection = (deg: number): string => {
    const index = Math.round(deg / 45) % 8;
    return directions[index];
  };

  const cardinalDir = getCardinalDirection(degrees);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '0.75rem',
    }}>
      {/* Compass Container */}
      <div style={{
        position: 'relative',
        width: container,
        height: container,
        borderRadius: '50%',
        background: 'linear-gradient(145deg, rgba(107, 155, 212, 0.1) 0%, rgba(15, 39, 68, 0.4) 100%)',
        border: '2px solid rgba(107, 155, 212, 0.3)',
        boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.3), 0 4px 20px rgba(0,0,0,0.2)',
      }}>
        {/* Compass markings */}
        {directions.map((dir, index) => {
          const angle = index * 45 - 90; // Start from top (N)
          const radians = (angle * Math.PI) / 180;
          const radius = container / 2 - 12;
          const x = Math.cos(radians) * radius + container / 2;
          const y = Math.sin(radians) * radius + container / 2;
          const isCardinal = index % 2 === 0;
          
          return (
            <span
              key={dir}
              style={{
                position: 'absolute',
                left: x,
                top: y,
                transform: 'translate(-50%, -50%)',
                fontSize: font,
                fontWeight: isCardinal ? 700 : 400,
                color: dir === cardinalDir 
                  ? 'var(--accent-gold)' 
                  : isCardinal 
                    ? 'var(--text-secondary)' 
                    : 'var(--text-muted)',
                textShadow: dir === cardinalDir ? '0 0 10px var(--accent-gold)' : 'none',
              }}
            >
              {dir}
            </span>
          );
        })}

        {/* Tick marks */}
        {Array.from({ length: 36 }).map((_, i) => {
          const angle = i * 10;
          const isMajor = i % 9 === 0;
          const isMinor = i % 3 === 0;
          
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: isMajor ? 2 : 1,
                height: isMajor ? 8 : isMinor ? 5 : 3,
                background: isMajor 
                  ? 'var(--text-tertiary)' 
                  : 'rgba(107, 155, 212, 0.3)',
                transformOrigin: 'center top',
                transform: `translateX(-50%) rotate(${angle}deg) translateY(-${container / 2 - 4}px)`,
              }}
            />
          );
        })}

        {/* Center circle */}
        <div style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: container * 0.35,
          height: container * 0.35,
          borderRadius: '50%',
          background: 'linear-gradient(145deg, var(--navy-700) 0%, var(--navy-800) 100%)',
          border: '2px solid rgba(107, 155, 212, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
        }}>
          <span style={{ 
            fontSize: speedFont, 
            fontWeight: 700, 
            color: 'var(--accent-teal)',
            lineHeight: 1,
          }}>
            {speed}
          </span>
          <span style={{ 
            fontSize: font, 
            color: 'var(--text-muted)',
            marginTop: 2,
          }}>
            {unit}
          </span>
        </div>

        {/* Wind direction arrow */}
        <motion.div
          initial={{ rotate: 0 }}
          animate={{ rotate: degrees }}
          transition={{ type: 'spring', stiffness: 100, damping: 15 }}
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            width: arrow,
            height: container * 0.7,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            pointerEvents: 'none',
          }}
        >
          {/* Arrow head (points to where wind is going) */}
          <svg 
            width={arrow} 
            height={arrow * 1.2} 
            viewBox="0 0 24 30"
            style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}
          >
            <defs>
              <linearGradient id="arrowGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f4b942" />
                <stop offset="100%" stopColor="#f97316" />
              </linearGradient>
            </defs>
            <path 
              d="M12 0 L24 24 L12 18 L0 24 Z" 
              fill="url(#arrowGradient)"
            />
          </svg>
          
          {/* Arrow tail */}
          <div style={{
            flex: 1,
            width: 4,
            background: 'linear-gradient(180deg, #f97316 0%, rgba(249, 115, 22, 0.3) 100%)',
            borderRadius: '0 0 2px 2px',
            marginTop: -4,
          }} />
        </motion.div>
      </div>

      {/* Direction label */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.375rem 0.75rem',
        background: 'rgba(107, 155, 212, 0.1)',
        borderRadius: '20px',
        border: '1px solid var(--border-secondary)',
      }}>
        <span style={{ 
          fontSize: '0.8125rem', 
          color: 'var(--text-tertiary)' 
        }}>
          Wind from
        </span>
        <span style={{ 
          fontSize: '0.875rem', 
          fontWeight: 600, 
          color: 'var(--accent-gold)' 
        }}>
          {cardinalDir}
        </span>
        <span style={{ 
          fontSize: '0.75rem', 
          color: 'var(--text-muted)' 
        }}>
          ({degrees}°)
        </span>
      </div>
    </div>
  );
};

export default WindCompass;