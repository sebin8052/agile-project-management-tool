
import React, { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Search, 
  Filter, 
  Users, 
  Mail, 
  Shield, 
  Check, 
  X, 
  RefreshCw,
  AlertCircle,
  ChevronDown,
  Eye,
  Ban,
  CheckCircle
} from 'lucide-react';

import {
  fetchUsers,
  updateUserStatus,
  setSearchFilter,
  setRoleFilter,
  setStatusFilter,
  clearFilters,
  selectUsers,
  selectUsersLoading,
  selectUsersError,
  selectFilters
} from '../../store/slices/adminSlice';

// ?? User Card component for displaying individual users
const UserCard = ({ user, onStatusUpdate, isUpdating }) => {
  const [showConfirm, setShowConfirm] = useState(false);
  
  // ?? Handle status toggle with confirmation
  const handleStatusToggle = () => {
    if (showConfirm) {
      onStatusUpdate(user.id, !user.isActive);
      setShowConfirm(false);
    } else {
      setShowConfirm(true);
      // ?? Auto-hide confirmation after 3 seconds
      setTimeout(() => setShowConfirm(false), 3000);
    }
  };

  // ?? Role badge styling
  const getRoleBadge = (role) => {
    const roleStyles = {
      'SUPER_ADMIN': 'bg-red-100 text-red-700 border-red-200',
      'ADMIN': 'bg-purple-100 text-purple-700 border-purple-200',
      'USER': 'bg-blue-100 text-blue-700 border-blue-200'
    };
    
    return `px-2 py-1 rounded-full text-xs font-medium border ${roleStyles[role] || 'bg-gray-100 text-gray-700'}`;
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200">
      
      {/* ?? User Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          {/* ?? Avatar */}
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold">
            {user.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          
          {/* ?? User Info */}
          <div>
            <h3 className="font-semibold text-gray-900">{user.name || 'Unknown'}</h3>
            <p className="text-sm text-gray-600">{user.email}</p>
          </div>
        </div>
        
        {/* ?? Status Badge */}
        <div className={`px-3 py-1 rounded-full text-sm font-medium ${
          user.isActive 
            ? 'bg-green-100 text-green-700 border border-green-200' 
            : 'bg-red-100 text-red-700 border border-red-200'
        }`}>
          {user.isActive ? 'Active' : 'Blocked'}
        </div>
      </div>

      {/* ?? User Details */}
      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Role:</span>
          <span className={getRoleBadge(user.role)}>
            {user.role?.replace('_', ' ')}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Email Verified:</span>
          <div className={`flex items-center gap-1 ${user.emailVerified ? 'text-green-600' : 'text-red-600'}`}>
            {user.emailVerified ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
            <span className="text-sm">{user.emailVerified ? 'Yes' : 'No'}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Last Login:</span>
          <span className="text-sm text-gray-900">
            {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString() : 'Never'}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Created:</span>
          <span className="text-sm text-gray-900">
            {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
          </span>
        </div>
      </div>

      {/* ?? Actions */}
      <div className="flex gap-2 pt-4 border-t border-gray-100">
        {/* ?? Status Toggle Button */}
        {!showConfirm ? (
          <button
            onClick={handleStatusToggle}
            disabled={isUpdating}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              user.isActive 
                ? 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200' 
                : 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'
            } ${isUpdating ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isUpdating ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : user.isActive ? (
              <Ban className="w-4 h-4" />
            ) : (
              <CheckCircle className="w-4 h-4" />
            )}
            {user.isActive ? 'Block User' : 'Unblock User'}
          </button>
        ) : (
          // ?? Confirmation Buttons
          <div className="flex gap-2 w-full">
            <button
              onClick={handleStatusToggle}
              className="flex-1 px-3 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
            >
              Confirm {user.isActive ? 'Block' : 'Unblock'}
            </button>
            <button
              onClick={() => setShowConfirm(false)}
              className="flex-1 px-3 py-2 bg-gray-500 text-white rounded-lg text-sm font-medium hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ?? Main User Management Component
const UserManagement = () => {
  const dispatch = useDispatch();
  
  // ?? Redux state
  const users = useSelector(selectUsers);
  const loading = useSelector(selectUsersLoading);
  const error = useSelector(selectUsersError);
  const filters = useSelector(selectFilters);
  
  // ?? Local state
  const [showFilters, setShowFilters] = useState(false);
  const [updatingUsers, setUpdatingUsers] = useState(new Set());

  // ?? Load users on component mount
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  // ?? Apply filters to users
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = !filters.search || 
        user.name?.toLowerCase().includes(filters.search.toLowerCase()) ||
        user.email?.toLowerCase().includes(filters.search.toLowerCase());
      
      const matchesRole = !filters.role || user.role === filters.role;
      
      const matchesStatus = filters.status === null || user.isActive === filters.status;
      
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, filters]);

  // ?? Handle search input
  const handleSearchChange = (e) => {
    dispatch(setSearchFilter(e.target.value));
  };

  // ?? Handle role filter
  const handleRoleFilter = (role) => {
    dispatch(setRoleFilter(filters.role === role ? '' : role));
  };

  // ?? Handle status filter
  const handleStatusFilter = (status) => {
    dispatch(setStatusFilter(filters.status === status ? null : status));
  };

  // ?? Handle user status update
  const handleStatusUpdate = async (userId, newStatus) => {
    setUpdatingUsers(prev => new Set([...prev, userId]));
    
    try {
      await dispatch(updateUserStatus({ userId, isActive: newStatus })).unwrap();
    } catch (error) {
      console.error('Failed to update user status:', error);
    } finally {
      setUpdatingUsers(prev => {
        const newSet = new Set(prev);
        newSet.delete(userId);
        return newSet;
      });
    }
  };

  // ?? Handle refresh
  const handleRefresh = () => {
    dispatch(fetchUsers(filters));
  };

  // ?? Clear all filters
  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* ?? Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
              <p className="text-gray-600 mt-1">Manage and monitor all users in your system</p>
            </div>
            
            <button
              onClick={handleRefresh}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* ?? Search and Filters */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
          
          {/* ?? Search Bar */}
          <div className="flex gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={filters.search}
                onChange={handleSearchChange}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
                showFilters 
                  ? 'bg-purple-50 border-purple-200 text-purple-700' 
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Filter className="w-4 h-4" />
              Filters
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* ?? Filter Options */}
          {showFilters && (
            <div className="space-y-4 pt-4 border-t border-gray-200">
              
              {/* ?? Role Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                <div className="flex flex-wrap gap-2">
                  {['USER', 'ADMIN', 'SUPER_ADMIN'].map((role) => (
                    <button
                      key={role}
                      onClick={() => handleRoleFilter(role)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        filters.role === role
                          ? 'bg-purple-100 text-purple-700 border border-purple-200'
                          : 'bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200'
                      }`}
                    >
                      {role.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* ?? Status Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleStatusFilter(true)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      filters.status === true
                        ? 'bg-green-100 text-green-700 border border-green-200'
                        : 'bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200'
                    }`}
                  >
                    Active
                  </button>
                  <button
                    onClick={() => handleStatusFilter(false)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      filters.status === false
                        ? 'bg-red-100 text-red-700 border border-red-200'
                        : 'bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200'
                    }`}
                  >
                    Blocked
                  </button>
                </div>
              </div>

              {/* ?? Clear Filters */}
              <button
                onClick={handleClearFilters}
                className="text-sm text-purple-600 hover:text-purple-700 font-medium"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* ?? Results Summary */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            Showing {filteredUsers.length} of {users.length} users
          </p>
        </div>

        {/* ?? Content */}
        {loading ? (
          // ?? Loading State
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 animate-pulse">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-300 rounded w-24"></div>
                    <div className="h-3 bg-gray-300 rounded w-32"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-300 rounded"></div>
                  <div className="h-3 bg-gray-300 rounded w-3/4"></div>
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          // ?? Error State
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 text-center">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Failed to load users</h3>
            <p className="text-gray-600 mb-4">{error}</p>
            <button
              onClick={handleRefresh}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : filteredUsers.length === 0 ? (
          // ?? Empty State
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 text-center">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No users found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          // ?? User Grid
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onStatusUpdate={handleStatusUpdate}
                isUpdating={updatingUsers.has(user.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserManagement;