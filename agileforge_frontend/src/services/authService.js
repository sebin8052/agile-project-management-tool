import api from './api';
import { API_ENDPOINTS } from '../constants/api';

const authService = {
  // User registration
  register: async (userData) => {
    return await api.post(API_ENDPOINTS.REGISTER, userData);
  },

  // User login
  login: async (credentials) => {
    return await api.post(API_ENDPOINTS.LOGIN, credentials);
  },

  // User logout
  logout: async (refreshToken) => {
    return await api.post(API_ENDPOINTS.LOGOUT, { refreshToken });
  },

  // Email verification
  verifyEmail: async (token) => {
    return await api.get(`${API_ENDPOINTS.VERIFY_EMAIL}?token=${token}`);
  },

  // Forgot password
  forgotPassword: async (email) => {
    return await api.post(API_ENDPOINTS.FORGOT_PASSWORD, { email });
  },

  // Reset password
  resetPassword: async (resetData) => {
    return await api.post(API_ENDPOINTS.RESET_PASSWORD, resetData);
  },

  // Refresh token
  refreshToken: async (refreshToken) => {
    return await api.post(API_ENDPOINTS.REFRESH_TOKEN, { refreshToken });
  },

  // Google authentication
  googleAuth: async (idToken) => {
    return await api.post(API_ENDPOINTS.GOOGLE_AUTH, { idToken });
  },
};

export default authService;