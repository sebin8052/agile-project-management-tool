
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import toast from 'react-hot-toast';
import { loginUser, clearError } from '../../store/slices/authSlice';
import { getDefaultRoute } from '../../constants/routes';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Logo from '../../components/ui/Logo';
import googleAuthService from '../../services/googleAuthService';

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  
  // ?? MODIFIED - Added 'user' to selector to access user role
  const { isLoading, isAuthenticated, user } = useSelector((state) => state.auth);
  const [rememberMe, setRememberMe] = useState(false);

  // Clear any previous errors when component mounts
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  // ?? MODIFIED - Role-based redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      // Use role-based redirect or fallback to intended path
      const intendedPath = location.state?.from?.pathname;
      const defaultPath = getDefaultRoute(user.role);
      const redirectPath = intendedPath || defaultPath;
      
      console.log('Already authenticated - Role:', user.role, 'Redirecting to:', redirectPath);
      navigate(redirectPath, { replace: true });
    }
  }, [isAuthenticated, user, navigate, location.state]); // ?? MODIFIED - Added 'user' to dependencies

  // Show success message if coming from email verification
  useEffect(() => {
    if (location.state?.verified) {
      toast.success('Email verified successfully! You can now login.');
    }
  }, [location.state]);

  // Validation Schema
  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),
    password: Yup.string()
      .required('Password is required')
  });

  // ?? MODIFIED - Enhanced handleSubmit with role-based redirect
  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const loginData = {
        ...values,
        rememberMe
      };

      const result = await dispatch(loginUser(loginData));
      
      if (loginUser.fulfilled.match(result)) {
        toast.success('Login successful! Welcome back.');
        
        // ?? ADDED - Role-based redirect logic
        const userRole = result.payload.user.role;
        const intendedPath = location.state?.from?.pathname;
        const defaultPath = getDefaultRoute(userRole);
        const redirectPath = intendedPath || defaultPath;
        
        console.log('Login success - Role:', userRole, 'Redirecting to:', redirectPath);
        navigate(redirectPath, { replace: true });
      } else {
        toast.error(result.payload || 'Login failed');
      }
    } catch (err) {
      toast.error('Login failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = () => {
    try {
      // Redirect to Google OAuth - the callback will handle the rest
      const googleAuthUrl = googleAuthService.getGoogleAuthUrl();
      toast.loading('Redirecting to Google...');
      window.location.href = googleAuthUrl;
    } catch (error) {
      console.error('Google auth error:', error);
      toast.error('Failed to initiate Google sign-in. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center px-8 bg-white relative overflow-hidden">
        {/* Animated background shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-40 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-md w-full space-y-8 relative z-10">
          {/* Logo and Header */}
          <div className="text-center animate-fadeInUp">
            <Logo size="lg" className="mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900">Welcome back!</h2>
            <p className="mt-2 text-gray-600">
              Sign in to your account to continue
            </p>
          </div>

          {/* Login Form */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 animate-fadeInUp animation-delay-200">
            <Formik
              initialValues={{
                email: '',
                password: ''
              }}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting }) => (
                <Form className="space-y-6">
                  <Field name="email">
                    {({ field, meta }) => (
                      <Input
                        {...field}
                        type="email"
                        label="Email Address"
                        placeholder="you@example.com"
                        error={meta.touched && meta.error ? meta.error : ''}
                        required
                      />
                    )}
                  </Field>

                  <Field name="password">
                    {({ field, meta }) => (
                      <Input
                        {...field}
                        type="password"
                        label="Password"
                        placeholder="••••••••"
                        error={meta.touched && meta.error ? meta.error : ''}
                        required
                      />
                    )}
                  </Field>

                  {/* Remember Me and Forgot Password */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <input
                        id="remember-me"
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-4 w-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                      />
                      <label htmlFor="remember-me" className="ml-2 text-sm text-gray-700">
                        Remember me
                      </label>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('/forgot-password')}
                      className="text-sm text-purple-600 hover:text-purple-500 font-medium"
                    >
                      Forgot password?
                    </button>
                  </div>

                  {/* Login Button */}
                  <Button
                    type="submit"
                    className="w-full"
                    isLoading={isSubmitting || isLoading}
                  >
                    Sign In
                  </Button>

                  {/* Divider */}
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-gray-500">Or continue with</span>
                    </div>
                  </div>

                  {/* Google Login Button - Improved Design */}
                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="w-full flex items-center justify-center py-3 px-4 border border-gray-300 rounded-lg shadow-sm bg-white hover:bg-gray-50 transition-all duration-200 hover:shadow-md"
                  >
                    <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    <span className="text-gray-700 font-medium">Continue with Google</span>
                  </button>
                </Form>
              )}
            </Formik>
          </div>

          {/* Register Link */}
          <div className="text-center animate-fadeInUp animation-delay-400">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <button 
                onClick={() => navigate('/register')} 
                className="font-semibold text-purple-600 hover:text-purple-500 transition-colors"
              >
                Sign up for free
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Feature Showcase */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-indigo-600 to-pink-700">
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        
        <div className="relative h-full flex items-center justify-center p-12">
          <div className="max-w-lg text-white">
            <h3 className="text-4xl font-bold mb-6 animate-slideInRight">
              Manage projects with agile precision
            </h3>
            <div className="space-y-6 animate-slideInRight animation-delay-200">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Sprint Analytics</h4>
                  <p className="text-white/80 text-sm">Track velocity and burndown with real-time insights</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Agile Workflows</h4>
                  <p className="text-white/80 text-sm">Kanban boards, sprints, and epic management</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Enterprise Scale</h4>
                  <p className="text-white/80 text-sm">Built for teams of all sizes with enterprise security</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

// // File: src/pages/auth/Login.jsx (UPDATED - Improved Design, No GitHub)
// import React, { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { Formik, Form, Field } from 'formik';
// import * as Yup from 'yup';
// import toast from 'react-hot-toast';
// import { loginUser, clearError } from '../../store/slices/authSlice';
// import Input from '../../components/ui/Input';
// import Button from '../../components/ui/Button';
// import Logo from '../../components/ui/Logo';
// import googleAuthService from '../../services/googleAuthService';

// const LoginPage = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { isLoading, isAuthenticated } = useSelector((state) => state.auth);
//   const [rememberMe, setRememberMe] = useState(false);

//   // Clear any previous errors when component mounts
//   useEffect(() => {
//     dispatch(clearError());
//   }, [dispatch]);

//   // Redirect if already authenticated
//   useEffect(() => {
//     if (isAuthenticated) {
//       const from = location.state?.from?.pathname || '/dashboard';
//       navigate(from, { replace: true });
//     }
//   }, [isAuthenticated, navigate, location.state]);

//   // Show success message if coming from email verification
//   useEffect(() => {
//     if (location.state?.verified) {
//       toast.success('Email verified successfully! You can now login.');
//     }
//   }, [location.state]);

//   // Validation Schema
//   const validationSchema = Yup.object({
//     email: Yup.string()
//       .email('Invalid email address')
//       .required('Email is required'),
//     password: Yup.string()
//       .required('Password is required')
//   });

//   const handleSubmit = async (values, { setSubmitting }) => {
//     try {
//       const loginData = {
//         ...values,
//         rememberMe
//       };

//       const result = await dispatch(loginUser(loginData));
      
//       if (loginUser.fulfilled.match(result)) {
//         toast.success('Login successful! Welcome back.');
//         // Navigation is handled by useEffect above
//       } else {
//         toast.error(result.payload || 'Login failed');
//       }
//     } catch (err) {
//       toast.error('Login failed. Please try again.');
//     } finally {
//       setSubmitting(false);
//     }
//   };

// const handleGoogleLogin = () => {
//   try {
//     // Redirect to Google OAuth - the callback will handle the rest
//     const googleAuthUrl = googleAuthService.getGoogleAuthUrl();
//     toast.loading('Redirecting to Google...');

//     // toast.success('Redirecting to Google...');
//     window.location.href = googleAuthUrl;
//   } catch (error) {
//     console.error('Google auth error:', error);
//     toast.error('Failed to initiate Google sign-in. Please try again.');
//   }
// };

//   return (
//     <div className="min-h-screen flex">
//       {/* Left Side - Form */}
//       <div className="flex-1 flex items-center justify-center px-8 bg-white relative overflow-hidden">
//         {/* Animated background shapes */}
//         <div className="absolute inset-0 overflow-hidden">
//           <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
//           <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
//           <div className="absolute top-40 left-40 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
//         </div>

//         <div className="max-w-md w-full space-y-8 relative z-10">
//           {/* Logo and Header */}
//           <div className="text-center animate-fadeInUp">
//             <Logo size="lg" className="mx-auto mb-6" />
//             <h2 className="text-3xl font-bold text-gray-900">Welcome back!</h2>
//             <p className="mt-2 text-gray-600">
//               Sign in to your account to continue
//             </p>
//           </div>

//           {/* Login Form */}
//           <div className="bg-white rounded-2xl shadow-2xl p-8 animate-fadeInUp animation-delay-200">
//             <Formik
//               initialValues={{
//                 email: '',
//                 password: ''
//               }}
//               validationSchema={validationSchema}
//               onSubmit={handleSubmit}
//             >
//               {({ isSubmitting }) => (
//                 <Form className="space-y-6">
//                   <Field name="email">
//                     {({ field, meta }) => (
//                       <Input
//                         {...field}
//                         type="email"
//                         label="Email Address"
//                         placeholder="you@example.com"
//                         error={meta.touched && meta.error ? meta.error : ''}
//                         required
//                       />
//                     )}
//                   </Field>

//                   <Field name="password">
//                     {({ field, meta }) => (
//                       <Input
//                         {...field}
//                         type="password"
//                         label="Password"
//                         placeholder="••••••••"
//                         error={meta.touched && meta.error ? meta.error : ''}
//                         required
//                       />
//                     )}
//                   </Field>

//                   {/* Remember Me and Forgot Password */}
//                   <div className="flex items-center justify-between">
//                     <div className="flex items-center">
//                       <input
//                         id="remember-me"
//                         type="checkbox"
//                         checked={rememberMe}
//                         onChange={(e) => setRememberMe(e.target.checked)}
//                         className="h-4 w-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
//                       />
//                       <label htmlFor="remember-me" className="ml-2 text-sm text-gray-700">
//                         Remember me
//                       </label>
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() => navigate('/forgot-password')}
//                       className="text-sm text-purple-600 hover:text-purple-500 font-medium"
//                     >
//                       Forgot password?
//                     </button>
//                   </div>

//                   {/* Login Button */}
//                   <Button
//                     type="submit"
//                     className="w-full"
//                     isLoading={isSubmitting || isLoading}
//                   >
//                     Sign In
//                   </Button>

//                   {/* Divider */}
//                   <div className="relative">
//                     <div className="absolute inset-0 flex items-center">
//                       <div className="w-full border-t border-gray-300" />
//                     </div>
//                     <div className="relative flex justify-center text-sm">
//                       <span className="px-2 bg-white text-gray-500">Or continue with</span>
//                     </div>
//                   </div>

//                   {/* Google Login Button - Improved Design */}
//                   <button
//                     type="button"
//                     onClick={handleGoogleLogin}
//                     className="w-full flex items-center justify-center py-3 px-4 border border-gray-300 rounded-lg shadow-sm bg-white hover:bg-gray-50 transition-all duration-200 hover:shadow-md"
//                   >
//                     <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
//                       <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
//                       <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
//                       <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
//                       <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
//                     </svg>
//                     <span className="text-gray-700 font-medium">Continue with Google</span>
//                   </button>
//                 </Form>
//               )}
//             </Formik>
//           </div>

//           {/* Register Link */}
//           <div className="text-center animate-fadeInUp animation-delay-400">
//             <p className="text-gray-600">
//               Don't have an account?{' '}
//               <button 
//                 onClick={() => navigate('/register')} 
//                 className="font-semibold text-purple-600 hover:text-purple-500 transition-colors"
//               >
//                 Sign up for free
//               </button>
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Right Side - Feature Showcase */}
//       <div className="hidden lg:block lg:w-1/2 relative">
//         <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-indigo-600 to-pink-700">
//           <div className="absolute inset-0 bg-black/20"></div>
//         </div>
        
//         <div className="relative h-full flex items-center justify-center p-12">
//           <div className="max-w-lg text-white">
//             <h3 className="text-4xl font-bold mb-6 animate-slideInRight">
//               Manage projects with agile precision
//             </h3>
//             <div className="space-y-6 animate-slideInRight animation-delay-200">
//               <div className="flex items-start space-x-4">
//                 <div className="flex-shrink-0 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
//                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
//                   </svg>
//                 </div>
//                 <div>
//                   <h4 className="font-semibold mb-1">Sprint Analytics</h4>
//                   <p className="text-white/80 text-sm">Track velocity and burndown with real-time insights</p>
//                 </div>
//               </div>

//               <div className="flex items-start space-x-4">
//                 <div className="flex-shrink-0 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
//                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
//                   </svg>
//                 </div>
//                 <div>
//                   <h4 className="font-semibold mb-1">Agile Workflows</h4>
//                   <p className="text-white/80 text-sm">Kanban boards, sprints, and epic management</p>
//                 </div>
//               </div>

//               <div className="flex items-start space-x-4">
//                 <div className="flex-shrink-0 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
//                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
//                   </svg>
//                 </div>
//                 <div>
//                   <h4 className="font-semibold mb-1">Enterprise Scale</h4>
//                   <p className="text-white/80 text-sm">Built for teams of all sizes with enterprise security</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;