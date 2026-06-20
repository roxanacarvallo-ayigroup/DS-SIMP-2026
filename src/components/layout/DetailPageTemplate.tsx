import * as React from 'react';
import { cn } from '@/lib/utils';

export interface DetailPageTemplateProps {
  header: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

function DetailPageTemplate({ header, footer, children, className }: DetailPageTemplateProps) {
  return (
    <div className={cn('flex flex-col gap-6', className)}>
      {header}
      <div className="flex-1">{children}</div>
      {footer && (
        <div className="sticky bottom-0 bg-background border-t border-border px-6 py-4 -mx-6 -mb-6 flex items-center justify-end gap-3">
          {footer}
        </div>
      )}
    </div>
  );
}

export { DetailPageTemplate };
