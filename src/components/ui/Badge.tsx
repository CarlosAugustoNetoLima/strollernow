interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md';
}

const variantClasses = {
  primary: 'bg-accent-blue/15 text-blue-400 border-accent-blue/30',
  secondary: 'bg-accent-red/15 text-red-400 border-accent-red/30',
  success: 'bg-status-success/15 text-green-400 border-status-success/30',
  warning: 'bg-status-warning/15 text-amber-400 border-status-warning/30',
  error: 'bg-status-error/15 text-red-400 border-status-error/30',
};

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
};

export const Badge = ({
  children,
  variant = 'primary',
  size = 'sm',
}: BadgeProps) => {
  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium ${variantClasses[variant]} ${sizeClasses[size]}`}
    >
      {children}
    </span>
  );
};
