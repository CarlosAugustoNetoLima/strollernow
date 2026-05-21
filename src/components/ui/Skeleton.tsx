interface SkeletonProps {
  className?: string;
  rounded?: 'sm' | 'md' | 'lg' | 'full';
}

const roundedClasses = {
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-xl',
  full: 'rounded-full',
};

export const Skeleton = ({ className = '', rounded = 'md' }: SkeletonProps) => (
  <div className={`skeleton ${roundedClasses[rounded]} ${className}`} aria-hidden="true" />
);
