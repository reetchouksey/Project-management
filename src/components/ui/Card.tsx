import React from 'react';

interface CardProps {
  children: React.ReactNode;
  variant?: 'glass' | 'light' | 'bordered';
  className?: string;
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'light',
  className = '',
  hoverEffect = true,
}) => {
  const variantStyles = {
    glass:
      'glass-card text-white ' +
      (hoverEffect ? 'glass-card-hover' : ''),
    light:
      'bg-white dark:bg-[#111D40] border border-[#E3E8F0] dark:border-[#1E2D5A] rounded-[16px] text-[#0F172A] dark:text-[#F8FAFC] shadow-card ' +
      (hoverEffect ? 'transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1' : ''),
    bordered:
      'bg-transparent border border-white/15 rounded-[16px] text-white ' +
      (hoverEffect ? 'transition-all duration-300 hover:border-white/30 hover:-translate-y-1' : ''),
  }[variant];

  return (
    <div className={`${variantStyles} p-6 sm:p-7 flex flex-col justify-between ${className}`}>
      {children}
    </div>
  );
};

