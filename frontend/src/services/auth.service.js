
// frontend/src/services/auth.service.js

import api from './api';

export const authService = {
  // Register new user
  register: async (userData) => {
    const response = await api.post('/api/auth/register', userData);
    console.log('Register response:', response.data);

    // ✅ JWT Token save करें
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      console.log('✅ Token saved after registration');
    }

    return response.data;
  },

  // Login user
  login: async (email, password) => {
    const response = await api.post('/api/auth/login', { email, password });
    console.log('Login response:', response.data);

    // ✅ JWT Token save करें
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      console.log('✅ Token saved after login');
    }

    return response.data;
  },

  // Logout user
  logout: async () => {
    try {
      // Optional: Call logout endpoint (backend might want to blacklist token)
      const token = localStorage.getItem('token');
      if (token) {
        try {
          await api.post('/api/auth/logout');
        } catch (e) {
          // Ignore logout endpoint errors
          console.log('Logout endpoint error (ignored):', e.message);
        }
      }
    } finally {
      // ✅ Always clear token from localStorage
      localStorage.removeItem('token');
      console.log('✅ Token removed after logout');
    }
  },

  // Get current user
  getMe: async () => {
    const token = localStorage.getItem('token');
    console.log('getMe called - Token exists in localStorage:', !!token);

    // ✅ अगर token नहीं है तो error throw करें
    if (!token) {
      throw new Error('No token found');
    }

    const response = await api.get('/api/auth/me');
    console.log('getMe response status:', response.status);

    return response.data;
  },

  // Request password reset
  forgotPassword: async (email) => {
    const response = await api.post('/api/auth/forgot-password', { email });
    return response.data;
  },

  // Verify reset token
  verifyResetToken: async (email, token) => {
    const response = await api.post('/api/auth/verify-reset-token', { email, token });
    return response.data;
  },

  // Reset password with token
  resetPassword: async (email, token, newPassword) => {
    const response = await api.post('/api/auth/reset-password', { email, token, newPassword });
    return response.data;
  },
};