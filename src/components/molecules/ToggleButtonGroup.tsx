import * as React from 'react';
import { cn } from '@/lib/utils';

const activeVariantClasses: Record<string, string> = {
  success: 'border-status-success-border bg-status-success-bg text-status-success-text',
  error:   'border-status-error-border bg-status-error-bg text-status-error-text',
  warning: 'border-status-warning-border bg-status-warning-bg text-status-warning-text',
  info:    'border-status-info-border bg-status-info-bg text-status-info-text',
  neutral: 'border-status-neutral-border bg-status-neutral-bg text-status-neutral-text',
};

export interface ToggleOption<T extends string = string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
  variant?: 'success' | 'error' | 'warning' | 'neutral' | 'info';
}

export interface ToggleButtonGroupProps<T extends string = string> {
  options: ToggleOption<T>[];
  value: T | null;
  onChange: (value: T) => void;
  className?: string;
}

function ToggleButtonGroup<T extends string = string>({
  options,
  value,
  onChange,
  className,
}: ToggleButtonGroupProps<T>) {
  return (
    <div className={cn('flex gap-2', className)}>
      {options.map((option) => {
        const isActive = option.value === value;
        const activeClass = activeVariantClasses[option.variant ?? 'neutral'];
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg border-2 transition-all text-sm font-semibold',
              isActive
                ? activeClass
                : 'border-border text-text-secondary bg-background hover:border-brand-primary/30 hover:bg-background-alt'
            )}
          >
            {option.icon}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export { ToggleButtonGroup };
