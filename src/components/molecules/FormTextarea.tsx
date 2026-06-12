import * as React from 'react';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';

export interface FormTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  label?: string;
  helpText?: string;
  error?: string;
}

const FormTextarea = React.forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  ({ id, label, helpText, error, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && <Label htmlFor={id}>{label}</Label>}
        <textarea
          id={id}
          ref={ref}
          className={cn(
            'flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 resize-y',
            error && 'border-[hsl(var(--status-error))] focus-visible:ring-[hsl(var(--status-error))]',
            className
          )}
          aria-describedby={
            error ? `${id}-error` : helpText ? `${id}-help` : undefined
          }
          aria-invalid={error ? 'true' : undefined}
          {...props}
        />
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
FormTextarea.displayName = 'FormTextarea';

export { FormTextarea };
