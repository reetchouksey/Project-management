import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: 'default' | 'narrow' | 'wide';
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className = '',
  size = 'default',
}) => {
  const maxWidth = size === 'narrow' ? 'max-w-5xl' : size === 'wide' ? 'max-w-[1720px]' : 'max-w-[1600px]';

  return (
    <div
      className={`w-full mx-auto px-[clamp(20px,4vw,64px)] ${maxWidth} ${className}`}
    >
      {children}
    </div>
  );
};

