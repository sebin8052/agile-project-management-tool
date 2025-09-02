


import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import authService from '../../services/authService';
import googleAuthService from '../../services/googleAuthService';


export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      console.log('Dispatching login for:', credentials.email);
      const response = await authService.login(credentials);
      

      console.log('Raw axios response:', response);
      console.log('Response.data (backend response):', response.data);
      console.log('Response.data.data (nested data):', response.data?.data);
      
     
      const backendResponse = response.data; // This is your backend's ApiResponse<LoginWebResponse>
      
      
      if (backendResponse.success && backendResponse.data) {
        const loginData = backendResponse.data;
        
        const payload = {
          user: loginData.user,
          token: loginData.accessToken,        // CHANGED: Extract accessToken as token
          refreshToken: loginData.refreshToken,
          expiresIn: loginData.expiresIn
        };
        
        console.log('Login successful, returning payload:', payload);
        return payload;
      } else {
        console.error('Backend response indicates failure:', backendResponse);
        throw new Error(backendResponse.message || 'Login failed');
      }
      
    } catch (error) {
      console.error('Login error details:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });
      
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.error || 
                          error.message || 
                          'Login failed';
      return rejectWithValue(errorMessage);
    }
  }
);

export const googleLogin = createAsyncThunk(
  'auth/googleLogin',
  async (authorizationCode, { rejectWithValue }) => {
    try {
      const response = await googleAuthService.handleGoogleCallback(authorizationCode);
      
      // Handle both direct and nested response structures for Google
      const apiData = response.data || response;
      
      return {
        user: {
          id: apiData.user?.id || apiData.userId,
          email: apiData.user?.email || apiData.email,
          name: apiData.user?.name || apiData.name,
          role: apiData.user?.role || apiData.role
        },
        token: apiData.accessToken || apiData.token,
        refreshToken: apiData.refreshToken
      };
    } catch (error) {
      console.error('Google auth error:', error);
      return rejectWithValue(error.message || 'Google authentication failed');
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await authService.register(userData);
      console.log('Register response:', response);
      
      const backendResponse = response.data;
      if (backendResponse.success) {
        return backendResponse.data; // Return the user data
      } else {
        throw new Error(backendResponse.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          'Registration failed';
      return rejectWithValue(errorMessage);
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      console.log('Logging out user, refreshToken:', auth.refreshToken);
      
      if (auth.refreshToken) {
        await authService.logout(auth.refreshToken);
      }
      return {};
    } catch (error) {
      console.error('Logout error:', error);
      return rejectWithValue(error.response?.data?.message || error.message || 'Logout failed');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {

     user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: localStorage.getItem('token'),
    refreshToken: localStorage.getItem('refreshToken'),
    isAuthenticated: !!localStorage.getItem('token'),
    isLoading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    logout: (state) => {
      console.log('Manual logout triggered');
      state.user = null;
      state.token = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
    },
  },
  extraReducers: (builder) => {
    builder
      // Regular email login cases
      .addCase(loginUser.pending, (state) => {
        console.log('Login pending...');
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        console.log('Login fulfilled with payload:', action.payload);
        
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.refreshToken = action.payload.refreshToken;
        state.isAuthenticated = true;
        state.error = null;
        
        // CRITICAL: Store in localStorage
        console.log('Storing tokens in localStorage...');
        localStorage.setItem('token', action.payload.token);
        localStorage.setItem('refreshToken', action.payload.refreshToken);
        
        // Verify storage
        const storedToken = localStorage.getItem('token');
        const storedRefresh = localStorage.getItem('refreshToken');
        console.log('Verification - Token stored:', !!storedToken);
        console.log('Verification - Refresh stored:', !!storedRefresh);
      })
      .addCase(loginUser.rejected, (state, action) => {
        console.error('Login rejected with error:', action.payload);
        state.isLoading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      })
      
      // Google login cases
      .addCase(googleLogin.pending, (state) => {
        console.log('Google login pending...');
        state.isLoading = true;
        state.error = null;
      })
      .addCase(googleLogin.fulfilled, (state, action) => {
        console.log('Google login fulfilled:', action.payload);
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.refreshToken = action.payload.refreshToken;
        state.isAuthenticated = true;
        localStorage.setItem('token', action.payload.token);
        localStorage.setItem('refreshToken', action.payload.refreshToken);
      })
      .addCase(googleLogin.rejected, (state, action) => {
        console.error('Google login rejected:', action.payload);
        state.isLoading = false;
        state.error = action.payload;
      })
      
      // Register cases
      .addCase(registerUser.pending, (state) => {
        console.log('Registration pending...');
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        console.log('Registration fulfilled');
        state.isLoading = false;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        console.error('Registration rejected:', action.payload);
        state.isLoading = false;
        state.error = action.payload;
      })
      
      // Logout cases
      .addCase(logoutUser.fulfilled, (state) => {
        console.log('Logout API fulfilled');
        state.user = null;
        state.token = null;
        state.refreshToken = null;
        state.isAuthenticated = false;
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
      });
  },
});

export const { clearError, logout } = authSlice.actions;
export default authSlice.reducer;

// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import authService from '../../services/authService';
// import googleAuthService from '../../services/googleAuthService';


// // Async thunks for authentication
// export const loginUser = createAsyncThunk(
//   'auth/login',
//   async (credentials, { rejectWithValue }) => {
//     try {
//       const response = await authService.login(credentials);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(error.response?.data?.message || 'Login failed');
//     }
//   }
// );

// // NEW: Google authentication thunk
// export const googleLogin = createAsyncThunk(
//   'auth/googleLogin',
//   async (authorizationCode, { rejectWithValue }) => {
//     try {
//       const response = await googleAuthService.handleGoogleCallback(authorizationCode);
//       return {
//         user: {
//           id: response.userId,
//           email: response.email,
//           name: response.name,
//           role: response.role
//         },
//         token: response.accessToken, // Using 'token' to match your existing structure
//         refreshToken: response.refreshToken
//       };
//     } catch (error) {
//       return rejectWithValue(error.message || 'Google authentication failed');
//     }
//   }
// );

// export const registerUser = createAsyncThunk(
//   'auth/register',
//   async (userData, { rejectWithValue }) => {
//     try {
//       const response = await authService.register(userData);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(error.response?.data?.message || 'Registration failed');
//     }
//   }
// );

// export const logoutUser = createAsyncThunk(
//   'auth/logout',
//   async (_, { getState, rejectWithValue }) => {
//     try {
//       const { auth } = getState();
//       await authService.logout(auth.refreshToken);
//       return {};
//     } catch (error) {
//       return rejectWithValue(error.response?.data?.message || 'Logout failed');
//     }
//   }
// );

// const authSlice = createSlice({
//   name: 'auth',
//   initialState: {
//     user: null,
//     token: localStorage.getItem('token'),
//     refreshToken: localStorage.getItem('refreshToken'),
//     isAuthenticated: !!localStorage.getItem('token'), // FIX: This was wrong - should be !! not 
//     isLoading: false,
//     error: null,
//   },
//   reducers: {
//     clearError: (state) => {
//       state.error = null;
//     },
//     logout: (state) => {
//       state.user = null;
//       state.token = null;
//       state.refreshToken = null;
//       state.isAuthenticated = false;
//       localStorage.removeItem('token');
//       localStorage.removeItem('refreshToken');
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // Regular email login cases
//       .addCase(loginUser.pending, (state) => {
//         state.isLoading = true;
//         state.error = null;
//       })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.user = action.payload.user;
//         state.token = action.payload.token;
//         state.refreshToken = action.payload.refreshToken;
//         state.isAuthenticated = true;
//         localStorage.setItem('token', action.payload.token);
//         localStorage.setItem('refreshToken', action.payload.refreshToken);
//       })
//       .addCase(loginUser.rejected, (state, action) => {
//         state.isLoading = false;
//         state.error = action.payload;
//       })
      
//       // Google login cases - NEW
//       .addCase(googleLogin.pending, (state) => {
//         state.isLoading = true;
//         state.error = null;
//       })
//       .addCase(googleLogin.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.user = action.payload.user;
//         state.token = action.payload.token;
//         state.refreshToken = action.payload.refreshToken;
//         state.isAuthenticated = true;
//         localStorage.setItem('token', action.payload.token);
//         localStorage.setItem('refreshToken', action.payload.refreshToken);
//       })
//       .addCase(googleLogin.rejected, (state, action) => {
//         state.isLoading = false;
//         state.error = action.payload;
//       })
      
//       // Register cases
//       .addCase(registerUser.pending, (state) => {
//         state.isLoading = true;
//         state.error = null;
//       })
//       .addCase(registerUser.fulfilled, (state) => {
//         state.isLoading = false;
//         state.error = null;
//       })
//       .addCase(registerUser.rejected, (state, action) => {
//         state.isLoading = false;
//         state.error = action.payload;
//       })
      
//       // Logout cases
//       .addCase(logoutUser.fulfilled, (state) => {
//         state.user = null;
//         state.token = null;
//         state.refreshToken = null;
//         state.isAuthenticated = false;
//         localStorage.removeItem('token');
//         localStorage.removeItem('refreshToken');
//       });
//   },
// });

// export const { clearError, logout } = authSlice.actions;
// export default authSlice.reducer;

