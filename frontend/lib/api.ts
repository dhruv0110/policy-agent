import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/auth',
});

export const register = (email: string, password: string) => 
  api.post('/register', { email, password });

export const login = (email: string, password: string) => 
  api.post('/login', { email, password });

export const forgotPassword = (email: string) => 
  api.post('/forgot-password', { email });

export const resetPassword = (token: string, newPassword: string) => 
  api.post('/reset-password', { token, newPassword });

export const setAuthToken = (token: string) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    localStorage.setItem('token', token);
  } else {
    delete api.defaults.headers.common['Authorization'];
    localStorage.removeItem('token');
  }
};