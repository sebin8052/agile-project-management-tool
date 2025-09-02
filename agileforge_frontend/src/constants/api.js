// API endpoint constants
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export const API_ENDPOINTS = {
  // Authentication endpoints
  REGISTER: '/auth/register',
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  VERIFY_EMAIL: '/auth/verify-email',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
  REFRESH_TOKEN: '/auth/refresh-token',
 GOOGLE_AUTH: '/auth/google',  
  

 

  WORKSPACES: '/workspaces',
  WORKSPACE_BY_ID: '/workspaces',  
  WORKSPACE_PROJECTS: '/workspaces', 
  WORKSPACE_MEMBERS: '/workspaces', 
  WORKSPACE_STATS: '/workspaces',    


  ADMIN_USERS: '/admin/users',
  ADMIN_DELETE_USER: '/admin/users',
};

export const USER_ROLES = {
  USER: 'USER',
  ADMIN: 'ADMIN',
  SUPER_ADMIN: 'SUPER_ADMIN'
};

// ?? WORKSPACE ROLES - Added for workspace-specific roles
export const WORKSPACE_ROLES = {
  ADMIN: 'ADMIN',
  USER: 'USER'
};

// ?? WORKSPACE TYPES - Added for workspace categorization
export const WORKSPACE_TYPES = {
  DEVELOPMENT: 'DEVELOPMENT'
};


// Google OAuth configuration
export const GOOGLE_CONFIG = {
  CLIENT_ID: import.meta.env.VITE_GOOGLE_CLIENT_ID || 'your-google-client-id',
  REDIRECT_URI: window.location.origin + '/auth/google/callback',
  SCOPE: 'openid profile email'
};

export default {
  API_BASE_URL,
  API_ENDPOINTS,
  USER_ROLES,
  WORKSPACE_ROLES,
  WORKSPACE_TYPES,
  GOOGLE_CONFIG
};