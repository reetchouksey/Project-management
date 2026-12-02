import React from 'react';
import { Container } from './Container';

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  dark?: boolean;
  contrast?: boolean;
}

export const Section: React.FC<SectionProps> = ({
  id,
  children,
  className = '',
  containerClassName = '',
  dark = false,
  contrast = false,
}) => {
  const bgClass = dark
    ? 'bg-gradient-to-b from-[#07122B] via-[#0B1F4D] to-[#12175A] text-white'
    : contrast
    ? 'bg-[#091536] text-white'
    : 'bg-[#F4F6FA] text-[#0F172A] dark:bg-[#0B132B] dark:text-[#F8FAFC]';

  return (
    <section
      id={id}
      className={`w-full relative overflow-hidden py-12 md:py-16 lg:py-24 ${bgClass} ${className}`}
    >
      <Container className={containerClassName}>
        {children}
      </Container>
    </section>
  );
};

