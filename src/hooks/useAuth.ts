import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { RootState, AppDispatch } from '../store/store';
import { loginSuccess, logout as logoutAction, setLoading } from '../store/slices/authSlice';
import type { User } from '../types/supabase';

export function useAuth() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  
  const { user, isAuthenticated, isLoading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const signInWithGoogle = useCallback(async () => {
    dispatch(setLoading(true));
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    const dummyUser: User = {
      id: 'demo-user-' + Date.now(),
      email: 'demo@weatherapp.com',
      name: 'Demo User',
      avatar_url: 'https://ui-avatars.com/api/?name=Demo+User&background=1a365d&color=fff',
    };
    
    dispatch(loginSuccess(dummyUser));
    navigate('/');
  }, [dispatch, navigate]);

  const signOut = useCallback(async () => {
    dispatch(setLoading(true));
    await new Promise((resolve) => setTimeout(resolve, 300));
    dispatch(logoutAction());
    navigate('/login');
  }, [dispatch, navigate]);

  const checkSession = useCallback(() => {
    return isAuthenticated;
  }, [isAuthenticated]);

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    signInWithGoogle,
    signOut,
    checkSession,
  };
}

export default useAuth;