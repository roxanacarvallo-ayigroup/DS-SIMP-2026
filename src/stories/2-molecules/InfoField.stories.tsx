import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { InfoField } from '@/components/molecules/InfoField';

const meta = {
  title: '2-molecules/InfoField',
  component: InfoField,
  parameters: { layout: 'centered' },
  tags: ['ai-generated'],
  args: { label: '' },
} satisfies Meta<typeof InfoField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Número de siniestro',
    value: 'SIN-2024-00123',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Número de siniestro')).toBeVisible();
    await expect(canvas.getByText('SIN-2024-00123')).toBeVisible();
  },
};

export const EmptyValue: Story = {
  args: {
    label: 'Fecha de alta',
    value: undefined,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('—')).toBeVisible();
  },
};

export const WithReactNodeValue: Story = {
  args: {
    label: 'CUIT del empleador',
    value: '30-71234567-9',
  },
};

export const Grid: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-6 p-4 w-96">
      <InfoField label="Trabajador" value="García, Juan Carlos" />
      <InfoField label="CUIL" value="20-12345678-9" />
      <InfoField label="Empleador" value="Aceros del Sur SA" />
      <InfoField label="CUIT" value="30-71234567-9" />
      <InfoField label="Diagnóstico" value={undefined} />
      <InfoField label="Fecha de alta" value="15/06/2025" />
    </div>
  ),
};
