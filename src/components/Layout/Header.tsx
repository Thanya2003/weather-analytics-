import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cloud, Search, Settings, LogOut, User, RefreshCw, Menu } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../../store/store';
import { useAuth } from '../../hooks/useAuth';
import { toggleTemperatureUnit } from '../../store/slices/settingsSlice';

interface HeaderProps {
  onSearchClick: () => void;
  onSettingsClick: () => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  onMenuClick?: () => void;
  isMobile?: boolean;
  showMenuButton?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onSearchClick, onSettingsClick, onRefresh, isRefreshing, onMenuClick, isMobile, showMenuButton = false }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, signOut } = useAuth();
  const { temperatureUnit } = useSelector((state: RootState) => state.settings);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header style={{
      height: 'var(--header-height)',
      background: 'rgba(10, 22, 40, 0.95)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border-primary)',
      position: 'sticky',
      top: 0,
      zIndex: 'var(--z-sticky)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: isMobile ? '0 0.75rem' : '0 1.5rem',
      gap: '0.5rem',
    }}>
      {/* Left section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '0.5rem' : '1rem', minWidth: 0 }}>
        {(showMenuButton || isMobile) && onMenuClick && (
          <button onClick={onMenuClick} style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', padding: '0.5rem', display: 'flex', flexShrink: 0 }}>
            <Menu size={24} />
          </button>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0 }}>
          <div style={{
            width: isMobile ? '36px' : '40px',
            height: isMobile ? '36px' : '40px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #f4b942 0%, #f97316 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Cloud size={isMobile ? 18 : 22} color="#0a1628" strokeWidth={2.5} />
          </div>
          {!isMobile && (
            <div style={{ minWidth: 0 }}>
              <h1 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>Weather</h1>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>Analytics Dashboard</p>
            </div>
          )}
        </div>
      </div>

      {/* Center - Search (desktop only) */}
      {!isMobile && (
        <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={onSearchClick}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.625rem 1rem', background: 'var(--bg-card)', border: '1px solid var(--border-primary)', borderRadius: 'var(--radius-lg)', cursor: 'pointer', minWidth: '280px', maxWidth: '400px', flex: 1 }}>
          <Search size={18} color="var(--text-tertiary)" />
          <span style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>Search for a city...</span>
          <span style={{ marginLeft: 'auto', padding: '0.25rem 0.5rem', background: 'rgba(107, 155, 212, 0.15)', borderRadius: 'var(--radius-sm)', fontSize: '0.75rem', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>⌘K</span>
        </motion.button>
      )}

      {/* Right section - Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '0.375rem' : '0.5rem', flexShrink: 0 }}>
        {/* Mobile search button */}
        {isMobile && (
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onSearchClick}
            style={{
              background: 'var(--accent-gold)',
              border: 'none',
              borderRadius: '8px',
              padding: '0.5rem',
              cursor: 'pointer',
              display: 'flex',
              minWidth: '36px',
              minHeight: '36px',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Search size={16} color="var(--navy-900)" />
          </motion.button>
        )}

        {/* Temperature toggle */}
        <button
          onClick={() => dispatch(toggleTemperatureUnit())}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-primary)',
            borderRadius: 'var(--radius-md)',
            padding: isMobile ? '0.375rem 0.5rem' : '0.5rem 0.75rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.125rem',
            minWidth: isMobile ? '36px' : 'auto',
            minHeight: isMobile ? '36px' : '40px',
            justifyContent: 'center',
          }}
        >
          <span style={{ fontSize: isMobile ? '0.75rem' : 'var(--text-sm)', fontWeight: temperatureUnit === 'celsius' ? 600 : 400, color: temperatureUnit === 'celsius' ? 'var(--accent-gold)' : 'var(--text-tertiary)' }}>°C</span>
          <span style={{ color: 'var(--text-tertiary)', fontSize: isMobile ? '0.75rem' : 'var(--text-sm)' }}>/</span>
          <span style={{ fontSize: isMobile ? '0.75rem' : 'var(--text-sm)', fontWeight: temperatureUnit === 'fahrenheit' ? 600 : 400, color: temperatureUnit === 'fahrenheit' ? 'var(--accent-gold)' : 'var(--text-tertiary)' }}>°F</span>
        </button>

        {/* Refresh button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRefresh}
          disabled={isRefreshing}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-primary)',
            borderRadius: 'var(--radius-md)',
            padding: isMobile ? '0.5rem' : '0.625rem',
            cursor: isRefreshing ? 'not-allowed' : 'pointer',
            display: 'flex',
            opacity: isRefreshing ? 0.7 : 1,
            minWidth: isMobile ? '36px' : '40px',
            minHeight: isMobile ? '36px' : '40px',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <motion.div animate={isRefreshing ? { rotate: 360 } : {}} transition={{ duration: 1, repeat: isRefreshing ? Infinity : 0, ease: 'linear' }}>
            <RefreshCw size={isMobile ? 16 : 18} color="var(--text-secondary)" />
          </motion.div>
        </motion.button>

        {/* Settings button */}
        <button
          onClick={onSettingsClick}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-primary)',
            borderRadius: 'var(--radius-md)',
            padding: isMobile ? '0.5rem' : '0.625rem',
            cursor: 'pointer',
            display: 'flex',
            minWidth: isMobile ? '36px' : '40px',
            minHeight: isMobile ? '36px' : '40px',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Settings size={isMobile ? 16 : 18} color="var(--text-secondary)" />
        </button>

        {/* User menu */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-primary)',
              borderRadius: 'var(--radius-full)',
              padding: '0.125rem',
              cursor: 'pointer',
              display: 'flex',
              minWidth: isMobile ? '36px' : '40px',
              minHeight: isMobile ? '36px' : '40px',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {user?.avatar_url ? (
              <img src={user.avatar_url} alt={user.name} style={{ width: isMobile ? '28px' : '32px', height: isMobile ? '28px' : '32px', borderRadius: '50%', objectFit: 'cover' }} />
            ) : (
              <div style={{ width: isMobile ? '28px' : '32px', height: isMobile ? '28px' : '32px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--navy-500) 0%, var(--navy-700) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={isMobile ? 14 : 16} color="var(--text-primary)" />
              </div>
            )}
          </button>
          <AnimatePresence>
            {showUserMenu && (
              <>
                <div style={{ position: 'fixed', inset: 0, zIndex: 1 }} onClick={() => setShowUserMenu(false)} />
                <motion.div initial={{ opacity: 0, y: -10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  style={{ position: 'absolute', top: '100%', right: 0, marginTop: '0.5rem', background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', border: '1px solid var(--border-primary)', borderRadius: 'var(--radius-lg)', padding: '0.5rem', minWidth: '200px', boxShadow: 'var(--shadow-xl)', zIndex: 2 }}>
                  <div style={{ padding: '0.75rem', borderBottom: '1px solid var(--border-secondary)', marginBottom: '0.5rem' }}>
                    <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)' }}>{user?.name || 'User'}</p>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{user?.email}</p>
                  </div>
                  <button onClick={() => { setShowUserMenu(false); signOut(); }}
                    style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', background: 'transparent', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer', color: 'var(--error)', fontSize: 'var(--text-sm)' }}>
                    <LogOut size={16} /> Sign Out
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default Header;