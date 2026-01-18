import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, MapPin, Loader2 } from 'lucide-react';
import { searchCities } from '../../services/weatherApi';
import { useDebounce } from '../../hooks/useDebounce';
import type { GeocodingResult } from '../../types/weather';

interface SearchBarProps {
  isOpen: boolean;
  onClose: () => void;
  onCitySelect: (city: GeocodingResult) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ isOpen, onClose, onCitySelect }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setResults([]);
      setError(null);
    }
  }, [isOpen]);

  useEffect(() => {
    const fetchResults = async () => {
      if (!debouncedQuery.trim()) {
        setResults([]);
        return;
      }
      setIsLoading(true);
      setError(null);
      try {
        const data = await searchCities(debouncedQuery);
        setResults(data);
      } catch (err) {
        setError('Failed to search cities');
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchResults();
  }, [debouncedQuery]);

  const handleSelect = (city: GeocodingResult) => {
    onCitySelect(city);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(4px)', zIndex: 'var(--z-modal)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            style={{ width: '100%', maxWidth: '540px' }}>
            <div style={{ background: 'var(--bg-glass)', backdropFilter: 'blur(20px)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-primary)', boxShadow: 'var(--shadow-xl)', overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', padding: '1rem 1.25rem', borderBottom: '1px solid var(--border-secondary)' }}>
                <Search size={20} color="var(--text-tertiary)" />
                <input ref={inputRef} type="text" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && onClose()} placeholder="Search for a city..."
                  style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', padding: '0.5rem 1rem', fontSize: 'var(--text-base)', color: 'var(--text-primary)', fontFamily: 'var(--font-sans)' }} />
                {isLoading && <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}><Loader2 size={20} color="var(--accent-gold)" /></motion.div>}
                <button onClick={onClose} style={{ background: 'transparent', border: 'none', padding: '0.5rem', cursor: 'pointer', marginLeft: '0.5rem' }}><X size={20} color="var(--text-tertiary)" /></button>
              </div>
              <div style={{ maxHeight: '360px', overflowY: 'auto' }}>
                {error && <div style={{ padding: '1.5rem', textAlign: 'center' }}><p style={{ color: 'var(--error)', fontSize: 'var(--text-sm)' }}>{error}</p></div>}
                {!error && results.length === 0 && query.trim() && !isLoading && (
                  <div style={{ padding: '2rem', textAlign: 'center' }}><MapPin size={32} color="var(--text-tertiary)" style={{ marginBottom: '0.75rem' }} /><p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>No cities found for "{query}"</p></div>
                )}
                {!error && results.length === 0 && !query.trim() && <div style={{ padding: '2rem', textAlign: 'center' }}><p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)' }}>Start typing to search for a city</p></div>}
                {results.map((city, index) => (
                  <motion.button key={`${city.lat}-${city.lon}`} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }} onClick={() => handleSelect(city)}
                    style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.25rem', background: 'transparent', border: 'none', borderBottom: '1px solid var(--border-secondary)', cursor: 'pointer', textAlign: 'left' }}
                    onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(107, 155, 212, 0.1)'; }} onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: 'var(--radius-md)', background: 'var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><MapPin size={18} color="var(--accent-gold)" /></div>
                    <div style={{ flex: 1 }}><p style={{ fontSize: 'var(--text-base)', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '0.125rem' }}>{city.name}</p><p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>{city.state ? `${city.state}, ` : ''}{city.country}</p></div>
                  </motion.button>
                ))}
              </div>
              <div style={{ padding: '0.75rem 1.25rem', borderTop: '1px solid var(--border-secondary)', display: 'flex', justifyContent: 'space-between' }}><p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Press ESC to close</p><p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>⌘K</p></div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchBar;