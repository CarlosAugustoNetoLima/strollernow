import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: ReactNode;
  error?: ReactNode;
  hint?: ReactNode;
  leadingIcon?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, leadingIcon, className = '', id, ...props }, ref) => {
    const inputId = id ?? props.name;

    return (
      <label htmlFor={inputId} className="flex flex-col gap-1.5">
        {label && (
          <span className="text-sm font-medium text-foreground-secondary">{label}</span>
        )}
        <div className="relative">
          {leadingIcon && (
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted">
              {leadingIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={`input-dark w-full rounded-lg border border-border-subtle bg-background-secondary/60 px-4 py-2.5 text-sm text-white placeholder:text-foreground-muted focus:border-accent-blue focus:outline-none focus:ring-2 focus:ring-accent-blue/30 ${
              leadingIcon ? 'pl-10' : ''
            } ${error ? 'border-status-error focus:border-status-error focus:ring-status-error/30' : ''} ${className}`}
            aria-invalid={Boolean(error)}
            {...props}
          />
        </div>
        {error ? (
          <span className="text-xs text-status-error">{error}</span>
        ) : hint ? (
          <span className="text-xs text-foreground-muted">{hint}</span>
        ) : null}
      </label>
    );
  },
);
Input.displayName = 'Input';
