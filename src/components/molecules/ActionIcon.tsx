import * as React from 'react';
import { type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export interface ActionIconProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  variant?: 'default' | 'danger';
  tooltip?: string;
  iconSize?: number;
}

const variantClasses = {
  default:
    'text-muted-foreground border-border hover:text-brand-primary hover:bg-brand-highlight hover:border-brand-primary/20',
  danger:
    'text-muted-foreground border-border hover:text-[hsl(var(--status-error))] hover:bg-status-error-bg hover:border-status-error-border',
};

const ActionIcon = React.forwardRef<HTMLButtonElement, ActionIconProps>(
  (
    {
      icon: Icon,
      onClick,
      variant = 'default',
      tooltip,
      iconSize = 16,
      disabled,
      className,
      ...props
    },
    ref
  ) => {
    const button = (
      <button
        ref={ref}
        onClick={onClick}
        disabled={disabled}
        className={cn(
          'p-1.5 rounded-md border transition-colors disabled:opacity-50 disabled:pointer-events-none',
          variantClasses[variant],
          className
        )}
        {...props}
      >
        <Icon size={iconSize} />
      </button>
    );

    if (tooltip) {
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>{button}</TooltipTrigger>
            <TooltipContent>{tooltip}</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    }

    return button;
  }
);
ActionIcon.displayName = 'ActionIcon';

export { ActionIcon };
