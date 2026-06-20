import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TabItem {
  id: string;
  label: string;
  count?: number;
}

export interface TabBarProps {
  items: TabItem[];
  activeTab: string;
  onTabChange: (id: string) => void;
  className?: string;
}

function TabBar({ items, activeTab, onTabChange, className }: TabBarProps) {
  return (
    <div className={cn('border-b border-border', className)}>
      <nav className="flex space-x-8 -mb-px">
        {items.map((item) => {
          const isActive = item.id === activeTab;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={cn(
                'whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors',
                isActive
                  ? 'border-brand-primary text-brand-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary hover:border-border'
              )}
            >
              {item.label}
              {item.count !== undefined && (
                <span
                  className={cn(
                    'py-0.5 px-2 rounded-full text-xs font-medium',
                    isActive
                      ? 'bg-brand-highlight text-brand-primary'
                      : 'bg-muted text-text-tertiary'
                  )}
                >
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export { TabBar };
