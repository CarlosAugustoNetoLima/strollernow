import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingClasses = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export const Card = ({
  children,
  className = '',
  hover = true,
  padding = 'md',
}: CardProps) => {
  return (
    <div
      className={`${hover ? 'glass-card' : 'glass-card-static'} ${paddingClasses[padding]} ${className}`}
    >
      {children}
    </div>
  );
};
