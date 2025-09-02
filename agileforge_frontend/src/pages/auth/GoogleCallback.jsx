
import React, { useEffect, useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { googleLogin } from '../../store/slices/authSlice';
import Logo from '../../components/ui/Logo';

const GoogleCallback = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [isProcessing, setIsProcessing] = useState(true);
  const [error, setError] = useState(null);

  // Critical fix: Use refs to prevent duplicate API calls
  const hasProcessed = useRef(false);
  const processingAttempted = useRef(false);

  useEffect(() => {
    // Only attempt processing once when component mounts
    if (!processingAttempted.current && !hasProcessed.current) {
      processingAttempted.current = true;
      handleGoogleCallback();
    }
  }, []); // Empty dependency array prevents re-runs

  const handleGoogleCallback = async () => {
    // Double-check to prevent any duplicate calls
    if (hasProcessed.current) {
      console.log('Google callback already processed, skipping...');
      return;
    }

    setIsProcessing(true);
    hasProcessed.current = true; // Set immediately to prevent duplicates

    try {
      const urlParams = new URLSearchParams(location.search);
      const authorizationCode = urlParams.get('code');
      const errorParam = urlParams.get('error');
      const errorDescription = urlParams.get('error_description');

      // Check if user cancelled or error occurred
      if (errorParam) {
        if (errorParam === 'access_denied') {
          throw new Error('Google sign-in was cancelled');
        } else {
          throw new Error(errorDescription || `Google error: ${errorParam}`);
        }
      }

      // Check if we received authorization code
      if (!authorizationCode) {
        throw new Error('No authorization code received from Google');
      }

      console.log('Processing Google callback with code:', authorizationCode.substring(0, 20) + '...');

      // Dispatch Google login action
      const result = await dispatch(googleLogin(authorizationCode));

      if (googleLogin.fulfilled.match(result)) {
        console.log('Google login successful, user data:', result.payload);
        toast.success('Successfully signed in with Google!');
        
        // Redirect to dashboard
        navigate('/dashboard', { replace: true });
      } else {
        throw new Error(result.payload || 'Google authentication failed');
      }

    } catch (err) {
      console.error('Google authentication error:', err);
      setError(err.message);
      toast.error('Google sign-in failed: ' + err.message);
      
      // Redirect to login page after error
      setTimeout(() => {
        navigate('/login', { replace: true });
      }, 3000);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Same styling as Login page */}
      <div className="flex-1 flex items-center justify-center px-8 bg-white relative overflow-hidden">
        {/* Animated background shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-40 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-md w-full relative z-10">
          <div className="text-center animate-fadeInUp">
            <Logo size="lg" className="mx-auto mb-6" />
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8 animate-fadeInUp animation-delay-200">
            {isProcessing && (
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <h2 className="text-xl font-semibold mb-2">Signing you in with Google...</h2>
                <p className="text-gray-600">Please wait while we complete your authentication.</p>
              </div>
            )}

            {error && !isProcessing && (
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </div>
                <h2 className="text-xl font-semibold mb-2 text-red-600">Sign-in Failed</h2>
                <p className="text-gray-600 mb-4">{error}</p>
                <p className="text-sm text-gray-500">Redirecting to login page...</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Side - Feature Showcase (same as Login) */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-indigo-600 to-pink-700">
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        
        <div className="relative h-full flex items-center justify-center p-12">
          <div className="max-w-lg text-white">
            <h3 className="text-4xl font-bold mb-6 animate-slideInRight">
              Welcome to AgileForge
            </h3>
            <div className="space-y-6 animate-slideInRight animation-delay-200">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Lightning Fast Setup</h4>
                  <p className="text-white/80 text-sm">Get started in seconds with Google sign-in</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoogleCallback;