// Supabase Database Types

export interface Database {
  public: {
    Tables: {
      favorites: {
        Row: {
          id: string;
          user_id: string;
          city_name: string;
          country: string | null;
          lat: number;
          lon: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          city_name: string;
          country?: string | null;
          lat: number;
          lon: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          city_name?: string;
          country?: string | null;
          lat?: number;
          lon?: number;
          created_at?: string;
        };
      };
      user_settings: {
        Row: {
          id: string;
          user_id: string;
          temperature_unit: string;
          theme: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          temperature_unit?: string;
          theme?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          temperature_unit?: string;
          theme?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}

// User type for auth
export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
}

// Favorite city from database
export interface FavoriteCity {
  id: string;
  user_id: string;
  city_name: string;
  country: string | null;
  lat: number;
  lon: number;
  created_at: string;
}

// User settings from database
export interface UserSettings {
  id: string;
  user_id: string;
  temperature_unit: 'celsius' | 'fahrenheit';
  theme: 'dark' | 'light';
  created_at: string;
  updated_at: string;
}