
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import api from '../../services/api';


export const createWorkspace = createAsyncThunk(
  'workspace/create',
  async (workspaceData, { rejectWithValue }) => {
    try {
      console.log('Creating workspace:', workspaceData);

      const response = await api.post('/workspaces', workspaceData);
      
      if (response.data.success) {
        return response.data.data; 
      } else {
        throw new Error(response.data.message || 'Workspace creation failed');
      }
    } catch (error) {
      console.error('Create workspace error:', error);
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          'Failed to create workspace';
      return rejectWithValue(errorMessage);
    }
  }
);


export const fetchUserWorkspaces = createAsyncThunk(
  'workspace/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
     
      const response = await api.get('/workspaces');
      
      if (response.data.success) {
        return response.data.data; 
      } else {
        throw new Error(response.data.message || 'Failed to fetch workspaces');
      }
    } catch (error) {
      console.error('Fetch workspaces error:', error);
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          'Failed to fetch workspaces';
      return rejectWithValue(errorMessage);
    }
  }
);



const workspaceSlice = createSlice({
  name: 'workspace',
  initialState: {
    // ** Workspace List Management **
    workspaces: [],
    isLoading: false,
    error: null,
    
    // ** Current Workspace Context **
    selectedWorkspace: null,
    selectedWorkspaceId: localStorage.getItem('selectedWorkspaceId'),
    
    // ** Modal States **
    showCreateModal: false,
    
    // ** User Dashboard vs Workspace Dashboard **
    dashboardMode: 'user', // 'user' | 'workspace'
  },
  
  reducers: {
    // ** Workspace Selection **
    selectWorkspace: (state, action) => {
      console.log('Selecting workspace:', action.payload);
      state.selectedWorkspace = action.payload;
      state.selectedWorkspaceId = action.payload?.id;
      state.dashboardMode = 'workspace';
      
      // Persist selection
      if (action.payload?.id) {
        localStorage.setItem('selectedWorkspaceId', action.payload.id);
      }
    },
    
    // ** Clear Workspace Selection (back to user dashboard) **
    clearWorkspaceSelection: (state) => {
      console.log('Clearing workspace selection');
      state.selectedWorkspace = null;
      state.selectedWorkspaceId = null;
      state.dashboardMode = 'user';
      localStorage.removeItem('selectedWorkspaceId');
    },
    
    // ** Modal Management **
    showCreateWorkspaceModal: (state) => {
      state.showCreateModal = true;
    },
    
    hideCreateWorkspaceModal: (state) => {
      state.showCreateModal = false;
    },
    
    // ** Error Management **
    clearError: (state) => {
      state.error = null;
    },
    
    // ** Logout Cleanup **
    resetWorkspaceState: (state) => {
      state.workspaces = [];
      state.selectedWorkspace = null;
      state.selectedWorkspaceId = null;
      state.dashboardMode = 'user';
      state.showCreateModal = false;
      state.error = null;
      localStorage.removeItem('selectedWorkspaceId');
    }
  },
  
  extraReducers: (builder) => {
    builder
      // ** Create Workspace Cases **
      .addCase(createWorkspace.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createWorkspace.fulfilled, (state, action) => {
        console.log('Workspace created successfully:', action.payload);
        state.isLoading = false;
        state.workspaces.push(action.payload);
        state.showCreateModal = false;
        
        // Auto-select the newly created workspace
        state.selectedWorkspace = action.payload;
        state.selectedWorkspaceId = action.payload.id;
        state.dashboardMode = 'workspace';
        localStorage.setItem('selectedWorkspaceId', action.payload.id);
      })
      .addCase(createWorkspace.rejected, (state, action) => {
        console.error('Workspace creation failed:', action.payload);
        state.isLoading = false;
        state.error = action.payload;
      })
      
      // ** Fetch Workspaces Cases **
      .addCase(fetchUserWorkspaces.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserWorkspaces.fulfilled, (state, action) => {
        console.log('Workspaces fetched successfully:', action.payload);
        state.isLoading = false;
        state.workspaces = action.payload;
        
        // Auto-select workspace if one was previously selected
        if (state.selectedWorkspaceId) {
          const workspace = action.payload.find(w => w.id === parseInt(state.selectedWorkspaceId));
          if (workspace) {
            state.selectedWorkspace = workspace;
            state.dashboardMode = 'workspace';
          } else {
            // Workspace no longer exists, clear selection
            state.selectedWorkspaceId = null;
            localStorage.removeItem('selectedWorkspaceId');
          }
        }
      })
      .addCase(fetchUserWorkspaces.rejected, (state, action) => {
        console.error('Fetch workspaces failed:', action.payload);
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { 
  selectWorkspace, 
  clearWorkspaceSelection,
  showCreateWorkspaceModal, 
  hideCreateWorkspaceModal,
  clearError,
  resetWorkspaceState 
} = workspaceSlice.actions;

export default workspaceSlice.reducer;