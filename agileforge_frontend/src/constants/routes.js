
export const ROUTES = {
 
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  VERIFY_EMAIL: '/verify-email',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  
  
  GOOGLE_CALLBACK: '/auth/google/callback',
  
 
  USER_DASHBOARD: '/dashboard',
  USER_PROFILE: '/profile',
  USER_PROJECTS: '/projects',
  USER_TEAM: '/team',
  USER_SETTINGS: '/settings',
  

  ADMIN_BASE: '/admin',
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_USERS: '/admin/users',
  ADMIN_SETTINGS: '/admin/settings',
};


export const AUTH_ROUTES = {
  LOGIN: ROUTES.LOGIN,
  REGISTER: ROUTES.REGISTER,
  FORGOT_PASSWORD: ROUTES.FORGOT_PASSWORD,
  RESET_PASSWORD: ROUTES.RESET_PASSWORD,
  VERIFY_EMAIL: ROUTES.VERIFY_EMAIL,
  GOOGLE_CALLBACK: ROUTES.GOOGLE_CALLBACK,
};

export const USER_ROUTES = {
  DASHBOARD: ROUTES.USER_DASHBOARD,
  PROFILE: ROUTES.USER_PROFILE,
  PROJECTS: ROUTES.USER_PROJECTS,
  TEAM: ROUTES.USER_TEAM,
  SETTINGS: ROUTES.USER_SETTINGS,
};

export const ADMIN_ROUTES = {
  BASE: ROUTES.ADMIN_BASE,
  DASHBOARD: ROUTES.ADMIN_DASHBOARD,
  USERS: ROUTES.ADMIN_USERS,
  SETTINGS: ROUTES.ADMIN_SETTINGS,
};


export const isAdminRoute = (pathname) => {
  return pathname.startsWith('/admin');
};

export const isAuthRoute = (pathname) => {
  return Object.values(AUTH_ROUTES).includes(pathname);
};

export const isUserRoute = (pathname) => {
  return Object.values(USER_ROUTES).includes(pathname);
};

// ?? ADDED - Default redirects based on user role (NEW)
export const getDefaultRoute = (userRole) => {
  switch (userRole) {
    case 'SUPER_ADMIN':
      return ROUTES.ADMIN_DASHBOARD;
    case 'ADMIN':
      return ROUTES.USER_DASHBOARD; // Admins use user dashboard for now
    case 'USER':
    default:
      return ROUTES.USER_DASHBOARD;
  }
};


// // Application route constants
// export const ROUTES = {
//  HOME: '/',                    // ?? NEW - Landing page route
//   LOGIN: '/login',
//   REGISTER: '/register',
//   VERIFY_EMAIL: '/verify-email',
//   FORGOT_PASSWORD: '/forgot-password',
//   RESET_PASSWORD: '/reset-password',
  
//   // User routes
//   USER_DASHBOARD: '/dashboard',
//   USER_PROFILE: '/profile',
  
//   // Admin routes
//   ADMIN_DASHBOARD: '/admin/dashboard',
//   ADMIN_USERS: '/admin/users',
// };