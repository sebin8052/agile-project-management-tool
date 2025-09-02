
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  Home, 
  BarChart3, 
  Users, 
  Settings, 
  LogOut,
  Search,
  Bell,
  Menu,
  X
} from 'lucide-react';
import { logout } from '../../store/slices/authSlice';
import { resetWorkspaceState } from '../../store/slices/workspaceSlice';

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navigationItems = [
    { 
      name: 'Dashboard', 
      icon: Home, 
      path: '/dashboard', 
      active: location.pathname === '/dashboard' 
    },
    { 
      name: 'Projects', 
      icon: BarChart3, 
      path: '/projects', 
      active: location.pathname === '/projects' 
    },
    { 
      name: 'Team', 
      icon: Users, 
      path: '/team', 
      active: location.pathname === '/team' 
    },
    { 
      name: 'Settings', 
      icon: Settings, 
      path: '/settings', 
      active: location.pathname === '/settings' 
    },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsSidebarOpen(false);
  };

  const handleLogout = () => {
    dispatch(resetWorkspaceState());
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* ?? FIXED - Mobile sidebar overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* ?? FIXED - Sidebar with proper positioning and spacing */}
      <div className={`
        fixed left-0 top-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out
        lg:relative lg:translate-x-0 lg:z-auto
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* ?? FIXED - Header section with proper spacing */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <div>
              <h1 className="font-bold text-gray-900">AgileForge</h1>
              <span className="text-xs text-gray-500">Pro</span>
            </div>
          </div>
          {/* ?? FIXED - Close button for mobile */}
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden text-gray-500 hover:text-gray-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ?? FIXED - Navigation section with proper spacing */}
        <div className="flex-1 px-4 py-6">
          <nav className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.path)}
                  className={`
                    w-full flex items-center px-4 py-3 text-left rounded-lg font-medium transition-colors
                    ${item.active 
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' 
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* ?? FIXED - User section with proper spacing and alignment */}
        <div className="border-t border-gray-200 p-4">
          {/* User Profile */}
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-purple-600 font-semibold text-sm">
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 truncate">
                {user?.name || 'User'}
              </p>
              <p className="text-sm text-gray-500 truncate">Team</p>
            </div>
          </div>

          {/* Sign out button */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg font-medium transition-colors"
          >
            <LogOut className="w-4 h-4 mr-3" />
            Sign out
            <Settings className="w-4 h-4 ml-auto" />
          </button>
        </div>
      </div>

      {/* ?? FIXED - Main content area with proper spacing */}
      <div className="flex-1 flex flex-col lg:ml-0">
        {/* ?? FIXED - Top header with proper alignment */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Mobile menu button */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden text-gray-500 hover:text-gray-700"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* ?? FIXED - Search bar with proper positioning */}
            <div className="flex-1 max-w-md mx-4 lg:mx-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search projects, tasks..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
              </div>
            </div>

            {/* ?? FIXED - Right side actions */}
            <div className="flex items-center space-x-3">
              <button className="relative p-2 text-gray-400 hover:text-gray-500">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  1
                </span>
              </button>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-2">
                  <span className="text-purple-600 font-semibold text-sm">
                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </span>
                </div>
                <span className="text-sm font-medium text-gray-700 hidden sm:block">
                  {user?.name || 'User'}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* ?? FIXED - Main content with proper padding */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;





// // File: src/components/layout/Layout.jsx
// import React, { useState } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import { 
//   Home, 
//   BarChart3, 
//   Users, 
//   Settings, 
//   Bell, 
//   Search,
//   Menu,
//   X,
//   LogOut,
//   User
// } from 'lucide-react';
// import { logout } from '../../store/slices/authSlice';
// import Logo from '../ui/Logo';
// import toast from 'react-hot-toast';

// const Layout = ({ children }) => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { user } = useSelector((state) => state.auth);
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [notifications, setNotifications] = useState(3); // Mock notification count

//   const navigationItems = [
//     { name: 'Dashboard', href: '/dashboard', icon: Home, current: true },
//     { name: 'Projects', href: '/projects', icon: BarChart3, current: false },
//     { name: 'Team', href: '/team', icon: Users, current: false },
//     { name: 'Settings', href: '/settings', icon: Settings, current: false },
//   ];

//   const handleLogout = () => {
//     dispatch(logout());
//     toast.success('Logged out successfully');
//     navigate('/login');
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Mobile sidebar backdrop */}
//       {isSidebarOpen && (
//         <div 
//           className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
//           onClick={() => setIsSidebarOpen(false)}
//         />
//       )}

//       {/* Sidebar */}
//       <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
//         isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
//       }`}>
//         <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
//           <Logo size="md" />
//           <button 
//             onClick={() => setIsSidebarOpen(false)}
//             className="lg:hidden p-1 rounded-md hover:bg-gray-100"
//           >
//             <X className="w-6 h-6" />
//           </button>
//         </div>
        
//         <nav className="mt-8 px-4">
//           <div className="space-y-2">
//             {navigationItems.map((item) => {
//               const isActive = location.pathname === item.href;
//               return (
//                 <button
//                   key={item.name}
//                   onClick={() => {
//                     navigate(item.href);
//                     setIsSidebarOpen(false);
//                   }}
//                   className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
//                     isActive
//                       ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
//                       : 'text-gray-700 hover:bg-gray-100'
//                   }`}
//                 >
//                   <item.icon className={`w-5 h-5 mr-3 ${isActive ? 'text-white' : 'text-gray-500'}`} />
//                   <span className="font-medium">{item.name}</span>
//                 </button>
//               );
//             })}
//           </div>
//         </nav>

//         {/* User profile section at bottom */}
//         <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
//           <div className="flex items-center space-x-3 mb-4">
//             <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
//               <span className="text-white font-semibold text-sm">
//                 {user?.name?.charAt(0) || 'U'}
//               </span>
//             </div>
//             <div className="flex-1 min-w-0">
//               <p className="text-sm font-medium text-gray-900 truncate">
//                 {user?.name || 'User'}
//               </p>
//               <p className="text-xs text-gray-500 truncate">
//                 {user?.email}
//               </p>
//             </div>
//           </div>
//           <button
//             onClick={handleLogout}
//             className="w-full flex items-center px-4 py-2 text-left text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
//           >
//             <LogOut className="w-4 h-4 mr-3 text-gray-500" />
//             <span className="text-sm font-medium">Sign out</span>
//           </button>
//         </div>
//       </div>

//       {/* Main content */}
//       <div className="lg:pl-64">
//         {/* Top navigation */}
//         <header className="bg-white shadow-sm border-b border-gray-200">
//           <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
//             <div className="flex items-center">
//               <button
//                 onClick={() => setIsSidebarOpen(true)}
//                 className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
//               >
//                 <Menu className="w-6 h-6" />
//               </button>
              
//               {/* Search bar */}
//               <div className="hidden sm:block ml-4 lg:ml-0">
//                 <div className="relative">
//                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                     <Search className="h-5 w-5 text-gray-400" />
//                   </div>
//                   <input
//                     type="text"
//                     placeholder="Search projects, tasks..."
//                     className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
//                   />
//                 </div>
//               </div>
//             </div>

//             <div className="flex items-center space-x-4">
//               {/* Notifications */}
//               <button 
//                 className="relative p-2 text-gray-400 hover:text-gray-500"
//                 onClick={() => setNotifications(0)}
//               >
//                 <Bell className="w-6 h-6" />
//                 {notifications > 0 && (
//                   <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
//                     {notifications}
//                   </span>
//                 )}
//               </button>

//               {/* Profile dropdown */}
//               <div className="relative">
//                 <button className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100">
//                   <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
//                     <span className="text-white font-semibold text-sm">
//                       {user?.name?.charAt(0) || 'U'}
//                     </span>
//                   </div>
//                   <span className="hidden md:block text-sm font-medium text-gray-700">
//                     {user?.name || 'User'}
//                   </span>
//                 </button>
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Page content */}
//         <main className="p-4 sm:p-6 lg:p-8">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default Layout;