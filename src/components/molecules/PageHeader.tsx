import * as React from 'react';
import { Filter } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  filters?: React.ReactNode;
  onSearch?: () => void;
  onClear?: () => void;
  className?: string;
  children?: React.ReactNode;
}

function PageHeader({
  title,
  subtitle,
  actions,
  filters,
  onSearch,
  onClear,
  className,
  children,
}: PageHeaderProps) {
  const hasFilters = Boolean(filters);

  return (
    <div
      className={cn(
        'flex flex-col gap-4 mb-6',
        hasFilters && 'bg-background-surface rounded-lg shadow-sm border border-border p-6',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">{title}</h1>
          {subtitle && (
            <p className="text-sm text-text-secondary mt-0.5">{subtitle}</p>
          )}
        </div>
        {actions && <div className="flex items-center gap-3">{actions}</div>}
      </div>

      {hasFilters && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-text-secondary">
            <Filter size={16} />
            <span className="text-xs font-semibold uppercase tracking-wider">Filtrar por</span>
          </div>

          <div>{filters}</div>

          <div className="flex justify-end items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onClear}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
            >
              Limpiar filtros
            </button>
            <Button size="sm" onClick={onSearch}>
              Buscar
            </Button>
          </div>
        </div>
      )}

      {children && <div className="w-full">{children}</div>}
    </div>
  );
}

export { PageHeader };
