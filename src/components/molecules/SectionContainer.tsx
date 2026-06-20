import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SectionContainerProps {
  title: React.ReactNode;
  children: React.ReactNode;
  action?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

function SectionContainer({ title, children, action, icon, className }: SectionContainerProps) {
  return (
    <div
      className={cn(
        'bg-background-surface rounded-lg shadow-sm border border-border overflow-hidden',
        className
      )}
    >
      <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-background-alt/50">
        <h3 className="text-sm font-semibold text-text-primary flex items-center gap-2">
          {icon}
          {title}
        </h3>
        {action}
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

export { SectionContainer };
