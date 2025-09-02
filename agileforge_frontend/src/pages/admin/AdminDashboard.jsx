
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  Shield, 
  ShieldCheck, 
  Mail, 
  Activity, 
  Settings, 
  Search,
  Plus,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

import { fetchAdminWelcome, fetchUsers } from '../../store/slices/adminSlice';
import adminService from '../../services/adminService';

// ?? Admin Dashboard main component
const AdminDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // ?? Redux state selectors
  const { welcomeMessage, loading, error } = useSelector(state => state.admin);
  
  // ?? Local state for statistics
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    blockedUsers: 0,
    verifiedUsers: 0,
    roleBreakdown: { USER: 0, ADMIN: 0, SUPER_ADMIN: 0 }
  });
  const [statsLoading, setStatsLoading] = useState(false);

  // ?? Fetch data on component mount
  useEffect(() => {
    dispatch(fetchAdminWelcome());
    loadStatistics();
  }, [dispatch]);

  // ?? Load user statistics
  const loadStatistics = async () => {
    try {
      setStatsLoading(true);
      const response = await adminService.getUserStatistics();
      setStats(response.data);
    } catch (error) {
      console.error('Failed to load statistics:', error);
    } finally {
      setStatsLoading(false);
    }
  };

  // ?? Statistics cards configuration
  const statisticsCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: Users,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      change: '+12%',
      trend: 'up'
    },
    {
      title: 'Active Users',
      value: stats.activeUsers,
      icon: Activity,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
      change: '+8%',
      trend: 'up'
    },
    {
      title: 'Blocked Users',
      value: stats.blockedUsers,
      icon: Shield,
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
      change: '-5%',
      trend: 'down'
    },
    {
      title: 'Verified Users',
      value: stats.verifiedUsers,
      icon: ShieldCheck,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      change: '+15%',
      trend: 'up'
    }
  ];

  // ?? Quick actions configuration
  const quickActions = [
    {
      title: 'Manage Users',
      description: 'View and manage all users',
      icon: Users,
      color: 'purple',
      onClick: () => navigate('/admin/users')
    },
    {
      title: 'System Settings',
      description: 'Configure system settings',
      icon: Settings,
      color: 'blue',
      onClick: () => navigate('/admin/settings')
    },
    {
      title: 'User Search',
      description: 'Search specific users',
      icon: Search,
      color: 'green',
      onClick: () => navigate('/admin/users?search=true')
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* ?? Header Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
                <p className="text-purple-100 text-lg">
                  {loading.welcome ? (
                    <span className="animate-pulse">Loading...</span>
                  ) : error.welcome ? (
                    <span className="text-red-200">Failed to load welcome message</span>
                  ) : (
                    welcomeMessage || 'Welcome to AgileForge Admin Panel'
                  )}
                </p>
              </div>
              <div className="hidden md:block">
                <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <Shield className="w-12 h-12 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ?? Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statisticsCards.map((stat, index) => {
            const Icon = stat.icon;
            const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown;
            
            return (
              <div 
                key={stat.title}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 transform hover:scale-105"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <Icon className={`w-6 h-6 ${stat.iconColor}`} />
                  </div>
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                    stat.trend === 'up' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    <TrendIcon className="w-3 h-3" />
                    {stat.change}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-gray-600 text-sm font-medium">{stat.title}</h3>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {statsLoading ? (
                      <span className="animate-pulse bg-gray-200 rounded h-6 w-16 block"></span>
                    ) : (
                      stat.value
                    )}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* ?? Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* ?? Quick Actions */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {quickActions.map((action, index) => {
                  const Icon = action.icon;
                  const colorClasses = {
                    purple: 'from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700',
                    blue: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
                    green: 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700'
                  };
                  
                  return (
                    <button
                      key={action.title}
                      onClick={action.onClick}
                      className={`p-4 rounded-xl bg-gradient-to-r ${colorClasses[action.color]} text-white hover:shadow-lg transition-all duration-200 transform hover:scale-105 text-left`}
                    >
                      <Icon className="w-8 h-8 mb-3" />
                      <h3 className="font-semibold text-lg mb-1">{action.title}</h3>
                      <p className="text-sm opacity-90">{action.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ?? Role Breakdown */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Role Distribution</h2>
            
            <div className="space-y-4">
              {Object.entries(stats.roleBreakdown).map(([role, count]) => {
                const percentage = stats.totalUsers > 0 ? (count / stats.totalUsers) * 100 : 0;
                const roleColors = {
                  USER: 'bg-blue-500',
                  ADMIN: 'bg-purple-500',
                  SUPER_ADMIN: 'bg-red-500'
                };
                
                return (
                  <div key={role} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700 capitalize">
                        {role.replace('_', ' ').toLowerCase()}
                      </span>
                      <span className="text-sm text-gray-600">
                        {statsLoading ? '...' : count}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-500 ${roleColors[role]}`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ?? Recent Activity Placeholder */}
        <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="text-gray-500 text-center py-8">
            <Activity className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>Activity tracking will be available soon</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;