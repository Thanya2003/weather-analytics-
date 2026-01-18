import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Sun, CloudRain, Snowflake } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { LoadingSpinner } from '../Common/LoadingSpinner';

export const Login: React.FC = () => {
  const { signInWithGoogle, isLoading } = useAuth();

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0a1628 0%, #1a365d 50%, #0f2744 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated background elements */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >
        {/* Floating weather icons */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '15%',
            left: '10%',
            opacity: 0.15,
          }}
        >
          <Sun size={120} color="#f4b942" />
        </motion.div>

        <motion.div
          animate={{
            y: [0, 15, 0],
            x: [0, -15, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '60%',
            left: '5%',
            opacity: 0.1,
          }}
        >
          <CloudRain size={100} color="#6b9bd4" />
        </motion.div>

        <motion.div
          animate={{
            y: [0, -25, 0],
            x: [0, 20, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '20%',
            right: '15%',
            opacity: 0.1,
          }}
        >
          <Cloud size={150} color="#9ec5e8" />
        </motion.div>

        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            bottom: '20%',
            right: '10%',
            opacity: 0.1,
          }}
        >
          <Snowflake size={80} color="#e5e7eb" />
        </motion.div>

        {/* Gradient orbs */}
        <div
          style={{
            position: 'absolute',
            top: '30%',
            left: '50%',
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(74, 122, 181, 0.15) 0%, transparent 70%)',
            borderRadius: '50%',
            transform: 'translate(-50%, -50%)',
            filter: 'blur(40px)',
          }}
        />

        <div
          style={{
            position: 'absolute',
            bottom: '10%',
            left: '20%',
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(244, 185, 66, 0.1) 0%, transparent 70%)',
            borderRadius: '50%',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          width: '100%',
          maxWidth: '440px',
          background: 'rgba(15, 39, 68, 0.7)',
          backdropFilter: 'blur(20px)',
          borderRadius: '24px',
          padding: '3rem',
          border: '1px solid rgba(107, 155, 212, 0.2)',
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.4)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Logo / Brand */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            marginBottom: '2.5rem',
          }}
        >
          <div
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #f4b942 0%, #f97316 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.5rem',
              boxShadow: '0 10px 30px rgba(244, 185, 66, 0.3)',
            }}
          >
            <Cloud size={36} color="#0a1628" strokeWidth={2.5} />
          </div>

          <h1
            style={{
              fontSize: '1.75rem',
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 700,
              color: '#ffffff',
              marginBottom: '0.5rem',
              letterSpacing: '-0.02em',
            }}
          >
            Weather Analytics
          </h1>

          <p
            style={{
              fontSize: '0.9375rem',
              color: '#9ca3af',
              fontFamily: "'DM Sans', sans-serif",
              textAlign: 'center',
            }}
          >
            Real-time weather insights at your fingertips
          </p>
        </motion.div>

        {/* Features List */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            marginBottom: '2rem',
            padding: '1.25rem',
            background: 'rgba(26, 54, 93, 0.4)',
            borderRadius: '16px',
            border: '1px solid rgba(107, 155, 212, 0.1)',
          }}
        >
          {[
            'Live weather data for any city',
            '7-day forecasts & hourly updates',
            'Interactive charts & visualizations',
            'Save your favorite locations',
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <div
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: '#f4b942',
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: '0.875rem',
                  color: '#d1d5db',
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {feature}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Google Sign In Button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(244, 185, 66, 0.3)' }}
          whileTap={{ scale: 0.98 }}
          onClick={signInWithGoogle}
          disabled={isLoading}
          style={{
            width: '100%',
            padding: '1rem 1.5rem',
            background: 'linear-gradient(135deg, #f4b942 0%, #f97316 100%)',
            border: 'none',
            borderRadius: '14px',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.75rem',
            opacity: isLoading ? 0.7 : 1,
            transition: 'all 0.3s ease',
          }}
        >
          {isLoading ? (
            <LoadingSpinner size="sm" color="#0a1628" />
          ) : (
            <>
              {/* Google Icon */}
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path
                  fill="#0a1628"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#0a1628"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#0a1628"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#0a1628"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span
                style={{
                  fontSize: '1rem',
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                  color: '#0a1628',
                }}
              >
                Continue with Google
              </span>
            </>
          )}
        </motion.button>

        {/* Terms */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          style={{
            marginTop: '1.5rem',
            fontSize: '0.8125rem',
            color: '#6b7280',
            textAlign: 'center',
            fontFamily: "'DM Sans', sans-serif",
            lineHeight: 1.5,
          }}
        >
          By signing in, you agree to our{' '}
          <span style={{ color: '#9ec5e8', cursor: 'pointer' }}>Terms of Service</span>
          {' '}and{' '}
          <span style={{ color: '#9ec5e8', cursor: 'pointer' }}>Privacy Policy</span>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Login;