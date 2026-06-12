import type { Meta, StoryObj } from '@storybook/react';
import { Drawer } from '@/components/organisms/Drawer';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { FileText } from 'lucide-react';

const meta: Meta<typeof Drawer> = {
  title: '3-organisms/Drawer',
  component: Drawer,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Drawer>;

function DrawerDemo({
  size = 'md',
  withFooter = false,
  withHeaderIcon = false,
  subtitle = '',
}: {
  size?: 'sm' | 'md' | 'lg';
  withFooter?: boolean;
  withHeaderIcon?: boolean;
  subtitle?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Abrir Drawer ({size})</Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="Detalle del siniestro"
        subtitle={subtitle || undefined}
        size={size}
        headerIcon={
          withHeaderIcon ? (
            <FileText size={18} className="text-status-success-text" />
          ) : undefined
        }
        footer={
          withFooter ? (
            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={() => setOpen(false)}>Guardar cambios</Button>
            </div>
          ) : undefined
        }
      >
        <div className="p-6 space-y-4">
          <p className="text-sm text-text-secondary">
            Contenido del panel lateral. Puede incluir formularios, detalles del
            registro, historial de cambios, etc.
          </p>
          <div className="space-y-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-lg border border-border bg-background-surface text-sm"
              >
                <span className="text-text-secondary">Campo {i + 1}</span>
                <span className="font-medium text-text-primary">Valor {i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </Drawer>
    </>
  );
}

export const Default: Story = {
  render: () => <DrawerDemo />,
};

export const Small: Story = {
  render: () => <DrawerDemo size="sm" />,
};

export const Large: Story = {
  render: () => <DrawerDemo size="lg" />,
};

export const WithFooter: Story = {
  render: () => <DrawerDemo withFooter />,
};

export const WithHeaderIcon: Story = {
  render: () => (
    <DrawerDemo
      withHeaderIcon
      subtitle="SIN-2024-00123 — Acero SA"
      withFooter
    />
  ),
};
