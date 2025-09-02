
import React, { useEffect, useState, useRef } from 'react';
import toast from 'react-hot-toast';

const EmailVerification = () => {
  // State management
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState('pending');
  const [message, setMessage] = useState('');
  
  // Critical fix: Use refs to prevent duplicate API calls
  const hasVerified = useRef(false);
  const verificationAttempted = useRef(false);

  // Get email and token from URL/location
  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get('token');
  const email = localStorage.getItem('registrationEmail') || '';

  useEffect(() => {
    // Only attempt verification once when component mounts
    if (token && !verificationAttempted.current && !hasVerified.current) {
      verificationAttempted.current = true;
      verifyEmail(token);
    }
  }, []); // Empty dependency array prevents re-runs

  const verifyEmail = async (verificationToken) => {
    // Double-check to prevent any duplicate calls
    if (hasVerified.current) {
      console.log('Verification already attempted, skipping...');
      return;
    }
    
    setIsVerifying(true);
    hasVerified.current = true; // Set immediately to prevent duplicates
    
    try {
      const response = await fetch(`http://localhost:8080/api/auth/verify-email?token=${verificationToken}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        setVerificationStatus('success');
        setMessage('Your email has been verified successfully!');
        toast.success('Email verified successfully!');
        
        // Clear the token from URL to prevent accidental re-verification
        window.history.replaceState({}, document.title, window.location.pathname);
        
        // Clear stored email
        localStorage.removeItem('registrationEmail');
        
        // Redirect to login after delay
        setTimeout(() => {
          window.location.href = '/login';
        }, 2000);
      } else {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Verification failed');
      }
    } catch (err) {
      const errorMessage = err.message || 'Email verification failed';
      
      setVerificationStatus('error');
      if (errorMessage.includes('Invalid or expired')) {
        setMessage('The verification link is invalid or has expired. This may happen if the link was already used or if too much time has passed.');
      } else {
        setMessage(errorMessage);
      }
      
      toast.error('Email verification failed');
    } finally {
      setIsVerifying(false);
    }
  };

  const resendVerification = async () => {
    if (!email) {
      toast.error('Email address not found. Please try registering again.');
      window.location.href = '/register';
      return;
    }

    try {
      const response = await fetch('http://localhost:8080/api/auth/resend-verification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        toast.success('Verification email sent! Please check your inbox.');
      } else {
        throw new Error('Failed to resend verification email');
      }
    } catch (err) {
      toast.error('Failed to resend verification email');
    }
  };

  const navigateToLogin = () => {
    window.location.href = '/login';
  };

  const navigateToRegister = () => {
    window.location.href = '/register';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white text-center">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold">A</span>
            </div>
            <h1 className="text-xl font-bold">AgileForge Pro</h1>
            <p className="text-sm opacity-90">Email Verification</p>
          </div>

          {/* Content */}
          <div className="p-6">
            {isVerifying && (
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Verifying Email...</h3>
                <p className="text-gray-600">Please wait while we verify your email address.</p>
              </div>
            )}

            {!isVerifying && verificationStatus === 'success' && (
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Email Verified!</h3>
                <p className="text-gray-600 mb-6">{message}</p>
                <p className="text-sm text-gray-500">Redirecting to login page...</p>
              </div>
            )}

            {!isVerifying && verificationStatus === 'error' && (
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Verification Failed</h3>
                <p className="text-gray-600 mb-6">{message}</p>
                
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                  <p className="text-sm text-yellow-800">
                    <strong>Note:</strong> If you already verified your email, you can proceed to login. 
                    Verification links can only be used once for security purposes.
                  </p>
                </div>
                
                <div className="space-y-3">
                  <button 
                    onClick={navigateToLogin}
                    className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  >
                    Continue to Login
                  </button>
                  <button 
                    onClick={resendVerification}
                    className="w-full py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Resend Verification Email
                  </button>
                  <button 
                    onClick={navigateToRegister}
                    className="w-full py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Register Again
                  </button>
                </div>
              </div>
            )}

            {!isVerifying && verificationStatus === 'pending' && !token && (
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 002 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Check Your Email</h3>
                <p className="text-gray-600 mb-2">We've sent a verification link to:</p>
                <p className="font-semibold text-purple-600 mb-6">{email}</p>
                <p className="text-sm text-gray-500 mb-6">
                  Click the link in the email to verify your account. 
                  If you don't see the email, check your spam folder.
                </p>
                <div className="space-y-3">
                  <button 
                    onClick={resendVerification}
                    className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  >
                    Resend Verification Email
                  </button>
                  <button 
                    onClick={navigateToLogin}
                    className="w-full py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Back to Login
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailVerification;