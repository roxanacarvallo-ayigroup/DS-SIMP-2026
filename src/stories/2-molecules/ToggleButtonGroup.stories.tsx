import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { useState } from 'react';
import { ToggleButtonGroup } from '@/components/molecules/ToggleButtonGroup';
import { CheckCircle2, XCircle, Clock } from 'lucide-react';

const meta = {
  title: '2-molecules/ToggleButtonGroup',
  component: ToggleButtonGroup,
  parameters: { layout: 'padded' },
  tags: ['ai-generated'],
  args: { options: [], value: null, onChange: () => {} },
} satisfies Meta<typeof ToggleButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

const autorizacionOptions = [
  { value: 'si', label: 'Autorizado', icon: <CheckCircle2 size={16} />, variant: 'success' as const },
  { value: 'no', label: 'No autorizado', icon: <XCircle size={16} />, variant: 'error' as const },
  { value: 'sin_respuesta', label: 'Sin respuesta', icon: <Clock size={16} />, variant: 'neutral' as const },
];

export const Autorizacion: Story = {
  render: () => {
    const [value, setValue] = useState<string | null>(null);
    return (
      <div className="w-96 space-y-3">
        <p className="text-sm text-text-secondary">Respuesta UERT:</p>
        <ToggleButtonGroup
          options={autorizacionOptions}
          value={value}
          onChange={setValue}
        />
        {value && (
          <p className="text-xs text-text-tertiary">Seleccionado: <strong>{value}</strong></p>
        )}
      </div>
    );
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Autorizado' })).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'No autorizado' })).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Sin respuesta' })).toBeVisible();
  },
};

export const WithPreselected: Story = {
  render: () => {
    const [value, setValue] = useState<string | null>('si');
    return (
      <div className="w-96">
        <ToggleButtonGroup
          options={autorizacionOptions}
          value={value}
          onChange={setValue}
        />
      </div>
    );
  },
};

export const SimpleOptions: Story = {
  render: () => {
    const [value, setValue] = useState<string | null>(null);
    return (
      <div className="w-64">
        <ToggleButtonGroup
          options={[
            { value: 'si', label: 'Sí', variant: 'success' },
            { value: 'no', label: 'No', variant: 'error' },
          ]}
          value={value}
          onChange={setValue}
        />
      </div>
    );
  },
};
