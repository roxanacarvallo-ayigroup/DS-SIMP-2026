import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { EmptyState } from '@/components/molecules/EmptyState';
import { FileSearch, AlertCircle, Plus } from 'lucide-react';

const meta = {
  title: '2-molecules/EmptyState',
  component: EmptyState,
  parameters: { layout: 'centered' },
  tags: ['ai-generated'],
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'No hay datos para mostrar',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/no hay datos para mostrar/i)).toBeVisible();
  },
};

export const WithDescription: Story = {
  args: {
    title: 'No se encontraron expedientes',
    description: 'Probá ajustando los filtros de búsqueda o creá un nuevo expediente.',
    icon: FileSearch,
  },
};

export const WithAction: Story = {
  args: {
    title: 'Sin siniestros registrados',
    description: 'Todavía no hay siniestros en el sistema.',
    icon: AlertCircle,
    action: {
      label: 'Crear siniestro',
      onClick: () => {},
    },
  },
  play: async ({ canvas }) => {
    const actionButton = canvas.getByRole('button', { name: /crear siniestro/i });
    await expect(actionButton).toBeVisible();
  },
};

export const WithCustomIcon: Story = {
  args: {
    title: 'Agregá tu primer expediente',
    icon: Plus,
  },
};
