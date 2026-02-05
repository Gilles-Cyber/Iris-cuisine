import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export function Logo({ className = '', size = 'md', showText = true }: LogoProps) {
  const sizes = {
    sm: { width: 32, height: 32, text: 'text-lg' },
    md: { width: 48, height: 48, text: 'text-2xl' },
    lg: { width: 64, height: 64, text: 'text-3xl' },
    xl: { width: 96, height: 96, text: 'text-5xl' },
  };

  const { width, height, text } = sizes[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width={width}
        height={height}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Outer circle with gradient */}
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2d5f2e" />
            <stop offset="100%" stopColor="#3a7f3d" />
          </linearGradient>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e6c99e" />
            <stop offset="50%" stopColor="#d4a574" />
            <stop offset="100%" stopColor="#c49464" />
          </linearGradient>
        </defs>
        
        {/* Background circle */}
        <circle cx="50" cy="50" r="48" fill="url(#logoGradient)" />
        
        {/* Decorative fork */}
        <path
          d="M 35 25 L 35 45 M 30 25 L 30 40 Q 30 45 35 45 M 40 25 L 40 40 Q 40 45 35 45"
          stroke="url(#goldGradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        
        {/* Decorative knife/spoon */}
        <path
          d="M 65 25 L 65 75 M 60 25 Q 65 30 70 25"
          stroke="url(#goldGradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        
        {/* Iris flower petals */}
        <ellipse cx="50" cy="55" rx="8" ry="12" fill="#ffffff" opacity="0.9" />
        <ellipse cx="50" cy="55" rx="8" ry="12" fill="#ffffff" opacity="0.9" transform="rotate(60 50 55)" />
        <ellipse cx="50" cy="55" rx="8" ry="12" fill="#ffffff" opacity="0.9" transform="rotate(120 50 55)" />
        
        {/* Center circle */}
        <circle cx="50" cy="55" r="5" fill="url(#goldGradient)" />
        
        {/* Leaves */}
        <path
          d="M 42 68 Q 38 72 40 76"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.8"
        />
        <path
          d="M 58 68 Q 62 72 60 76"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.8"
        />
      </svg>
      
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`${text} font-bold tracking-tight text-primary`}>
            IRIS<span className="text-secondary">FOOD</span>
          </span>
        </div>
      )}
    </div>
  );
}
