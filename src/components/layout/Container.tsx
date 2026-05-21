import type { HTMLAttributes, ReactNode } from 'react';

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  size?: 'default' | 'small' | 'large' | 'full';
}

const sizeClasses = {
  small: 'max-w-4xl',
  default: 'max-w-7xl',
  large: 'max-w-[1400px]',
  full: 'max-w-none',
};

export const Container = ({
  children,
  size = 'default',
  className = '',
  ...props
}: ContainerProps) => {
  return (
    <div
      className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
