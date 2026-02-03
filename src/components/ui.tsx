"use client";

import React from 'react';

// Badge Component - Enhanced with more variants
export const Badge = ({
  children,
  color = 'bg-indigo-100 text-indigo-700',
  variant = 'default',
  size = 'md'
}: {
  children: React.ReactNode;
  color?: string;
  variant?: 'default' | 'gradient' | 'outline' | 'solid';
  size?: 'sm' | 'md' | 'lg';
}) => {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[9px]',
    md: 'px-2.5 py-0.5 text-xs',
    lg: 'px-3 py-1 text-sm'
  };

  const variantClasses = {
    default: color,
    gradient: 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white',
    outline: 'bg-transparent border-2 border-indigo-600 text-indigo-600',
    solid: 'bg-indigo-600 text-white'
  };

  return (
    <span className={`inline-flex items-center rounded-full font-bold uppercase tracking-wider transition-all ${sizeClasses[size]} ${variantClasses[variant]}`}>
      {children}
    </span>
  );
};

// Button Component - Enhanced with loading states and icons
export const Button = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left'
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gradient';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 rounded-xl font-bold transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 relative overflow-hidden group";

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
    xl: 'px-8 py-4 text-lg'
  };

  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg hover:shadow-xl hover:shadow-indigo-200",
    secondary: "bg-white text-gray-900 border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 shadow-md",
    outline: "bg-transparent border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50",
    ghost: "bg-transparent text-gray-700 hover:bg-gray-100",
    gradient: "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl"
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${sizeClasses[size]} ${variants[variant]} ${className}`}
    >
      {/* Shimmer effect on hover */}
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></span>

      {loading && (
        <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {icon && iconPosition === 'left' && !loading && icon}
      <span className="relative z-10">{children}</span>
      {icon && iconPosition === 'right' && !loading && icon}
    </button>
  );
};

// Card Component - Enhanced with hover effects
export const Card = ({
  children,
  className = '',
  hover = true,
  variant = 'default'
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  variant?: 'default' | 'gradient' | 'glass';
}) => {
  const baseClasses = "bg-white rounded-2xl shadow-sm border border-gray-100 p-6 transition-all duration-300";
  const hoverClasses = hover ? "hover:shadow-xl hover:-translate-y-1" : "";

  const variantClasses = {
    default: "bg-white",
    gradient: "bg-gradient-to-br from-white to-indigo-50/30",
    glass: "glass"
  };

  return (
    <div className={`${baseClasses} ${hoverClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </div>
  );
};

// New StatCard Component
export const StatCard = ({
  title,
  value,
  icon,
  trend,
  trendValue,
  color = 'indigo'
}: {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  color?: 'indigo' | 'green' | 'purple' | 'pink';
}) => {
  const colorClasses = {
    indigo: 'bg-indigo-50 text-indigo-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
    pink: 'bg-pink-50 text-pink-600'
  };

  const trendColors = {
    up: 'text-green-600',
    down: 'text-red-600',
    neutral: 'text-gray-600'
  };

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">{title}</p>
          <p className="text-3xl font-black text-gray-900 mb-1">{value}</p>
          {trend && trendValue && (
            <p className={`text-sm font-bold ${trendColors[trend]}`}>
              {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} {trendValue}
            </p>
          )}
        </div>
        {icon && (
          <div className={`h-12 w-12 rounded-xl ${colorClasses[color]} flex items-center justify-center`}>
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
};

// New ProgressBar Component
export const ProgressBar = ({
  progress,
  color = 'indigo',
  size = 'md',
  showLabel = false,
  animated = true
}: {
  progress: number;
  color?: 'indigo' | 'green' | 'purple' | 'pink';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  animated?: boolean;
}) => {
  const sizeClasses = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3'
  };

  const colorClasses = {
    indigo: 'bg-indigo-600',
    green: 'bg-green-600',
    purple: 'bg-purple-600',
    pink: 'bg-pink-600'
  };

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between mb-1">
          <span className="text-sm font-semibold text-gray-700">Progress</span>
          <span className="text-sm font-bold text-gray-900">{progress}%</span>
        </div>
      )}
      <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${sizeClasses[size]}`}>
        <div
          className={`${colorClasses[color]} ${sizeClasses[size]} rounded-full transition-all duration-500 ${animated ? 'animate-pulse' : ''}`}
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
    </div>
  );
};

// Enhanced Input Component
export const Input = ({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  required = false,
  error,
  helperText,
  icon
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
}) => (
  <div className="flex flex-col gap-1.5 w-full">
    <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">
      {label}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
    <div className="relative">
      {icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          {icon}
        </div>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className={`w-full ${icon ? 'pl-10' : 'pl-4'} pr-4 py-3 rounded-xl border-2 ${error ? 'border-red-500 focus:border-red-600' : 'border-gray-200 focus:border-indigo-500'
          } focus:outline-none transition-all bg-white font-medium`}
      />
    </div>
    {error && (
      <p className="text-sm font-semibold text-red-600">{error}</p>
    )}
    {helperText && !error && (
      <p className="text-xs font-medium text-gray-500">{helperText}</p>
    )}
  </div>
);

// New Tooltip Component
export const Tooltip = ({
  children,
  content,
  position = 'top'
}: {
  children: React.ReactNode;
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
}) => {
  const positionClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2'
  };

  return (
    <div className="relative group inline-block">
      {children}
      <div className={`absolute ${positionClasses[position]} opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50`}>
        <div className="bg-gray-900 text-white text-xs font-semibold px-3 py-2 rounded-lg whitespace-nowrap shadow-xl">
          {content}
        </div>
      </div>
    </div>
  );
};

