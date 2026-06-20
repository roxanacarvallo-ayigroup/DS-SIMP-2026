import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { AlertBanner } from '@/components/molecules/AlertBanner';
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';

const meta = {
  title: '2-molecules/AlertBanner',
  component: AlertBanner,
  parameters: { layout: 'padded' },
  tags: ['ai-generated'],
  args: { title: '' },
  argTypes: {
    variant: {
      control: 'select',
      options: ['warning', 'error', 'info', 'success'],
    },
  },
} satisfies Meta<typeof AlertBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Warning: Story = {
  args: {
    variant: 'warning',
    title: 'Lugar de ocurrencia incompleto',
    description: 'Completá la dirección del siniestro para continuar con el trámite.',
    action: (
      <Button size="sm" variant="outline">
        <MapPin size={14} />
        Completar
      </Button>
    ),
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/lugar de ocurrencia incompleto/i)).toBeVisible();
  },
};

export const Error: Story = {
  args: {
    variant: 'error',
    title: 'Error al guardar',
    description: 'No se pudieron guardar los cambios. Intentá nuevamente.',
  },
};

export const Info: Story = {
  args: {
    variant: 'info',
    title: 'Siniestro en revisión',
    description: 'Este expediente está siendo revisado por el área médica.',
  },
};

export const Success: Story = {
  args: {
    variant: 'success',
    title: 'Autorización UERT enviada',
    description: 'La solicitud fue enviada correctamente. Plazo de respuesta: 48 hs.',
  },
};

export const TitleOnly: Story = {
  args: {
    variant: 'warning',
    title: 'El plazo de respuesta SRT vence en 2 días.',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-3 w-full max-w-xl">
      <AlertBanner variant="warning" title="Warning — plazo próximo a vencer" />
      <AlertBanner variant="error" title="Error — falta documentación obligatoria" />
      <AlertBanner variant="info" title="Info — en revisión por área médica" />
      <AlertBanner variant="success" title="Éxito — trámite completado correctamente" />
    </div>
  ),
};
