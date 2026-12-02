import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  asLink?: boolean;
  href?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  asLink = false,
  href,
  icon,
  children,
  className = '',
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold rounded-[12px] transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-sky/50 disabled:opacity-50 disabled:pointer-events-none select-none';

  const sizeStyles = {
    sm: 'h-10 px-4 text-sm gap-2',
    md: 'h-12 px-6 text-base gap-2.5', // 48px high as per specs
    lg: 'h-14 px-8 text-lg gap-3',
  }[size];

  const variantStyles = {
    primary:
      'bg-[#0284C7] hover:bg-[#0369A1] text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0',
    secondary:
      'bg-white text-[#0F172A] hover:bg-slate-50 border border-[#E3E8F0] shadow-sm hover:shadow hover:-translate-y-0.5 active:translate-y-0',
    outline:
      'bg-transparent text-white border border-white/20 hover:border-white/50 hover:bg-white/10 hover:-translate-y-0.5 active:translate-y-0',
    glass:
      'bg-white/10 hover:bg-white/15 text-white border border-white/20 backdrop-blur-md shadow-sm hover:shadow hover:-translate-y-0.5 active:translate-y-0',
  }[variant];

  const combinedClasses = `${baseStyles} ${sizeStyles} ${variantStyles} ${className}`;

  if (asLink && href) {
    return (
      <a href={href} className={combinedClasses}>
        {icon && <span className="shrink-0">{icon}</span>}
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </button>
  );
};

