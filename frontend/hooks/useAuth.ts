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

  // Sync auth state with localStorage
  useEffect(() => {
    const checkAuthState = () => {
      const token = localStorage.getItem('token');
      setIsLoggedIn(!!token);
    };
    checkAuthState();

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
    } catch (err: any) {
      toast.error(err?.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  }, [router]);

  const login = useCallback(async (email: string, password: string) => {
    try {
      setLoading(true);
      const { data } = await apiLogin(email, password);
      setAuthToken(data.token);
      setAuthState(data.token);
      toast.success('Login successful!');
      router.push('/');
    } catch (err: any) {
      toast.error(err?.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  }, [router, setAuthState]);

  const logout = useCallback(() => {
    setAuthToken('');
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    toast.success('Logged out successfully');
    router.push('/');
  }, [router]);

  return { register, login, logout, loading, isLoggedIn };
};
