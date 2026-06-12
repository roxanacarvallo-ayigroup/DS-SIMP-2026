import * as React from 'react';
import { AlertTriangle, Info, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/molecules/Spinner';

export type ConfirmModalVariant = 'warning' | 'danger' | 'info' | 'success';

export interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: string;
  variant?: ConfirmModalVariant;
  confirmLabel?: string;
  cancelLabel?: string;
  isLoading?: boolean;
  confirmDisabled?: boolean;
}

interface VariantConfig {
  bg: string;
  icon: typeof AlertTriangle;
  iconColor: string;
  confirmClassName: string;
}

const VARIANT_CONFIG: Record<ConfirmModalVariant, VariantConfig> = {
  warning: {
    bg: 'bg-amber-100',
    icon: AlertTriangle,
    iconColor: 'text-amber-500',
    confirmClassName: 'bg-brand-primary hover:bg-brand-secondary text-brand-text-on',
  },
  danger: {
    bg: 'bg-red-100',
    icon: AlertTriangle,
    iconColor: 'text-red-500',
    confirmClassName: 'bg-[hsl(var(--status-error))] hover:bg-red-700 text-white',
  },
  info: {
    bg: 'bg-blue-100',
    icon: Info,
    iconColor: 'text-blue-500',
    confirmClassName: 'bg-brand-primary hover:bg-brand-secondary text-brand-text-on',
  },
  success: {
    bg: 'bg-green-100',
    icon: CheckCircle,
    iconColor: 'text-green-600',
    confirmClassName: 'bg-[hsl(var(--status-success))] hover:bg-green-700 text-white',
  },
};

function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title,
  description,
  variant = 'warning',
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  isLoading = false,
  confirmDisabled = false,
}: ConfirmModalProps) {
  const { bg, icon: Icon, iconColor, confirmClassName } =
    VARIANT_CONFIG[variant] ?? VARIANT_CONFIG.warning;

  const isDisabled = confirmDisabled || isLoading;

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-md px-0 pb-0">
        <div className="px-8 pt-8 pb-6 flex flex-col items-center text-center gap-4">
          {/* Icon */}
          <div
            className={cn('w-16 h-16 rounded-full flex items-center justify-center', bg)}
          >
            <Icon className={cn('w-8 h-8', iconColor)} />
          </div>

          {/* Title */}
          <DialogTitle className="text-xl font-bold text-text-primary leading-tight">
            {title}
          </DialogTitle>

          {/* Description */}
          {description && (
            <DialogDescription className="text-sm text-text-secondary leading-relaxed">
              {description}
            </DialogDescription>
          )}

          {/* Buttons */}
          <div className="w-full flex gap-3 mt-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={onClose}
              disabled={isLoading}
            >
              {cancelLabel}
            </Button>
            <button
              onClick={onConfirm}
              disabled={isDisabled}
              className={cn(
                'flex-1 py-2 px-4 text-sm font-bold rounded-md transition-all active:scale-95 inline-flex items-center justify-center gap-2',
                confirmClassName,
                isDisabled && 'opacity-40 cursor-not-allowed active:scale-100'
              )}
            >
              {isLoading && <Spinner size="sm" />}
              {confirmLabel}
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export { ConfirmModal };
