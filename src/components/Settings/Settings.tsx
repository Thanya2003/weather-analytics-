import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Thermometer, RefreshCw, Zap } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../../store/store';
import { setTemperatureUnit, setAutoRefresh, setRefreshInterval, setShowAnimations } from '../../store/slices/settingsSlice';

interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ isOpen, onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { temperatureUnit, autoRefresh, refreshInterval, showAnimations } = useSelector((state: RootState) => state.settings);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(4px)', zIndex: 'var(--z-modal)' }} />
          <motion.div initial={{ opacity: 0, x: 300 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 300 }} transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: '100%', maxWidth: '400px', background: 'var(--bg-secondary)', borderLeft: '1px solid var(--border-primary)', zIndex: 'var(--z-modal)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem', borderBottom: '1px solid var(--border-primary)' }}>
              <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>Settings</h2>
              <button onClick={onClose} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-primary)', borderRadius: 'var(--radius-md)', padding: '0.5rem', cursor: 'pointer' }}><X size={20} color="var(--text-secondary)" /></button>
            </div>
            <div style={{ flex: 1, overflow: 'auto', padding: '1.5rem' }}>
              {/* Temperature Unit */}
              <div style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <Thermometer size={20} color="var(--accent-gold)" />
                  <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--text-primary)' }}>Temperature Unit</h3>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  {(['celsius', 'fahrenheit'] as const).map((unit) => (
                    <button key={unit} onClick={() => dispatch(setTemperatureUnit(unit))}
                      style={{ flex: 1, padding: '1rem', background: temperatureUnit === unit ? 'var(--accent-gold)' : 'var(--bg-card)', color: temperatureUnit === unit ? 'var(--navy-900)' : 'var(--text-secondary)', border: `1px solid ${temperatureUnit === unit ? 'var(--accent-gold)' : 'var(--border-primary)'}`, borderRadius: 'var(--radius-lg)', cursor: 'pointer', fontSize: 'var(--text-sm)', fontWeight: temperatureUnit === unit ? 600 : 400, transition: 'all var(--transition-fast)' }}>
                      {unit === 'celsius' ? '°C Celsius' : '°F Fahrenheit'}
                    </button>
                  ))}
                </div>
              </div>
              {/* Auto Refresh */}
              <div style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <RefreshCw size={20} color="var(--accent-teal)" />
                  <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--text-primary)' }}>Auto Refresh</h3>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-primary)', marginBottom: '1rem' }}>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Enable auto refresh</span>
                  <button onClick={() => dispatch(setAutoRefresh(!autoRefresh))}
                    style={{ width: '48px', height: '28px', borderRadius: 'var(--radius-full)', background: autoRefresh ? 'var(--accent-teal)' : 'var(--gray-600)', border: 'none', cursor: 'pointer', position: 'relative', transition: 'background var(--transition-fast)' }}>
                    <motion.div animate={{ x: autoRefresh ? 20 : 0 }} style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'white', position: 'absolute', top: '2px', left: '2px', boxShadow: 'var(--shadow-sm)' }} />
                  </button>
                </div>
                {autoRefresh && (
                  <div>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginBottom: '0.75rem' }}>Refresh interval</p>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {[30000, 60000, 300000].map((interval) => (
                        <button key={interval} onClick={() => dispatch(setRefreshInterval(interval))}
                          style={{ flex: 1, padding: '0.75rem', background: refreshInterval === interval ? 'rgba(20, 184, 166, 0.2)' : 'var(--bg-card)', color: refreshInterval === interval ? 'var(--accent-teal)' : 'var(--text-tertiary)', border: `1px solid ${refreshInterval === interval ? 'var(--accent-teal)' : 'var(--border-primary)'}`, borderRadius: 'var(--radius-md)', cursor: 'pointer', fontSize: 'var(--text-sm)' }}>
                          {interval / 1000}s
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              {/* Animations */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <Zap size={20} color="var(--accent-purple)" />
                  <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--text-primary)' }}>Animations</h3>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-primary)' }}>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Show animations</span>
                  <button onClick={() => dispatch(setShowAnimations(!showAnimations))}
                    style={{ width: '48px', height: '28px', borderRadius: 'var(--radius-full)', background: showAnimations ? 'var(--accent-purple)' : 'var(--gray-600)', border: 'none', cursor: 'pointer', position: 'relative', transition: 'background var(--transition-fast)' }}>
                    <motion.div animate={{ x: showAnimations ? 20 : 0 }} style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'white', position: 'absolute', top: '2px', left: '2px', boxShadow: 'var(--shadow-sm)' }} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Settings;