// File: src/components/ui/Input.jsx (IMPROVED with Real-Time Validation)
import React, { useState } from 'react';
import { Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react';

const Input = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  required = false,
  disabled = false,
  className = '',
  showValidation = true, // New prop to control validation display
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  // Real-time validation logic
  const getValidationState = () => {
    if (!showValidation || !value) return null;
    
    if (error) return 'error';
    
    // Basic validation checks
    if (type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(value) ? 'success' : 'error';
    }
    
    if (isPassword && value) {
      const hasMinLength = value.length >= 8;
      const hasUpper = /[A-Z]/.test(value);
      const hasLower = /[a-z]/.test(value);
      const hasNumber = /\d/.test(value);
      const hasSpecial = /[@$!%*?&]/.test(value);
      
      const isStrong = hasMinLength && hasUpper && hasLower && hasNumber && hasSpecial;
      return isStrong ? 'success' : 'warning';
    }
    
    if (required && value.trim()) {
      return 'success';
    }
    
    return null;
  };

  const validationState = getValidationState();

  const getInputBorderClass = () => {
    if (error) return 'border-red-500 focus:ring-red-500';
    if (validationState === 'success') return 'border-green-500 focus:ring-green-500';
    if (validationState === 'warning') return 'border-yellow-500 focus:ring-yellow-500';
    if (isFocused) return 'border-purple-500 focus:ring-purple-500';
    return 'border-gray-300 dark:border-gray-600 focus:ring-purple-500';
  };

  const getPasswordStrength = () => {
    if (!isPassword || !value) return null;
    
    const checks = [
      { label: 'At least 8 characters', test: value.length >= 8 },
      { label: 'One uppercase letter', test: /[A-Z]/.test(value) },
      { label: 'One lowercase letter', test: /[a-z]/.test(value) },
      { label: 'One number', test: /\d/.test(value) },
      { label: 'One special character', test: /[@$!%*?&]/.test(value) }
    ];
    
    const passedChecks = checks.filter(check => check.test).length;
    let strength = 'Weak';
    let strengthColor = 'text-red-500';
    let barColor = 'bg-red-500';
    let barWidth = '20%';
    
    if (passedChecks >= 5) {
      strength = 'Strong';
      strengthColor = 'text-green-500';
      barColor = 'bg-green-500';
      barWidth = '100%';
    } else if (passedChecks >= 3) {
      strength = 'Medium';
      strengthColor = 'text-yellow-500';
      barColor = 'bg-yellow-500';
      barWidth = '60%';
    } else if (passedChecks >= 1) {
      barWidth = '40%';
    }
    
    return { checks, strength, strengthColor, barColor, barWidth, passedChecks };
  };

  const passwordStrength = getPasswordStrength();

  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        <input
          type={inputType}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur && onBlur(e);
          }}
          onFocus={() => setIsFocused(true)}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 dark:bg-gray-700 dark:text-white transition-all ${getInputBorderClass()} ${
            disabled ? 'bg-gray-100 cursor-not-allowed' : ''
          }`}
          {...props}
        />
        
        {/* Password visibility toggle */}
        {isPassword && (
          <button
            type="button"
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5 text-gray-400" />
            ) : (
              <Eye className="h-5 w-5 text-gray-400" />
            )}
          </button>
        )}
        
        {/* Validation icon for non-password fields */}
        {!isPassword && validationState && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            {validationState === 'success' && (
              <CheckCircle2 className="h-5 w-5 text-green-500" />
            )}
            {validationState === 'error' && (
              <AlertCircle className="h-5 w-5 text-red-500" />
            )}
          </div>
        )}
      </div>

      {/* Password strength indicator */}
      {isPassword && value && isFocused && passwordStrength && (
        <div className="mt-2 space-y-2">
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-gray-600">Password strength</span>
              <span className={`text-xs font-medium ${passwordStrength.strengthColor}`}>
                {passwordStrength.strength}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div 
                className={`h-1.5 rounded-full transition-all duration-300 ${passwordStrength.barColor}`}
                style={{ width: passwordStrength.barWidth }}
              ></div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-1">
            {passwordStrength.checks.map((check, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${check.test ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <span className={`text-xs ${check.test ? 'text-green-600' : 'text-gray-500'}`}>
                  {check.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Error message */}
      {error && (
        <p className="mt-1 text-sm text-red-500 flex items-center">
          <AlertCircle className="w-4 h-4 mr-1" />
          {error}
        </p>
      )}
      
      {/* Success message for email */}
      {type === 'email' && validationState === 'success' && !error && (
        <p className="mt-1 text-sm text-green-500 flex items-center">
          <CheckCircle2 className="w-4 h-4 mr-1" />
          Valid email format
        </p>
      )}
    </div>
  );
};

export default Input;