
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { store } from './store/store';

import HomePage from './pages/HomePage';


import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import EmailVerification from './pages/auth/EmailVerification';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import GoogleCallback from './pages/auth/GoogleCallback';


import AdminLayout from './components/layout/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';


import Dashboard from './pages/user/Dashboard';


import WorkspaceDashboard from './pages/workspace/WorkspaceDashboard';


import ProtectedRoute from './components/auth/ProtectedRoute';
import PublicRoute from './components/auth/PublicRoute';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App">
          {/* Toast Notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
                borderRadius: '10px',
                padding: '12px',
              },
              success: {
                duration: 3000,
                style: {
                  background: '#10b981',
                },
                iconTheme: {
                  primary: '#fff',
                  secondary: '#10b981',
                },
              },
              error: {
                duration: 4000,
                style: {
                  background: '#ef4444',
                },
                iconTheme: {
                  primary: '#fff',
                  secondary: '#ef4444',
                },
              },
              loading: {
                style: {
                  background: '#6366f1',
                },
                iconTheme: {
                  primary: '#fff',
                  secondary: '#6366f1',
                },
              },
            }}
          />

         
          <Routes>
            
            <Route path="/" element={<HomePage />} />

            
            <Route 
              path="/login" 
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              } 
            />
            <Route 
              path="/register" 
              element={
                <PublicRoute>
                  <Register />
                </PublicRoute>
              } 
            />
            <Route 
              path="/forgot-password" 
              element={
                <PublicRoute>
                  <ForgotPassword />
                </PublicRoute>
              } 
            />
            <Route 
              path="/reset-password" 
              element={
                <PublicRoute>
                  <ResetPassword />
                </PublicRoute>
              } 
            />

            
            <Route path="/auth/google/callback" element={
              <PublicRoute>
                <GoogleCallback />
              </PublicRoute>
            } />

            <Route path="/verify-email" element={<EmailVerification />} />

            
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute requiredRole="SUPER_ADMIN">
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
             
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route index element={<Navigate to="dashboard" replace />} />
              
              
              <Route path="users" element={<UserManagement />} />
              
              
              <Route 
                path="settings" 
                element={
                  <div className="min-h-screen flex items-center justify-center bg-gray-50">
                    <div className="text-center">
                      <h1 className="text-3xl font-bold text-gray-900 mb-4">Admin Settings</h1>
                      <p className="text-gray-600">This feature will be implemented soon!</p>
                    </div>
                  </div>
                } 
              />
            </Route>

          
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />

          
            <Route 
              path="/workspace" 
              element={
                <ProtectedRoute>
                  <WorkspaceDashboard />
                </ProtectedRoute>
              } 
            />

            
            <Route 
              path="/projects" 
              element={
                <ProtectedRoute>
                  <div className="min-h-screen flex items-center justify-center bg-gray-50">
                    <div className="text-center">
                      <h1 className="text-3xl font-bold text-gray-900 mb-4">Projects</h1>
                      <p className="text-gray-600">This feature will be implemented soon!</p>
                    </div>
                  </div>
                </ProtectedRoute>
              } 
            />

            <Route 
              path="/team" 
              element={
                <ProtectedRoute>
                  <div className="min-h-screen flex items-center justify-center bg-gray-50">
                    <div className="text-center">
                      <h1 className="text-3xl font-bold text-gray-900 mb-4">Team</h1>
                      <p className="text-gray-600">This feature will be implemented soon!</p>
                    </div>
                  </div>
                </ProtectedRoute>
              } 
            />

            <Route 
              path="/settings" 
              element={
                <ProtectedRoute>
                  <div className="min-h-screen flex items-center justify-center bg-gray-50">
                    <div className="text-center">
                      <h1 className="text-3xl font-bold text-gray-900 mb-4">Settings</h1>
                      <p className="text-gray-600">This feature will be implemented soon!</p>
                    </div>
                  </div>
                </ProtectedRoute>
              } 
            />

            {/* 404 Page */}
            <Route 
              path="*" 
              element={
                <div className="min-h-screen flex items-center justify-center bg-gray-50">
                  <div className="text-center">
                    <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
                    <h2 className="text-2xl font-semibold text-gray-700 mb-4">Page Not Found</h2>
                    <p className="text-gray-600 mb-8">The page you're looking for doesn't exist.</p>
                    <button 
                      onClick={() => window.location.href = '/dashboard'}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                    >
                      Go to Dashboard
                    </button>
                  </div>
                </div>
              } 
            />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
}

export default App;











































// // File: src/App.jsx
// // EXISTING FILE - MODIFIED to add admin functionality
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { Provider } from 'react-redux';
// import { Toaster } from 'react-hot-toast';
// import { store } from './store/store';

// import HomePage from './pages/HomePage';

// // Authentication Components
// import Login from './pages/auth/Login';
// import Register from './pages/auth/Register';
// import EmailVerification from './pages/auth/EmailVerification';
// import ForgotPassword from './pages/auth/ForgotPassword';
// import ResetPassword from './pages/auth/ResetPassword';
// import GoogleCallback from './pages/auth/GoogleCallback';


// // ?? ADDED - Admin Components (NEW)
// import AdminLayout from './components/layout/AdminLayout';
// import AdminDashboard from './pages/admin/AdminDashboard';
// import UserManagement from './pages/admin/UserManagement';

// // Protected Components
// import Dashboard from './pages/user/Dashboard';

// // Route Guards
// import ProtectedRoute from './components/auth/ProtectedRoute';
// import PublicRoute from './components/auth/PublicRoute';

// function App() {
//   return (
//     <Provider store={store}>
//       <Router>
//         <div className="App">
//           {/* Toast Notifications - KEPT EXISTING */}
//           <Toaster
//             position="top-right"
//             toastOptions={{
//               duration: 4000,
//               style: {
//                 background: '#363636',
//                 color: '#fff',
//                 borderRadius: '10px',
//                 padding: '12px',
//               },
//               success: {
//                 duration: 3000,
//                 style: {
//                   background: '#10b981',
//                 },
//                 iconTheme: {
//                   primary: '#fff',
//                   secondary: '#10b981',
//                 },
//               },
//               error: {
//                 duration: 4000,
//                 style: {
//                   background: '#ef4444',
//                 },
//                 iconTheme: {
//                   primary: '#fff',
//                   secondary: '#ef4444',
//                 },
//               },
//               loading: {
//                 style: {
//                   background: '#6366f1',
//                 },
//                 iconTheme: {
//                   primary: '#fff',
//                   secondary: '#6366f1',
//                 },
//               },
//             }}
//           />

//           {/* Route Configuration */}
//           <Routes>
//             {/* KEPT - Root route shows HomePage */}
//             <Route path="/" element={<HomePage />} />

//             {/* KEPT - All existing public routes */}
//             <Route 
//               path="/login" 
//               element={
//                 <PublicRoute>
//                   <Login />
//                 </PublicRoute>
//               } 
//             />
//             <Route 
//               path="/register" 
//               element={
//                 <PublicRoute>
//                   <Register />
//                 </PublicRoute>
//               } 
//             />
//             <Route 
//               path="/forgot-password" 
//               element={
//                 <PublicRoute>
//                   <ForgotPassword />
//                 </PublicRoute>
//               } 
//             />
//             <Route 
//               path="/reset-password" 
//               element={
//                 <PublicRoute>
//                   <ResetPassword />
//                 </PublicRoute>
//               } 
//             />

//             {/* KEPT - Google OAuth callback route */}
//             <Route path="/auth/google/callback" element={
//               <PublicRoute>
//                 <GoogleCallback />
//               </PublicRoute>
//             } />

//             {/* KEPT - Email Verification */}
//             <Route path="/verify-email" element={<EmailVerification />} />

//             {/* ?? ADDED - Admin Protected Routes (NEW SECTION) */}
//             <Route 
//               path="/admin" 
//               element={
//                 <ProtectedRoute requiredRole="SUPER_ADMIN">
//                   <AdminLayout />
//                 </ProtectedRoute>
//               }
//             >
//               {/* Admin Dashboard */}
//               <Route path="dashboard" element={<AdminDashboard />} />
//               <Route index element={<Navigate to="dashboard" replace />} />
              
//               {/* User Management */}
//               <Route path="users" element={<UserManagement />} />
              
//               {/* ?? Placeholder for future admin features */}
//               <Route 
//                 path="settings" 
//                 element={
//                   <div className="min-h-screen flex items-center justify-center bg-gray-50">
//                     <div className="text-center">
//                       <h1 className="text-3xl font-bold text-gray-900 mb-4">Admin Settings</h1>
//                       <p className="text-gray-600">This feature will be implemented soon!</p>
//                     </div>
//                   </div>
//                 } 
//               />
//             </Route>

//             {/* KEPT - All existing user protected routes */}
//             <Route 
//               path="/dashboard" 
//               element={
//                 <ProtectedRoute>
//                   <Dashboard />
//                 </ProtectedRoute>
//               } 
//             />

//             {/* KEPT - All existing placeholder routes */}
//             <Route 
//               path="/projects" 
//               element={
//                 <ProtectedRoute>
//                   <div className="min-h-screen flex items-center justify-center bg-gray-50">
//                     <div className="text-center">
//                       <h1 className="text-3xl font-bold text-gray-900 mb-4">Projects</h1>
//                       <p className="text-gray-600">This feature will be implemented soon!</p>
//                     </div>
//                   </div>
//                 </ProtectedRoute>
//               } 
//             />

//             <Route 
//               path="/team" 
//               element={
//                 <ProtectedRoute>
//                   <div className="min-h-screen flex items-center justify-center bg-gray-50">
//                     <div className="text-center">
//                       <h1 className="text-3xl font-bold text-gray-900 mb-4">Team</h1>
//                       <p className="text-gray-600">This feature will be implemented soon!</p>
//                     </div>
//                   </div>
//                 </ProtectedRoute>
//               } 
//             />

//             <Route 
//               path="/settings" 
//               element={
//                 <ProtectedRoute>
//                   <div className="min-h-screen flex items-center justify-center bg-gray-50">
//                     <div className="text-center">
//                       <h1 className="text-3xl font-bold text-gray-900 mb-4">Settings</h1>
//                       <p className="text-gray-600">This feature will be implemented soon!</p>
//                     </div>
//                   </div>
//                 </ProtectedRoute>
//               } 
//             />

//             {/* KEPT - 404 Page unchanged */}
//             <Route 
//               path="*" 
//               element={
//                 <div className="min-h-screen flex items-center justify-center bg-gray-50">
//                   <div className="text-center">
//                     <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
//                     <h2 className="text-2xl font-semibold text-gray-700 mb-4">Page Not Found</h2>
//                     <p className="text-gray-600 mb-8">The page you're looking for doesn't exist.</p>
//                     <button 
//                       onClick={() => window.location.href = '/dashboard'}
//                       className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
//                     >
//                       Go to Dashboard
//                     </button>
//                   </div>
//                 </div>
//               } 
//             />
//           </Routes>
//         </div>
//       </Router>
//     </Provider>
//   );
// }

// export default App;

// // // File: src/App.jsx
// // import React from 'react';
// // import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// // import { Provider } from 'react-redux';
// // import { Toaster } from 'react-hot-toast';
// // import { store } from './store/store';


// // import HomePage from './pages/HomePage';

// // // Authentication Components
// // import Login from './pages/auth/Login';
// // import Register from './pages/auth/Register';
// // import EmailVerification from './pages/auth/EmailVerification';
// // import ForgotPassword from './pages/auth/ForgotPassword';
// // import ResetPassword from './pages/auth/ResetPassword';




// // // Protected Components
// // import Dashboard from './pages/user/Dashboard';

// // // Route Guards
// // import ProtectedRoute from './components/auth/ProtectedRoute';
// // import PublicRoute from './components/auth/PublicRoute';
// // import GoogleCallback from './pages/auth/GoogleCallback';



// // function App() {
// //   return (
// //     <Provider store={store}>
// //       <Router>
// //         <div className="App">
// //           {/* Toast Notifications */}
// //           <Toaster
// //             position="top-right"
// //             toastOptions={{
// //               duration: 4000,
// //               style: {
// //                 background: '#363636',
// //                 color: '#fff',
// //                 borderRadius: '10px',
// //                 padding: '12px',
// //               },
// //               success: {
// //                 duration: 3000,
// //                 style: {
// //                   background: '#10b981',
// //                 },
// //                 iconTheme: {
// //                   primary: '#fff',
// //                   secondary: '#10b981',
// //                 },
// //               },
// //               error: {
// //                 duration: 4000,
// //                 style: {
// //                   background: '#ef4444',
// //                 },
// //                 iconTheme: {
// //                   primary: '#fff',
// //                   secondary: '#ef4444',
// //                 },
// //               },
// //               loading: {
// //                 style: {
// //                   background: '#6366f1',
// //                 },
// //                 iconTheme: {
// //                   primary: '#fff',
// //                   secondary: '#6366f1',
// //                 },
// //               },
// //             }}
// //           />

// //        {/* Route Configuration */}
// //           <Routes>
// //             {/* ?? UPDATED ROOT ROUTE - Now shows HomePage instead of redirecting */}
// //             <Route path="/" element={<HomePage />} />



// //             {/* Public Routes - Only accessible when NOT authenticated */}
// //             <Route 
// //               path="/login" 
// //               element={
// //                 <PublicRoute>
// //                   <Login />
// //                 </PublicRoute>
// //               } 
// //             />
// //             <Route 
// //               path="/register" 
// //               element={
// //                 <PublicRoute>
// //                   <Register />
// //                 </PublicRoute>
// //               } 
// //             />
// //             <Route 
// //               path="/forgot-password" 
// //               element={
// //                 <PublicRoute>
// //                   <ForgotPassword />
// //                 </PublicRoute>
// //               } 
// //             />
// //             <Route 
// //               path="/reset-password" 
// //               element={
// //                 <PublicRoute>
// //                   <ResetPassword />
// //                 </PublicRoute>
// //               } 
// //             />


// //             {/* NEW: Google OAuth callback route */}
// //             <Route path="/auth/google/callback" element={
// //               <PublicRoute>
// //                 <GoogleCallback />
// //               </PublicRoute>
// //             } />

// //             {/* Email Verification - Accessible to both authenticated and unauthenticated users */}
// //             <Route path="/verify-email" element={<EmailVerification />} />

// //             {/* Protected Routes - Only accessible when authenticated */}
// //             <Route 
// //               path="/dashboard" 
// //               element={
// //                 <ProtectedRoute>
// //                   <Dashboard />
// //                 </ProtectedRoute>
// //               } 
// //             />

// //             {/* Placeholder routes for future features */}
// //             <Route 
// //               path="/projects" 
// //               element={
// //                 <ProtectedRoute>
// //                   <div className="min-h-screen flex items-center justify-center bg-gray-50">
// //                     <div className="text-center">
// //                       <h1 className="text-3xl font-bold text-gray-900 mb-4">Projects</h1>
// //                       <p className="text-gray-600">This feature will be implemented soon!</p>
// //                     </div>
// //                   </div>
// //                 </ProtectedRoute>
// //               } 
// //             />

// //             <Route 
// //               path="/team" 
// //               element={
// //                 <ProtectedRoute>
// //                   <div className="min-h-screen flex items-center justify-center bg-gray-50">
// //                     <div className="text-center">
// //                       <h1 className="text-3xl font-bold text-gray-900 mb-4">Team</h1>
// //                       <p className="text-gray-600">This feature will be implemented soon!</p>
// //                     </div>
// //                   </div>
// //                 </ProtectedRoute>
// //               } 
// //             />

// //             <Route 
// //               path="/settings" 
// //               element={
// //                 <ProtectedRoute>
// //                   <div className="min-h-screen flex items-center justify-center bg-gray-50">
// //                     <div className="text-center">
// //                       <h1 className="text-3xl font-bold text-gray-900 mb-4">Settings</h1>
// //                       <p className="text-gray-600">This feature will be implemented soon!</p>
// //                     </div>
// //                   </div>
// //                 </ProtectedRoute>
// //               } 
// //             />

// //             {/* 404 Page */}
// //             <Route 
// //               path="*" 
// //               element={
// //                 <div className="min-h-screen flex items-center justify-center bg-gray-50">
// //                   <div className="text-center">
// //                     <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
// //                     <h2 className="text-2xl font-semibold text-gray-700 mb-4">Page Not Found</h2>
// //                     <p className="text-gray-600 mb-8">The page you're looking for doesn't exist.</p>
// //                     <button 
// //                       onClick={() => window.location.href = '/dashboard'}
// //                       className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
// //                     >
// //                       Go to Dashboard
// //                     </button>
// //                   </div>
// //                 </div>
// //               } 
// //             />
// //           </Routes>
// //         </div>
// //       </Router>
// //     </Provider>
// //   );
// // }

// // export default App;