
import React, { useState } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Shield,
  Bell,
  Search,
  ChevronRight
} from 'lucide-react';

import { logout } from '../../store/slices/authSlice';


const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  

  const { user } = useSelector(state => state.auth);

  const [sidebarOpen, setSidebarOpen] = useState(false);


  const navigationItems = [
    {
      name: 'Dashboard',
      href: '/admin',
      icon: LayoutDashboard,
      current: location.pathname === '/admin'
    },
    {
      name: 'User Management',
      href: '/admin/users',
      icon: Users,
      current: location.pathname === '/admin/users'
    },
    {
      name: 'Settings',
      href: '/admin/settings',
      icon: Settings,
      current: location.pathname === '/admin/settings'
    }
  ];



const handleLogout = async () => {
  try {

    const refreshToken = localStorage.getItem('refreshToken');
    if (refreshToken) {
      await authService.logout(refreshToken);
    }
  } catch (error) {
    console.error('Logout API failed:', error);
  } finally {
   
    dispatch(logout());
    localStorage.clear(); 
    navigate('/login');
  }
};


  const handleNavigation = (href) => {
    navigate(href);
    setSidebarOpen(false); 
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      
      {/* ?? Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-gray-600 bg-opacity-50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ?? Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:inset-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        
        {/* ?? Sidebar Header */}
        <div className="flex items-center justify-between h-16 px-6 bg-gradient-to-r from-purple-600 to-pink-600">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-white" />
            <span className="text-white font-bold text-lg">Admin Panel</span>
          </div>
          
          {/* ?? Mobile close button */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-white hover:text-gray-200 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* ?? User Info */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold">
              {user?.name?.charAt(0)?.toUpperCase() || 'A'}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{user?.name || 'Admin'}</p>
              <p className="text-sm text-gray-600">{user?.email}</p>
              <span className="inline-block px-2 py-1 text-xs font-medium bg-red-100 text-red-700 rounded-full mt-1">
                {user?.role?.replace('_', ' ') || 'SUPER ADMIN'}
              </span>
            </div>
          </div>
        </div>

        {/* ?? Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.href)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-all duration-200
                  ${item.current 
                    ? 'bg-purple-50 text-purple-700 border-r-2 border-purple-500' 
                    : 'text-gray-700 hover:bg-gray-50 hover:text-purple-600'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
                {item.current && <ChevronRight className="w-4 h-4 ml-auto" />}
              </button>
            );
          })}
        </nav>

        {/* ?? Sidebar Footer */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-all duration-200"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </div>

      {/* ?? Main Content Area */}
      <div className="flex-1 lg:ml-0">
        
        {/* ?? Top Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
          <div className="flex items-center justify-between h-16 px-6">
            
            {/* ?? Mobile menu button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-600 hover:text-gray-900 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* ?? Page Title */}
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold text-gray-900">
                {navigationItems.find(item => item.current)?.name || 'Admin Panel'}
              </h1>
            </div>

            {/* ?? Header Actions */}
            <div className="flex items-center gap-4">
              
              {/* ?? Search (placeholder) */}
              <button className="text-gray-600 hover:text-gray-900 transition-colors">
                <Search className="w-5 h-5" />
              </button>
              
              {/* ?? Notifications (placeholder) */}
              <button className="relative text-gray-600 hover:text-gray-900 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
              
              {/* ?? User Menu */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                  {user?.name?.charAt(0)?.toUpperCase() || 'A'}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* ?? Main Content */}
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;