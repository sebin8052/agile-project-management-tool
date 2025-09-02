
import api from './api';


class AdminService {

  async getWelcomeMessage() {
    return await api.get('/admin/welcome');
  }
  

  async getAllUsers(filters = {}) {
    const params = new URLSearchParams();
    
    if (filters.search) {
      params.append('search', filters.search);
    }
    if (filters.role) {
      params.append('role', filters.role);
    }
    if (filters.status !== null && filters.status !== undefined) {
      params.append('status', filters.status);
    }
    
    const queryString = params.toString();
    const endpoint = queryString ? `/admin/users?${queryString}` : '/admin/users';
    
    return await api.get(endpoint);
  }
  

  async updateUserStatus(userId, isActive) {
    return await api.put(`/admin/users/${userId}/status`, {
      isActive: isActive
    });
  }
  

  async getUserStatistics() {

    try {
      const response = await this.getAllUsers();
      const users = response.data;
      
      const stats = {
        totalUsers: users.length,
        activeUsers: users.filter(user => user.isActive).length,
        blockedUsers: users.filter(user => !user.isActive).length,
        verifiedUsers: users.filter(user => user.emailVerified).length,
        roleBreakdown: {
          USER: users.filter(user => user.role === 'USER').length,
          ADMIN: users.filter(user => user.role === 'ADMIN').length,
          SUPER_ADMIN: users.filter(user => user.role === 'SUPER_ADMIN').length,
        }
      };
      
      return { data: stats };
    } catch (error) {
      throw error;
    }
  }
}


const adminService = new AdminService();
export default adminService;