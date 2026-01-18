import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X, Clock, Zap, Info } from 'lucide-react';

interface RateLimitWarningProps {
  isRateLimited: boolean;
  retryAfter?: number; // seconds until retry
  requestsRemaining?: number;
  requestsLimit?: number;
  onDismiss?: () => void;
  variant?: 'toast' | 'banner' | 'modal';
}

export const RateLimitWarning: React.FC<RateLimitWarningProps> = ({
  isRateLimited,
  retryAfter = 60,
  requestsRemaining,
  requestsLimit,
  onDismiss,
  variant = 'banner',
}) => {
  const [countdown, setCountdown] = useState(retryAfter);
  const [isVisible, setIsVisible] = useState(isRateLimited);

  // Countdown timer
  useEffect(() => {
    if (!isRateLimited) {
      setIsVisible(false);
      return;
    }

    setIsVisible(true);
    setCountdown(retryAfter);

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsVisible(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRateLimited, retryAfter]);

  const formatTime = (seconds: number): string => {
    if (seconds < 60) return `${seconds}s`;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const handleDismiss = () => {
    setIsVisible(false);
    onDismiss?.();
  };

  // Usage percentage
  const usagePercent = requestsRemaining !== undefined && requestsLimit 
    ? Math.round(((requestsLimit - requestsRemaining) / requestsLimit) * 100)
    : null;

  // Toast variant
  if (variant === 'toast') {
    return (
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            style={{
              position: 'fixed',
              bottom: '2rem',
              left: '50%',
              zIndex: 1000,
              background: 'rgba(239, 68, 68, 0.95)',
              backdropFilter: 'blur(10px)',
              borderRadius: '12px',
              padding: '1rem 1.5rem',
              boxShadow: '0 10px 40px rgba(239, 68, 68, 0.3)',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              maxWidth: '90vw',
            }}
          >
            <AlertTriangle size={24} color="#fff" />
            <div>
              <p style={{ 
                color: '#fff', 
                fontWeight: 600, 
                fontSize: '0.9375rem',
                marginBottom: '0.25rem'
              }}>
                Rate Limit Reached
              </p>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.8125rem' }}>
                Retry in {formatTime(countdown)}
              </p>
            </div>
            <button
              onClick={handleDismiss}
              style={{
                background: 'rgba(255,255,255,0.2)',
                border: 'none',
                borderRadius: '6px',
                padding: '0.375rem',
                cursor: 'pointer',
                display: 'flex',
              }}
            >
              <X size={16} color="#fff" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  // Banner variant
  if (variant === 'banner') {
    return (
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.15) 0%, rgba(239, 68, 68, 0.05) 100%)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '16px',
              padding: '1.25rem',
              marginBottom: '1.5rem',
              overflow: 'hidden',
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '1rem',
            }}>
              <div style={{ display: 'flex', gap: '1rem', flex: 1 }}>
                {/* Icon */}
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: '12px',
                  background: 'rgba(239, 68, 68, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Zap size={24} color="#ef4444" />
                </div>

                {/* Content */}
                <div style={{ flex: 1 }}>
                  <h4 style={{
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: '#ef4444',
                    marginBottom: '0.375rem',
                  }}>
                    API Rate Limit Reached
                  </h4>
                  <p style={{
                    fontSize: '0.875rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '1rem',
                    lineHeight: 1.5,
                  }}>
                    You've made too many requests. Weather data will automatically refresh when the limit resets.
                  </p>

                  {/* Countdown and stats */}
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '1rem',
                  }}>
                    {/* Countdown timer */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.5rem 0.875rem',
                      background: 'var(--bg-card)',
                      borderRadius: '8px',
                      border: '1px solid var(--border-primary)',
                    }}>
                      <Clock size={16} color="#ef4444" />
                      <span style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>
                        Retry in:
                      </span>
                      <span style={{ 
                        fontSize: '0.9375rem', 
                        fontWeight: 700, 
                        color: '#ef4444',
                        fontFamily: 'var(--font-mono)',
                      }}>
                        {formatTime(countdown)}
                      </span>
                    </div>

                    {/* Usage stats */}
                    {usagePercent !== null && (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.5rem 0.875rem',
                        background: 'var(--bg-card)',
                        borderRadius: '8px',
                        border: '1px solid var(--border-primary)',
                      }}>
                        <div style={{
                          width: 80,
                          height: 6,
                          background: 'rgba(107, 155, 212, 0.2)',
                          borderRadius: '3px',
                          overflow: 'hidden',
                        }}>
                          <div style={{
                            width: `${usagePercent}%`,
                            height: '100%',
                            background: usagePercent > 90 ? '#ef4444' : usagePercent > 70 ? '#f4b942' : '#22c55e',
                            borderRadius: '3px',
                          }} />
                        </div>
                        <span style={{ 
                          fontSize: '0.8125rem', 
                          color: 'var(--text-muted)' 
                        }}>
                          {requestsRemaining}/{requestsLimit} requests
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Dismiss button */}
              {onDismiss && (
                <button
                  onClick={handleDismiss}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    padding: '0.375rem',
                    cursor: 'pointer',
                    borderRadius: '6px',
                  }}
                >
                  <X size={18} color="var(--text-muted)" />
                </button>
              )}
            </div>

            {/* Tips */}
            <div style={{
              marginTop: '1rem',
              padding: '0.75rem 1rem',
              background: 'rgba(107, 155, 212, 0.1)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.625rem',
            }}>
              <Info size={16} color="var(--accent-blue)" style={{ marginTop: 2, flexShrink: 0 }} />
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', lineHeight: 1.5 }}>
                <strong>Tip:</strong> Reduce API calls by increasing the auto-refresh interval in Settings, 
                or use cached data when available.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  // Modal variant
  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleDismiss}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.6)',
              backdropFilter: 'blur(4px)',
              zIndex: 1000,
            }}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 1001,
              background: 'var(--bg-card)',
              borderRadius: '20px',
              padding: '2rem',
              maxWidth: '400px',
              width: '90vw',
              border: '1px solid var(--border-primary)',
              boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
              textAlign: 'center',
            }}
          >
            {/* Warning icon */}
            <div style={{
              width: 64,
              height: 64,
              margin: '0 auto 1.5rem',
              borderRadius: '50%',
              background: 'rgba(239, 68, 68, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <motion.div
                animate={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
              >
                <AlertTriangle size={32} color="#ef4444" />
              </motion.div>
            </div>

            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '0.5rem',
            }}>
              Rate Limit Exceeded
            </h3>

            <p style={{
              fontSize: '0.9375rem',
              color: 'var(--text-secondary)',
              marginBottom: '1.5rem',
              lineHeight: 1.6,
            }}>
              Too many requests have been made to the weather API. Please wait before trying again.
            </p>

            {/* Countdown */}
            <div style={{
              padding: '1.25rem',
              background: 'rgba(239, 68, 68, 0.1)',
              borderRadius: '12px',
              marginBottom: '1.5rem',
            }}>
              <p style={{ 
                fontSize: '0.8125rem', 
                color: 'var(--text-muted)',
                marginBottom: '0.5rem'
              }}>
                Available again in
              </p>
              <p style={{
                fontSize: '2.5rem',
                fontWeight: 700,
                color: '#ef4444',
                fontFamily: 'var(--font-mono)',
              }}>
                {formatTime(countdown)}
              </p>
            </div>

            <button
              onClick={handleDismiss}
              style={{
                width: '100%',
                padding: '0.875rem',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-primary)',
                borderRadius: '10px',
                color: 'var(--text-primary)',
                fontSize: '0.9375rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Got it
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default RateLimitWarning;