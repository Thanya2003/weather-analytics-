import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, CheckCircle, AlertTriangle, XCircle, RefreshCw } from 'lucide-react';

interface DataFreshnessProps {
  lastUpdated: number | null;
  maxAge?: number; // in milliseconds, default 60000 (60s)
  onRefresh?: () => void;
  isRefreshing?: boolean;
  variant?: 'badge' | 'banner' | 'minimal';
}

type FreshnessStatus = 'fresh' | 'stale' | 'old' | 'unknown';

export const DataFreshness: React.FC<DataFreshnessProps> = ({
  lastUpdated,
  maxAge = 60000,
  onRefresh,
  isRefreshing = false,
  variant = 'badge',
}) => {
  const [now, setNow] = useState(Date.now());
  const [status, setStatus] = useState<FreshnessStatus>('unknown');

  // Update every second
  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Calculate freshness status
  useEffect(() => {
    if (!lastUpdated) {
      setStatus('unknown');
      return;
    }

    const age = now - lastUpdated;
    
    if (age < maxAge) {
      setStatus('fresh');
    } else if (age < maxAge * 2) {
      setStatus('stale');
    } else {
      setStatus('old');
    }
  }, [lastUpdated, now, maxAge]);

  // Format time ago
  const getTimeAgo = (): string => {
    if (!lastUpdated) return 'Never';
    
    const seconds = Math.floor((now - lastUpdated) / 1000);
    
    if (seconds < 5) return 'Just now';
    if (seconds < 60) return `${seconds}s ago`;
    
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  // Status configurations
  const statusConfig = {
    fresh: {
      icon: CheckCircle,
      color: '#22c55e',
      bgColor: 'rgba(34, 197, 94, 0.15)',
      borderColor: 'rgba(34, 197, 94, 0.3)',
      label: 'Live',
      description: 'Data is up to date',
    },
    stale: {
      icon: AlertTriangle,
      color: '#f4b942',
      bgColor: 'rgba(244, 185, 66, 0.15)',
      borderColor: 'rgba(244, 185, 66, 0.3)',
      label: 'Updating',
      description: 'Data may be slightly outdated',
    },
    old: {
      icon: XCircle,
      color: '#ef4444',
      bgColor: 'rgba(239, 68, 68, 0.15)',
      borderColor: 'rgba(239, 68, 68, 0.3)',
      label: 'Outdated',
      description: 'Data needs refresh',
    },
    unknown: {
      icon: Clock,
      color: '#6b7280',
      bgColor: 'rgba(107, 114, 128, 0.15)',
      borderColor: 'rgba(107, 114, 128, 0.3)',
      label: 'Unknown',
      description: 'No data available',
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;
  const timeAgo = getTimeAgo();

  // Minimal variant - just a dot with tooltip
  if (variant === 'minimal') {
    return (
      <div 
        title={`${config.description} • Updated ${timeAgo}`}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.375rem',
          cursor: 'default',
        }}
      >
        <motion.div
          animate={status === 'fresh' ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: config.color,
            boxShadow: `0 0 8px ${config.color}`,
          }}
        />
        <span style={{ 
          fontSize: '0.75rem', 
          color: 'var(--text-muted)' 
        }}>
          {timeAgo}
        </span>
      </div>
    );
  }

  // Badge variant
  if (variant === 'badge') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.375rem 0.75rem',
          background: config.bgColor,
          border: `1px solid ${config.borderColor}`,
          borderRadius: '20px',
          cursor: onRefresh ? 'pointer' : 'default',
        }}
        onClick={onRefresh}
        whileHover={onRefresh ? { scale: 1.02 } : {}}
        whileTap={onRefresh ? { scale: 0.98 } : {}}
      >
        {/* Pulsing status indicator */}
        <div style={{ position: 'relative', display: 'flex' }}>
          <motion.div
            animate={status === 'fresh' ? { 
              scale: [1, 1.5, 1],
              opacity: [0.7, 0, 0.7]
            } : {}}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              position: 'absolute',
              inset: -2,
              borderRadius: '50%',
              background: config.color,
            }}
          />
          <Icon size={14} color={config.color} style={{ position: 'relative' }} />
        </div>

        <span style={{ 
          fontSize: '0.75rem', 
          fontWeight: 600, 
          color: config.color 
        }}>
          {config.label}
        </span>

        <span style={{ 
          fontSize: '0.6875rem', 
          color: 'var(--text-muted)',
          borderLeft: '1px solid var(--border-secondary)',
          paddingLeft: '0.5rem',
        }}>
          {timeAgo}
        </span>

        {onRefresh && (
          <motion.div
            animate={isRefreshing ? { rotate: 360 } : {}}
            transition={{ duration: 1, repeat: isRefreshing ? Infinity : 0, ease: 'linear' }}
          >
            <RefreshCw size={12} color="var(--text-tertiary)" />
          </motion.div>
        )}
      </motion.div>
    );
  }

  // Banner variant - full width notification
  return (
    <AnimatePresence>
      {(status === 'stale' || status === 'old') && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          style={{
            background: config.bgColor,
            border: `1px solid ${config.borderColor}`,
            borderRadius: '12px',
            padding: '0.875rem 1rem',
            marginBottom: '1rem',
          }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: '10px',
                background: `${config.color}20`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Icon size={20} color={config.color} />
              </div>
              <div>
                <p style={{ 
                  fontSize: '0.875rem', 
                  fontWeight: 600, 
                  color: 'var(--text-primary)',
                  marginBottom: '0.125rem',
                }}>
                  {config.description}
                </p>
                <p style={{ 
                  fontSize: '0.75rem', 
                  color: 'var(--text-muted)' 
                }}>
                  Last updated {timeAgo}
                </p>
              </div>
            </div>

            {onRefresh && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onRefresh}
                disabled={isRefreshing}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.5rem 1rem',
                  background: config.color,
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  cursor: isRefreshing ? 'not-allowed' : 'pointer',
                  opacity: isRefreshing ? 0.7 : 1,
                }}
              >
                <motion.div
                  animate={isRefreshing ? { rotate: 360 } : {}}
                  transition={{ duration: 1, repeat: isRefreshing ? Infinity : 0, ease: 'linear' }}
                >
                  <RefreshCw size={14} />
                </motion.div>
                {isRefreshing ? 'Refreshing...' : 'Refresh Now'}
              </motion.button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DataFreshness;