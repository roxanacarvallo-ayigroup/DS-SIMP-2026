import * as React from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface StateTransitionProps {
  from?: string;
  to: string;
  className?: string;
}

function StateTransition({ from, to, className }: StateTransitionProps) {
  return (
    <div className={cn('inline-flex items-center gap-1.5 text-xs', className)}>
      {from && (
        <>
          <span className="px-2 py-0.5 rounded border border-border bg-background text-text-secondary">
            {from}
          </span>
          <ArrowRight size={12} className="text-text-tertiary shrink-0" />
        </>
      )}
      <span className="px-2 py-0.5 rounded border border-border bg-background text-text-secondary">
        {to}
      </span>
    </div>
  );
}

export { StateTransition };
