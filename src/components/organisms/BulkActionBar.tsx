import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BulkActionBarProps {
  selectedCount: number;
  onClearSelection: () => void;
  actions?: React.ReactNode;
  className?: string;
}

function BulkActionBar({ selectedCount, onClearSelection, actions, className }: BulkActionBarProps) {
  if (selectedCount === 0) return null;

  return (
    <div
      className={cn(
        'bg-brand-highlight border border-brand-primary/20 rounded-lg px-4 py-3 flex items-center justify-between animate-in fade-in duration-200',
        className
      )}
    >
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-brand-primary">
          {selectedCount} {selectedCount === 1 ? 'elemento seleccionado' : 'elementos seleccionados'}
        </span>
        <button
          type="button"
          onClick={onClearSelection}
          className="text-sm text-text-secondary hover:text-text-primary transition-colors"
        >
          Deseleccionar todo
        </button>
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

export { BulkActionBar };
