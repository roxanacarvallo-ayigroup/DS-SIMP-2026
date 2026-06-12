import * as React from 'react';
import { cn } from '@/lib/utils';

export interface AppHeaderProps {
  logo?: React.ReactNode;
  title?: string;
  actions?: React.ReactNode;
  userMenu?: React.ReactNode;
  className?: string;
}

function AppHeader({ logo, title, actions, userMenu, className }: AppHeaderProps) {
  return (
    <header
      className={cn(
        'h-16 bg-brand-primary text-brand-text-on shadow-sm flex items-center justify-between px-6 sticky top-0 z-40',
        className
      )}
    >
      {/* Left: logo + title */}
      <div className="flex items-center gap-3">
        {logo && <div className="flex-shrink-0">{logo}</div>}
        {title && (
          <span className="text-lg font-semibold tracking-tight">{title}</span>
        )}
      </div>

      {/* Right: actions + user menu */}
      <div className="flex items-center gap-3">
        {actions && <div className="flex items-center gap-2">{actions}</div>}
        {userMenu && (
          <div className="flex items-center gap-2 pl-3 border-l border-white/20">
            {userMenu}
          </div>
        )}
      </div>
    </header>
  );
}

export { AppHeader };
