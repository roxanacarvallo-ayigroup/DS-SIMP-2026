import * as React from 'react';
import { type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';

export interface FormInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label?: string;
  helpText?: string;
  error?: string;
  startIcon?: LucideIcon;
  endIcon?: LucideIcon;
}

const FormInput = React.forwardRef<HTMLInputElement, FormInputProps>(
  (
    {
      id,
      label,
      helpText,
      error,
      startIcon: StartIcon,
      endIcon: EndIcon,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && <Label htmlFor={id}>{label}</Label>}
        <div className="relative">
          {StartIcon && (
            <StartIcon
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
          )}
          <input
            id={id}
            ref={ref}
            className={cn(
              'flex h-9 w-full rounded-md border border-input bg-background py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
              StartIcon ? 'pl-9 pr-3' : 'px-3',
              EndIcon ? 'pr-9' : '',
              error && 'border-[hsl(var(--status-error))] focus-visible:ring-[hsl(var(--status-error))]',
              className
            )}
            aria-describedby={
              error ? `${id}-error` : helpText ? `${id}-help` : undefined
            }
            aria-invalid={error ? 'true' : undefined}
            {...props}
          />
          {EndIcon && (
            <EndIcon
              size={16}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
          )}
        </div>
        {helpText && !error && (
          <span id={`${id}-help`} className="text-xs text-muted-foreground">
            {helpText}
          </span>
        )}
        {error && (
          <span
            id={`${id}-error`}
            className="text-xs text-status-error-text font-medium animate-in slide-in-from-top-1"
          >
            {error}
          </span>
        )}
      </div>
    );
  }
);
FormInput.displayName = 'FormInput';

export { FormInput };
