import type { Meta, StoryObj } from '@storybook/react';
import { FormSelect } from '@/components/molecules/FormSelect';

const estadoOptions = [
  { value: 'pendiente', label: 'Pendiente' },
  { value: 'abierto', label: 'Abierto' },
  { value: 'finalizado', label: 'Finalizado' },
  { value: 'cancelado', label: 'Cancelado' },
];

const meta: Meta<typeof FormSelect> = {
  title: '2-molecules/FormSelect',
  component: FormSelect,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof FormSelect>;

export const Default: Story = {
  args: {
    id: 'estado',
    options: estadoOptions,
    placeholder: 'Seleccionar estado...',
  },
};

export const WithLabel: Story = {
  args: {
    id: 'estado-label',
    label: 'Estado del siniestro',
    options: estadoOptions,
    placeholder: 'Seleccionar...',
  },
};

export const WithError: Story = {
  args: {
    id: 'estado-error',
    label: 'Estado del siniestro',
    options: estadoOptions,
    placeholder: 'Seleccionar...',
    error: 'Debés seleccionar un estado',
  },
};

export const Disabled: Story = {
  args: {
    id: 'estado-disabled',
    label: 'Estado',
    options: estadoOptions,
    value: 'abierto',
    disabled: true,
  },
};
