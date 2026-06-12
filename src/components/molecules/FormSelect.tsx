import * as React from 'react';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export interface SelectOption {
  value: string;
  label: string;
}

export interface FormSelectProps {
  id: string;
  label?: string;
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}

function FormSelect({
  id,
  label,
  options,
  value,
  onChange,
  placeholder = 'Seleccionar...',
  error,
  disabled,
  className,
}: FormSelectProps) {
  return (
    <div className={cn('flex flex-col gap-1.5 w-full', className)}>
      {label && <Label htmlFor={id}>{label}</Label>}
      <Select value={value} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger
          id={id}
          className={cn(
            error && 'border-[hsl(var(--status-error))] focus:ring-[hsl(var(--status-error))]'
          )}
          aria-describedby={error ? `${id}-error` : undefined}
          aria-invalid={error ? 'true' : undefined}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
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

export { FormSelect };
