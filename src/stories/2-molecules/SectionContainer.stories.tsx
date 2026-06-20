import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { SectionContainer } from '@/components/molecules/SectionContainer';
import { InfoField } from '@/components/molecules/InfoField';
import { Button } from '@/components/ui/button';
import { FileText, Edit } from 'lucide-react';

const meta = {
  title: '2-molecules/SectionContainer',
  component: SectionContainer,
  parameters: { layout: 'padded' },
  tags: ['ai-generated'],
} satisfies Meta<typeof SectionContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Datos del siniestro',
    children: (
      <div className="grid grid-cols-2 gap-6">
        <InfoField label="Trabajador" value="García, Juan Carlos" />
        <InfoField label="CUIL" value="20-12345678-9" />
        <InfoField label="Fecha del siniestro" value="10/06/2025" />
        <InfoField label="Diagnóstico" value="Fractura de radio" />
      </div>
    ),
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: /datos del siniestro/i })).toBeVisible();
  },
};

export const WithAction: Story = {
  args: {
    title: 'Lugar de ocurrencia',
    action: (
      <Button size="sm" variant="outline">
        <Edit size={14} />
        Editar
      </Button>
    ),
    children: (
      <div className="grid grid-cols-2 gap-6">
        <InfoField label="Calle" value="Av. Rivadavia 1234" />
        <InfoField label="Localidad" value="CABA" />
      </div>
    ),
  },
};

export const WithIcon: Story = {
  args: {
    title: 'Documentación adjunta',
    icon: <FileText size={16} className="text-text-tertiary" />,
    children: (
      <p className="text-sm text-text-secondary">No hay documentos adjuntos.</p>
    ),
  },
};
