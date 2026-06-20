import type { Meta, StoryObj } from '@storybook/react';
import { StatusBadge, type BadgeStatus } from '@/components/molecules/StatusBadge';
import { CheckCircle, XCircle, AlertTriangle, Info as InfoIcon } from 'lucide-react';

const meta: Meta<typeof StatusBadge> = {
  title: '2-molecules/StatusBadge',
  component: StatusBadge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['success', 'error', 'warning', 'info', 'neutral'] as BadgeStatus[],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof StatusBadge>;

export const Success: Story = {
  args: { variant: 'success', children: 'Finalizado', size: 'md' },
};

export const Error: Story = {
  args: { variant: 'error', children: 'Cancelado', size: 'md' },
};

export const Warning: Story = {
  args: { variant: 'warning', children: 'Pendiente', size: 'md' },
};

export const InfoBadge: Story = {
  name: 'Info',
  args: { variant: 'info', children: 'Abierto', size: 'md' },
};

export const Neutral: Story = {
  args: { variant: 'neutral', children: 'Sin estado', size: 'md' },
};

export const AllVariants: Story = {
  name: 'All Variants',
  render: () => (
    <div className="flex flex-wrap gap-3 items-center">
      <StatusBadge variant="success">Finalizado</StatusBadge>
      <StatusBadge variant="error">Cancelado</StatusBadge>
      <StatusBadge variant="warning">Pendiente</StatusBadge>
      <StatusBadge variant="info">Abierto</StatusBadge>
      <StatusBadge variant="neutral">Sin estado</StatusBadge>
    </div>
  ),
};

export const AllSizes: Story = {
  name: 'All Sizes',
  render: () => (
    <div className="flex flex-wrap gap-3 items-end">
      <StatusBadge variant="success" size="sm">Pequeño</StatusBadge>
      <StatusBadge variant="success" size="md">Mediano</StatusBadge>
      <StatusBadge variant="success" size="lg">Grande</StatusBadge>
    </div>
  ),
};

export const WithIcons: Story = {
  name: 'With Icons',
  render: () => (
    <div className="flex flex-wrap gap-3 items-center">
      <StatusBadge variant="success" icon={<CheckCircle size={14} />}>
        Finalizado
      </StatusBadge>
      <StatusBadge variant="error" icon={<XCircle size={14} />}>
        Cancelado
      </StatusBadge>
      <StatusBadge variant="warning" icon={<AlertTriangle size={14} />}>
        Pendiente
      </StatusBadge>
      <StatusBadge variant="info" icon={<InfoIcon size={14} />}>
        Abierto
      </StatusBadge>
    </div>
  ),
};

export const ThemeInvariant: Story = {
  name: 'Theme Invariant (cambia toolbar)',
  render: () => (
    <div className="space-y-4">
      <p className="text-sm text-text-secondary">
        Estos colores NO cambian con el tema BO/SIMP. Solo los colores de marca
        (brand-primary, sidebar, etc.) cambian.
      </p>
      <div className="flex flex-wrap gap-3">
        <StatusBadge variant="success">Éxito — siempre verde</StatusBadge>
        <StatusBadge variant="error">Error — siempre rojo</StatusBadge>
        <StatusBadge variant="warning">Warning — siempre naranja</StatusBadge>
        <StatusBadge variant="info">Info — siempre azul</StatusBadge>
      </div>
    </div>
  ),
};
