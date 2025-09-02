import api from './api';
import { API_ENDPOINTS } from '../constants/api';

const userService = {
  // Get all users (Admin only)
  getAllUsers: async () => {
    return await api.get(API_ENDPOINTS.ADMIN_USERS);
  },

  // Delete user (Soft delete)
  deleteUser: async (userId) => {
    return await api.delete(`${API_ENDPOINTS.ADMIN_DELETE_USER}/${userId}`);
  },

  // Get user profile
  getUserProfile: async () => {
    return await api.get('/user/profile');
  },

  // Update user profile
  updateUserProfile: async (userData) => {
    return await api.put('/user/profile', userData);
  },
};

export default userService;