import React from 'react';
import { motion } from 'framer-motion';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  text?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  color = 'var(--accent-gold)',
  text,
}) => {
  const sizeMap = {
    sm: 24,
    md: 40,
    lg: 64,
  };

  const spinnerSize = sizeMap[size];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1rem',
      }}
    >
      <motion.div
        style={{
          width: spinnerSize,
          height: spinnerSize,
          borderRadius: '50%',
          border: `3px solid rgba(107, 155, 212, 0.2)`,
          borderTopColor: color,
        }}
        animate={{ rotate: 360 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      {text && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            color: 'var(--text-secondary)',
            fontSize: 'var(--text-sm)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          {text}
        </motion.p>
      )}
    </div>
  );
};

// Full screen loader
export const FullScreenLoader: React.FC<{ text?: string }> = ({ text = 'Loading...' }) => {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--bg-primary)',
        zIndex: 9999,
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
        }}
      >
        <LoadingSpinner size="lg" />
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            color: 'var(--text-secondary)',
            fontSize: 'var(--text-base)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          {text}
        </motion.p>
      </motion.div>
    </div>
  );
};

// Skeleton loader for cards
export const SkeletonCard: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div
      className={className}
      style={{
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-xl)',
        padding: '1.5rem',
        border: '1px solid var(--border-primary)',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        {/* Title skeleton */}
        <div
          className="skeleton"
          style={{ height: '24px', width: '60%', borderRadius: '8px' }}
        />
        {/* Temperature skeleton */}
        <div
          className="skeleton"
          style={{ height: '48px', width: '40%', borderRadius: '8px' }}
        />
        {/* Details skeleton */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div
            className="skeleton"
            style={{ height: '20px', width: '30%', borderRadius: '6px' }}
          />
          <div
            className="skeleton"
            style={{ height: '20px', width: '30%', borderRadius: '6px' }}
          />
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;