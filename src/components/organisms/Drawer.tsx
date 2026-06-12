import * as React from 'react';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';

export type DrawerSize = 'sm' | 'md' | 'lg';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: DrawerSize;
  headerIcon?: React.ReactNode;
}

const sizeClasses: Record<DrawerSize, string> = {
  sm: 'w-[360px] sm:max-w-[360px]',
  md: 'w-[520px] sm:max-w-[520px]',
  lg: 'w-[680px] sm:max-w-[680px]',
};

function Drawer({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  size = 'md',
  headerIcon,
}: DrawerProps) {
  return (
    <Sheet open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <SheetContent
        side="right"
        className={cn(
          'p-0 flex flex-col',
          sizeClasses[size]
        )}
      >
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center gap-3 bg-background-surface flex-shrink-0">
          {headerIcon && (
            <div className="p-2 bg-status-success-bg rounded-lg flex-shrink-0">
              {headerIcon}
            </div>
          )}
          <SheetHeader className="space-y-0.5 text-left flex-1 min-w-0">
            <SheetTitle className="text-base font-bold text-text-primary truncate">
              {title}
            </SheetTitle>
            {subtitle && (
              <SheetDescription className="text-[11px] text-text-tertiary font-medium tracking-tight">
                {subtitle}
              </SheetDescription>
            )}
          </SheetHeader>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto bg-background-alt">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="p-4 border-t border-border bg-background-surface flex-shrink-0">
            {footer}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

export { Drawer };
