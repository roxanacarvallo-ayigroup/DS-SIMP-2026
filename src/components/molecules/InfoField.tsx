import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InfoFieldProps {
  label: string;
  value?: React.ReactNode;
  className?: string;
}

function InfoField({ label, value, className }: InfoFieldProps) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <span className="text-xs font-semibold text-text-tertiary uppercase tracking-wide">
        {label}
      </span>
      <span className="text-sm font-medium text-text-primary break-words">
        {value ?? '—'}
      </span>
    </div>
  );
}

export { InfoField };
