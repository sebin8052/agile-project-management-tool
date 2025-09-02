
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import adminService from '../../services/adminService';


export const fetchUsers = createAsyncThunk(
  'admin/fetchUsers',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const response = await adminService.getAllUsers(filters);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch users');
    }
  }
);


export const updateUserStatus = createAsyncThunk(
  'admin/updateUserStatus',
  async ({ userId, isActive }, { rejectWithValue }) => {
    try {
      const response = await adminService.updateUserStatus(userId, isActive);
      return { userId, isActive, user: response.data };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update user status');
    }
  }
);


export const fetchAdminWelcome = createAsyncThunk(
  'admin/fetchWelcome',
  async (_, { rejectWithValue }) => {
    try {
      const response = await adminService.getWelcomeMessage();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch welcome message');
    }
  }
);

const initialState = {

  users: [],
  filteredUsers: [],
  totalUsers: 0,
  

  filters: {
    search: '',
    role: '',
    status: null
  },
  

  loading: {
    users: false,
    statusUpdate: false,
    welcome: false
  },
  

  error: {
    users: null,
    statusUpdate: null,
    welcome: null
  },
  

  welcomeMessage: '',
  

  selectedUsers: [],
  showFilters: false
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {

    setSearchFilter: (state, action) => {
      state.filters.search = action.payload;
    },
    setRoleFilter: (state, action) => {
      state.filters.role = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.filters.status = action.payload;
    },
    clearFilters: (state) => {
      state.filters = { search: '', role: '', status: null };
    },
    
    // ?? NEW - UI actions
    toggleFilters: (state) => {
      state.showFilters = !state.showFilters;
    },
    selectUser: (state, action) => {
      const userId = action.payload;
      if (state.selectedUsers.includes(userId)) {
        state.selectedUsers = state.selectedUsers.filter(id => id !== userId);
      } else {
        state.selectedUsers.push(userId);
      }
    },
    clearSelectedUsers: (state) => {
      state.selectedUsers = [];
    },
    

    clearErrors: (state) => {
      state.error = { users: null, statusUpdate: null, welcome: null };
    }
  },
  extraReducers: (builder) => {

    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading.users = true;
        state.error.users = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading.users = false;
        state.users = action.payload;
        state.filteredUsers = action.payload;
        state.totalUsers = action.payload.length;
        state.error.users = null;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading.users = false;
        state.error.users = action.payload;
        state.users = [];
        state.filteredUsers = [];
      });
    

    builder
      .addCase(updateUserStatus.pending, (state) => {
        state.loading.statusUpdate = true;
        state.error.statusUpdate = null;
      })
      .addCase(updateUserStatus.fulfilled, (state, action) => {
        state.loading.statusUpdate = false;
        const { userId, isActive } = action.payload;
        

        state.users = state.users.map(user => 
          user.id === userId ? { ...user, isActive } : user
        );
        state.filteredUsers = state.filteredUsers.map(user => 
          user.id === userId ? { ...user, isActive } : user
        );
      })
      .addCase(updateUserStatus.rejected, (state, action) => {
        state.loading.statusUpdate = false;
        state.error.statusUpdate = action.payload;
      });
    
    // ?? NEW - Fetch Welcome Message
    builder
      .addCase(fetchAdminWelcome.pending, (state) => {
        state.loading.welcome = true;
        state.error.welcome = null;
      })
      .addCase(fetchAdminWelcome.fulfilled, (state, action) => {
        state.loading.welcome = false;
        state.welcomeMessage = action.payload;
      })
      .addCase(fetchAdminWelcome.rejected, (state, action) => {
        state.loading.welcome = false;
        state.error.welcome = action.payload;
      });
  }
});

// ?? NEW - Export actions
export const {
  setSearchFilter,
  setRoleFilter,
  setStatusFilter,
  clearFilters,
  toggleFilters,
  selectUser,
  clearSelectedUsers,
  clearErrors
} = adminSlice.actions;

// ?? NEW - Export selectors
export const selectUsers = (state) => state.admin.filteredUsers;
export const selectUsersLoading = (state) => state.admin.loading.users;
export const selectUsersError = (state) => state.admin.error.users;
export const selectFilters = (state) => state.admin.filters;
export const selectTotalUsers = (state) => state.admin.totalUsers;
export const selectWelcomeMessage = (state) => state.admin.welcomeMessage;

export default adminSlice.reducer;