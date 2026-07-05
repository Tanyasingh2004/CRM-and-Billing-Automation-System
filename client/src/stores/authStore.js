import { create } from 'zustand';
import api from '../utils/api.js';

const useAuthStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem('tanya_user') || 'null'),
  token: localStorage.getItem('tanya_token') || null,
  isAuthenticated: !!localStorage.getItem('tanya_token'),
  isLoading: false,
  error: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.post('/auth/login', { email, password });
      const { token, ...user } = data.data;
      localStorage.setItem('tanya_token', token);
      localStorage.setItem('tanya_user', JSON.stringify(user));
      set({ user, token, isAuthenticated: true, isLoading: false });
      return true;
    } catch (err) {
      set({ isLoading: false, error: err.response?.data?.error || 'Login failed' });
      return false;
    }
  },

  register: async (userData) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.post('/auth/register', userData);
      const { token, ...user } = data.data;
      localStorage.setItem('tanya_token', token);
      localStorage.setItem('tanya_user', JSON.stringify(user));
      set({ user, token, isAuthenticated: true, isLoading: false });
      return true;
    } catch (err) {
      set({ isLoading: false, error: err.response?.data?.error || 'Registration failed' });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem('tanya_token');
    localStorage.removeItem('tanya_user');
    set({ user: null, token: null, isAuthenticated: false });
  },

  clearError: () => set({ error: null }),
}));

export default useAuthStore;
