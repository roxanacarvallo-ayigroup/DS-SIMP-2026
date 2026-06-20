import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { FormTextarea } from '@/components/molecules/FormTextarea';

const meta = {
  title: '2-molecules/FormTextarea',
  component: FormTextarea,
  parameters: { layout: 'centered' },
  tags: ['ai-generated'],
} satisfies Meta<typeof FormTextarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: 'observaciones',
    label: 'Observaciones',
    placeholder: 'Ingresá las observaciones del siniestro...',
  },
  play: async ({ canvas }) => {
    const textarea = canvas.getByRole('textbox');
    await expect(textarea).toBeVisible();
    await expect(textarea).not.toHaveAttribute('aria-invalid');
  },
};

export const WithHelpText: Story = {
  args: {
    id: 'descripcion',
    label: 'Descripción',
    helpText: 'Máximo 500 caracteres.',
    placeholder: 'Describí el incidente...',
  },
};

export const WithError: Story = {
  args: {
    id: 'motivo',
    label: 'Motivo del rechazo',
    error: 'Este campo es obligatorio.',
    placeholder: 'Ingresá el motivo...',
  },
  play: async ({ canvas }) => {
    const textarea = canvas.getByRole('textbox');
    await expect(textarea).toHaveAttribute('aria-invalid', 'true');
    await expect(canvas.getByText(/este campo es obligatorio/i)).toBeVisible();
  },
};

export const Disabled: Story = {
  args: {
    id: 'nota',
    label: 'Nota interna',
    placeholder: 'Campo bloqueado',
    disabled: true,
  },
};
