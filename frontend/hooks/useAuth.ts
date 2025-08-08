import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/router';
import { toast } from 'react-toastify';
import { 
  register as apiRegister, 
  login as apiLogin,
  setAuthToken
} from '../lib/api';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  // Enhanced auth state synchronization
  useEffect(() => {
    const checkAuthState = () => {
      const token = localStorage.getItem('token');
      setIsLoggedIn(!!token);
    };

    // Check immediately on mount
    checkAuthState();

    // Sync across tabs
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'token') {
        checkAuthState();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const setAuthState = useCallback((token: string | null) => {
    if (token) {
      localStorage.setItem('token', token);
      setIsLoggedIn(true);
    } else {
      localStorage.removeItem('token');
      setIsLoggedIn(false);
    }
  }, []);

  const register = useCallback(async (email: string, password: string) => {
    try {
      setLoading(true);
      await apiRegister(email, password);
      toast.success('Registration successful! Please login.');
      router.push('/auth/login');
    } catch (err) {
      if (
        err &&
        typeof err === 'object' &&
        'response' in err &&
        err.response &&
        typeof err.response === 'object' &&
        'data' in err.response &&
        err.response.data &&
        typeof err.response.data === 'object' &&
        'error' in err.response.data
      ) {
        toast.error((err as any).response.data.error || 'Registration failed');
      } else {
        toast.error('Registration failed');
      }
    } finally {
      setLoading(false);
    }
  }, [router]);

  const login = useCallback(async (email: string, password: string) => {
    try {
      setLoading(true);
      const { data } = await apiLogin(email, password);
      setAuthToken(data.token);
      setAuthState(data.token); // This updates state immediately
      toast.success('Login successful!');
      router.push('/');
    } catch (err) {
      if (
        err && 
        typeof err === 'object' && 
        'response' in err && 
        err.response && 
        typeof err.response === 'object' && 
        'data' in err.response && 
        err.response.data && 
        typeof err.response.data === 'object' && 
        'error' in err.response.data
      ) {
        toast.error((err as any).response.data.error || 'Login failed');
      } else {
        toast.error('Login failed');
      }
    } finally {
      setLoading(false);
    }
  }, [router, setAuthState]);

  const logout = useCallback(() => {
    setAuthToken('');
     localStorage.removeItem('token');
    setIsLoggedIn(false);  // Immediate state update
    router.push('/');
  }, [router, setAuthState]);

  return { 
    register, 
    login, 
    logout, 
    loading,
    isLoggedIn 
  };
};