import axios from 'axios';
import { API_BASE_URL } from '../constants/api';
import store from '../store/store';
import { logout } from '../store/slices/authSlice';


const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  // timeout: 10000,
});


api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log(' Adding token to request:', config.url);
    } else {
      console.log(' No token found for request:', config.url);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    
    console.log(' API Error:', {
      status: error.response?.status,
      url: originalRequest?.url,
      method: originalRequest?.method,
      hasRetried: originalRequest._retry
    });
    
    // ?? FIXED - Only handle 401 for token refresh, then stop
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      console.log(' Attempting token refresh...');
      
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
          
          const refreshResponse = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refreshToken: refreshToken
          });
          
          const newAccessToken = refreshResponse.data.data.accessToken;
          
       
          localStorage.setItem('token', newAccessToken);
          
          console.log(' Token refreshed successfully');
          
         
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return api(originalRequest);
          
        } else {
          console.log(' No refresh token available');
          throw new Error('No refresh token');
        }
        
      } catch (refreshError) {
        console.log(' Token refresh failed:', refreshError.message);
        
     
        localStorage.removeItem('token');        
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        
        store.dispatch(logout());
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }
    

    if (error.response?.status === 403) {
      console.log(' Forbidden - insufficient permissions');
  
    }
    
    if (error.response?.status >= 500) {
      console.log(' Server error:', error.response.status);
     
    }
    
    return Promise.reject(error);
  }
);

export default api;





















// import axios from 'axios';
// import { API_BASE_URL } from '../constants/api';
// import store from '../store/store';
// import { logout } from '../store/slices/authSlice';

// // Create axios instance
// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
//   // timeout: 10000, // ?? ADDED - 10 second timeout
// });

// // Request interceptor to add auth token
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token'); //changed 
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// // Response interceptor to handle token expiration ( En)
// // ?? ENHANCED - Added token refresh logic (NEW FEATURE)
// api.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   async (error) => {
//     const originalRequest = error.config;
    
//     // ?? ADDED - Handle 401 Unauthorized errors with token refresh
//     if (error.response?.status === 401 && !originalRequest._retry) {
//       originalRequest._retry = true;
      
//       try {
//         const refreshToken = localStorage.getItem('refreshToken');
//         if (refreshToken) {
//           // ?? ADDED - Attempt to refresh the token
//           const refreshResponse = await axios.post(`${API_BASE_URL}/auth/refresh`, {
//             refreshToken: refreshToken
//           });
          
//           const newAccessToken = refreshResponse.data.data.accessToken;
//           localStorage.setItem('token', newAccessToken); //changed 
          
//           // ?? ADDED - Retry the original request with new token
//           originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
//           return api(originalRequest);
//         }
//       } catch (refreshError) {
//         // ?? ENHANCED - Better error handling
//         localStorage.removeItem('accessToken');
//         localStorage.removeItem('refreshToken');
//         store.dispatch(logout()); // ?? Kept existing store dispatch
//         window.location.href = '/login';
//         return Promise.reject(refreshError);
//       }
//     }
    
//     // ?? KEPT - Existing 401 handling for cases without retry
//     if (error.response?.status === 401) {
//       store.dispatch(logout());
//       window.location.href = '/login';
//     }
//     return Promise.reject(error);
//   }
// );

// export default api;