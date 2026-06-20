import * as React from 'react';
import { AlertTriangle, XCircle, Info, CheckCircle2 } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const alertBannerVariants = cva(
  'rounded-lg border p-4 flex items-start gap-3',
  {
    variants: {
      variant: {
        warning: 'bg-status-warning-bg border-status-warning-border text-status-warning-text',
        error:   'bg-status-error-bg border-status-error-border text-status-error-text',
        info:    'bg-status-info-bg border-status-info-border text-status-info-text',
        success: 'bg-status-success-bg border-status-success-border text-status-success-text',
      },
    },
    defaultVariants: {
      variant: 'warning',
    },
  }
);

const defaultIcons: Record<string, React.ReactNode> = {
  warning: <AlertTriangle size={18} className="shrink-0 mt-0.5" />,
  error:   <XCircle size={18} className="shrink-0 mt-0.5" />,
  info:    <Info size={18} className="shrink-0 mt-0.5" />,
  success: <CheckCircle2 size={18} className="shrink-0 mt-0.5" />,
};

export type AlertBannerVariant = 'warning' | 'error' | 'info' | 'success';

export interface AlertBannerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertBannerVariants> {
  title: string;
  description?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}

function AlertBanner({
  variant = 'warning',
  title,
  description,
  action,
  icon,
  className,
  ...props
}: AlertBannerProps) {
  const resolvedIcon = icon ?? defaultIcons[variant ?? 'warning'];

  return (
    <div className={cn(alertBannerVariants({ variant }), className)} {...props}>
      {resolvedIcon}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold">{title}</p>
        {description && (
          <p className="text-sm mt-0.5 opacity-90">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export { AlertBanner, alertBannerVariants };
