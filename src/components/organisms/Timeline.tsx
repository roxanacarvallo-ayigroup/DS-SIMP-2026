import * as React from 'react';
import { cn } from '@/lib/utils';

const iconVariantClasses = {
  success: 'border-status-success-border text-status-success-text',
  error:   'border-status-error-border text-status-error-text',
  warning: 'border-status-warning-border text-status-warning-text',
  info:    'border-status-info-border text-status-info-text',
  neutral: 'border-border text-text-secondary',
};

// ─── TimelineEvent ────────────────────────────────────────────────────────────

export interface TimelineEventProps {
  icon: React.ReactNode;
  iconVariant?: keyof typeof iconVariantClasses;
  title: string;
  timestamp: string;
  isLast?: boolean;
  children?: React.ReactNode;
}

function TimelineEvent({
  icon,
  iconVariant = 'neutral',
  title,
  timestamp,
  isLast = false,
  children,
}: TimelineEventProps) {
  return (
    <div className="relative flex gap-4 pb-8">
      {!isLast && (
        <div className="absolute left-5 top-12 bottom-0 w-0.5 bg-border" />
      )}
      <div
        className={cn(
          'relative flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border-2 bg-background-surface z-10',
          iconVariantClasses[iconVariant]
        )}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0 pt-1">
        <h4 className="text-sm font-bold text-text-primary">{title}</h4>
        <p className="text-xs text-text-tertiary mt-0.5">{timestamp}</p>
        {children && <div className="mt-2">{children}</div>}
      </div>
    </div>
  );
}

// ─── Timeline ────────────────────────────────────────────────────────────────

export interface TimelineProps {
  children: React.ReactNode;
  className?: string;
}

function Timeline({ children, className }: TimelineProps) {
  return <div className={cn('relative', className)}>{children}</div>;
}

export { Timeline, TimelineEvent };
