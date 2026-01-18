import { CACHE_DURATION, MAX_CACHE_ITEMS, STORAGE_KEYS } from '../utils/constants';
import type { OneCallResponse } from '../types/weather';

interface CacheEntry {
  data: OneCallResponse;
  timestamp: number;
  key: string;
}

interface CacheStore {
  entries: Record<string, CacheEntry>;
  order: string[]; // LRU order tracking
}

/**
 * Weather data cache service
 * - Stores weather data with timestamps
 * - Automatically expires data older than CACHE_DURATION
 * - Uses LRU eviction when cache is full
 */
class CacheService {
  private cache: CacheStore;
  private readonly maxItems: number;
  private readonly duration: number;

  constructor(maxItems: number = MAX_CACHE_ITEMS, duration: number = CACHE_DURATION) {
    this.maxItems = maxItems;
    this.duration = duration;
    this.cache = this.loadFromStorage();
  }

  /**
   * Generate cache key from coordinates
   */
  private generateKey(lat: number, lon: number): string {
    return `${lat.toFixed(4)}_${lon.toFixed(4)}`;
  }

  /**
   * Load cache from localStorage
   */
  private loadFromStorage(): CacheStore {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.cache);
      if (stored) {
        const parsed = JSON.parse(stored) as CacheStore;
        // Clean expired entries on load
        this.cleanExpired(parsed);
        return parsed;
      }
    } catch (error) {
      console.error('Error loading cache from storage:', error);
    }
    return { entries: {}, order: [] };
  }

  /**
   * Save cache to localStorage
   */
  private saveToStorage(): void {
    try {
      localStorage.setItem(STORAGE_KEYS.cache, JSON.stringify(this.cache));
    } catch (error) {
      console.error('Error saving cache to storage:', error);
    }
  }

  /**
   * Remove expired entries from cache
   */
  private cleanExpired(cache: CacheStore = this.cache): void {
    const now = Date.now();
    const expiredKeys: string[] = [];

    for (const key in cache.entries) {
      if (now - cache.entries[key].timestamp > this.duration) {
        expiredKeys.push(key);
      }
    }

    expiredKeys.forEach(key => {
      delete cache.entries[key];
      const orderIndex = cache.order.indexOf(key);
      if (orderIndex > -1) {
        cache.order.splice(orderIndex, 1);
      }
    });
  }

  /**
   * Evict least recently used entry
   */
  private evictLRU(): void {
    if (this.cache.order.length > 0) {
      const oldestKey = this.cache.order.shift()!;
      delete this.cache.entries[oldestKey];
    }
  }

  /**
   * Move key to end of LRU order (most recently used)
   */
  private touchKey(key: string): void {
    const index = this.cache.order.indexOf(key);
    if (index > -1) {
      this.cache.order.splice(index, 1);
    }
    this.cache.order.push(key);
  }

  /**
   * Get cached weather data for coordinates
   */
  get(lat: number, lon: number): OneCallResponse | null {
    const key = this.generateKey(lat, lon);
    const entry = this.cache.entries[key];

    if (!entry) {
      return null;
    }

    // Check if expired
    if (Date.now() - entry.timestamp > this.duration) {
      this.remove(lat, lon);
      return null;
    }

    // Update LRU order
    this.touchKey(key);
    return entry.data;
  }

  /**
   * Store weather data in cache
   */
  set(lat: number, lon: number, data: OneCallResponse): void {
    const key = this.generateKey(lat, lon);

    // Clean expired entries first
    this.cleanExpired();

    // Evict if at capacity (and key doesn't already exist)
    if (!this.cache.entries[key] && this.cache.order.length >= this.maxItems) {
      this.evictLRU();
    }

    // Store new entry
    this.cache.entries[key] = {
      data,
      timestamp: Date.now(),
      key,
    };

    // Update LRU order
    this.touchKey(key);

    // Persist to storage
    this.saveToStorage();
  }

  /**
   * Remove entry from cache
   */
  remove(lat: number, lon: number): void {
    const key = this.generateKey(lat, lon);
    
    if (this.cache.entries[key]) {
      delete this.cache.entries[key];
      const index = this.cache.order.indexOf(key);
      if (index > -1) {
        this.cache.order.splice(index, 1);
      }
      this.saveToStorage();
    }
  }

  /**
   * Check if cache has valid (non-expired) entry
   */
  has(lat: number, lon: number): boolean {
    return this.get(lat, lon) !== null;
  }

  /**
   * Get cache age in milliseconds
   */
  getAge(lat: number, lon: number): number | null {
    const key = this.generateKey(lat, lon);
    const entry = this.cache.entries[key];
    
    if (!entry) {
      return null;
    }

    return Date.now() - entry.timestamp;
  }

  /**
   * Check if data needs refresh
   */
  needsRefresh(lat: number, lon: number): boolean {
    const age = this.getAge(lat, lon);
    return age === null || age > this.duration;
  }

  /**
   * Clear all cache entries
   */
  clear(): void {
    this.cache = { entries: {}, order: [] };
    this.saveToStorage();
  }

  /**
   * Get cache statistics
   */
  getStats(): { size: number; maxSize: number; duration: number } {
    return {
      size: this.cache.order.length,
      maxSize: this.maxItems,
      duration: this.duration,
    };
  }
}

// Export singleton instance
export const cacheService = new CacheService();
export default cacheService;