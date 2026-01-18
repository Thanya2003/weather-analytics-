import React, { createContext, useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../../store/store';
import { loginSuccess, logout } from '../../store/slices/authSlice';
import { loadFavoritesFromStorage } from '../../store/slices/favoritesSlice';
import { loadSettingsFromStorage } from '../../store/slices/settingsSlice';
import type { User } from '../../types/supabase';
import { FullScreenLoader } from '../Common/LoadingSpinner';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
});

export const useAuthContext = () => useContext(AuthContext);

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isInitializing, setIsInitializing] = useState(true);
  
  const { user, isAuthenticated, isLoading } = useSelector(
    (state: RootState) => state.auth
  );

  useEffect(() => {
    // Initialize app state from localStorage
    const initializeAuth = async () => {
      try {
        // Load settings from storage
        dispatch(loadSettingsFromStorage());
        
        // Load favorites from storage
        dispatch(loadFavoritesFromStorage());
        
        // Check for existing user session in localStorage
        const storedUser = localStorage.getItem('weather_user');
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser) as User;
          dispatch(loginSuccess(parsedUser));
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
        dispatch(logout());
      } finally {
        // Small delay for smooth transition
        setTimeout(() => {
          setIsInitializing(false);
        }, 500);
      }
    };

    initializeAuth();
  }, [dispatch]);

  // Show loading screen while initializing
  if (isInitializing) {
    return <FullScreenLoader text="Initializing Weather Dashboard..." />;
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;