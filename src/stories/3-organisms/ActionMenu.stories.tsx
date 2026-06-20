import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { ActionMenu } from '@/components/organisms/ActionMenu';
import { ActionIcon } from '@/components/molecules/ActionIcon';
import { MoreVertical, Eye, Edit, Trash2, CheckCircle2 } from 'lucide-react';

const meta = {
  title: '3-organisms/ActionMenu',
  component: ActionMenu,
  parameters: { layout: 'centered' },
  tags: ['ai-generated'],
} satisfies Meta<typeof ActionMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

const defaultItems = [
  { label: 'Ver detalle', icon: <Eye size={15} />, onClick: () => {} },
  { label: 'Editar', icon: <Edit size={15} />, onClick: () => {} },
  { label: 'Eliminar', icon: <Trash2 size={15} />, onClick: () => {}, variant: 'danger' as const },
];

export const Default: Story = {
  args: {
    items: defaultItems,
    trigger: <ActionIcon icon={MoreVertical} aria-label="Acciones" />,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /acciones/i })).toBeVisible();
  },
};

export const WithDisabledItem: Story = {
  args: {
    items: [
      { label: 'Ver detalle', icon: <Eye size={15} />, onClick: () => {} },
      { label: 'Finalizar', icon: <CheckCircle2 size={15} />, onClick: () => {}, disabled: true },
      { label: 'Eliminar', icon: <Trash2 size={15} />, onClick: () => {}, variant: 'danger' as const },
    ],
    trigger: <ActionIcon icon={MoreVertical} aria-label="Acciones" />,
  },
};

export const AlignStart: Story = {
  args: {
    items: defaultItems,
    align: 'start',
    trigger: <ActionIcon icon={MoreVertical} aria-label="Acciones" />,
  },
};
