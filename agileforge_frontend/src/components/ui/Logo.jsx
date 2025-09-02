// File: src/components/ui/Logo.jsx (UPDATED - AgileForge Branding)
import React from 'react';

const Logo = ({ size = 'md', showText = true, className = '' }) => {
  const sizes = {
    sm: {
      container: 'w-8 h-8',
      text: 'text-lg',
      icon: 'text-lg'
    },
    md: {
      container: 'w-12 h-12',
      text: 'text-xl',
      icon: 'text-xl'
    },
    lg: {
      container: 'w-16 h-16',
      text: 'text-2xl',
      icon: 'text-2xl'
    }
  };

  return (
    <div className={`flex items-center ${className}`}>
      <div className={`${sizes[size].container} bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center`}>
        <span className={`${sizes[size].icon} font-bold text-white`}>A</span>
      </div>
      {showText && (
        <div className="ml-3">
          <span className={`${sizes[size].text} font-bold text-gray-800 dark:text-white`}>
            AgileForge
          </span>
          <span className={`${sizes[size].text} font-light text-gray-600 dark:text-gray-400 ml-1`}>
            Pro
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;