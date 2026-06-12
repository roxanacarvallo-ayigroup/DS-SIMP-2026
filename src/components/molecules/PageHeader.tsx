import * as React from 'react';
import { cn } from '@/lib/utils';

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

function PageHeader({ title, subtitle, actions, className, children }: PageHeaderProps) {
  return (
    <div className={cn('flex flex-col gap-4 mb-6', className)}>
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">{title}</h1>
          {subtitle && (
            <p className="text-sm text-text-secondary mt-0.5">{subtitle}</p>
          )}
        </div>
        {actions && (
          <div className="flex items-center gap-3">{actions}</div>
        )}
      </div>
      {children && <div className="w-full">{children}</div>}
    </div>
  );
}

export { PageHeader };
