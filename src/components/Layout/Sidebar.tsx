import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Star, MapPin, BarChart3, X, Trash2 } from 'lucide-react';
import { useFavorites } from '../../hooks/useFavorites';
import type { City } from '../../types/weather';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeView: 'dashboard' | 'favorites' | 'detailed';
  onViewChange: (view: 'dashboard' | 'favorites') => void;
  onCitySelect: (city: City) => void;
  selectedCityId?: string | null;
  isMobile?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, activeView, onViewChange, onCitySelect, selectedCityId, isMobile }) => {
  const { favorites, removeFromFavorites } = useFavorites();
  const navItems = [{ id: 'dashboard', label: 'Dashboard', icon: Home }, { id: 'favorites', label: 'Favorites', icon: Star }];

  const sidebarContent = (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '1.5rem' }}>
      {isMobile && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-primary)' }}>
          <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-primary)' }}>Menu</h2>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '0.5rem' }}><X size={20} /></button>
        </div>
      )}
      <nav style={{ marginBottom: '2rem' }}>
        <p style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Navigation</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <motion.button key={item.id} whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }}
                onClick={() => { onViewChange(item.id as 'dashboard' | 'favorites'); if (isMobile) onClose(); }}
                style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', background: isActive ? 'var(--bg-card)' : 'transparent', border: 'none', borderRadius: 'var(--radius-lg)', cursor: 'pointer', textAlign: 'left', borderLeft: isActive ? '3px solid var(--accent-gold)' : '3px solid transparent' }}>
                <Icon size={18} color={isActive ? 'var(--accent-gold)' : 'var(--text-tertiary)'} />
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: isActive ? 600 : 400, color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' }}>{item.label}</span>
                {item.id === 'favorites' && favorites.length > 0 && (
                  <span style={{ marginLeft: 'auto', padding: '0.125rem 0.5rem', background: 'var(--accent-gold)', color: 'var(--navy-900)', fontSize: 'var(--text-xs)', fontWeight: 600, borderRadius: 'var(--radius-full)' }}>{favorites.length}</span>
                )}
              </motion.button>
            );
          })}
        </div>
      </nav>
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
          <p style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Favorite Cities</p>
          <Star size={14} color="var(--accent-gold)" />
        </div>
        {favorites.length === 0 ? (
          <div style={{ padding: '2rem 1rem', textAlign: 'center', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px dashed var(--border-primary)' }}>
            <MapPin size={24} color="var(--text-tertiary)" style={{ marginBottom: '0.75rem' }} />
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginBottom: '0.5rem' }}>No favorites yet</p>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Star cities to add them here</p>
          </div>
        ) : (
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
            <AnimatePresence>
              {favorites.map((city, index) => (
                <motion.div key={city.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ delay: index * 0.05 }}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.625rem 0.75rem', background: selectedCityId === city.id ? 'var(--bg-card)' : 'transparent', borderRadius: 'var(--radius-md)', cursor: 'pointer', border: selectedCityId === city.id ? '1px solid var(--border-primary)' : '1px solid transparent' }}
                  onClick={() => { onCitySelect(city); if (isMobile) onClose(); }}>
                  <MapPin size={14} color="var(--accent-gold)" />
                  <div style={{ flex: 1, overflow: 'hidden' }}>
                    <p style={{ fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{city.name}</p>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{city.country}</p>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); removeFromFavorites(city.id); }} style={{ background: 'transparent', border: 'none', padding: '0.25rem', cursor: 'pointer', opacity: 0.5 }}>
                    <Trash2 size={14} color="var(--error)" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
      <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'var(--gradient-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-primary)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <BarChart3 size={16} color="var(--accent-teal)" />
          <p style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--text-secondary)' }}>Quick Stats</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div>
            <p style={{ fontSize: 'var(--text-xl)', fontWeight: 700, color: 'var(--accent-gold)' }}>{favorites.length}</p>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>Favorites</p>
          </div>
          <div>
            <p style={{ fontSize: 'var(--text-xl)', fontWeight: 700, color: 'var(--accent-teal)' }}>8</p>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>Default Cities</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Always render as overlay/drawer for both mobile and desktop
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0, 0, 0, 0.5)', zIndex: 'var(--z-modal)' }} />
          <motion.aside initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            style={{ position: 'fixed', top: 0, left: 0, bottom: 0, width: 'var(--sidebar-width)', background: 'var(--bg-secondary)', borderRight: '1px solid var(--border-primary)', zIndex: 'var(--z-modal)', overflow: 'hidden' }}>
            {sidebarContent}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;