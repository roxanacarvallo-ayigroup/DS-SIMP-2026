import type { Meta, StoryObj } from '@storybook/react';
import { PageHeader } from '@/components/molecules/PageHeader';
import { Button } from '@/components/ui/button';
import { Plus, Download } from 'lucide-react';

const meta: Meta<typeof PageHeader> = {
  title: '2-molecules/PageHeader',
  component: PageHeader,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof PageHeader>;

export const TitleOnly: Story = {
  args: {
    title: 'Siniestros',
  },
};

export const WithSubtitle: Story = {
  args: {
    title: 'Siniestros',
    subtitle: 'Gestión de accidentes laborales y enfermedades profesionales',
  },
};

export const WithActions: Story = {
  args: {
    title: 'Siniestros',
    subtitle: '128 expedientes en total',
    actions: (
      <>
        <Button variant="outline" size="sm">
          <Download size={14} />
          Exportar
        </Button>
        <Button size="sm">
          <Plus size={14} />
          Nuevo siniestro
        </Button>
      </>
    ),
  },
};

export const WithFilterSlot: Story = {
  args: {
    title: 'Contratos',
    actions: (
      <Button size="sm">
        <Plus size={14} />
        Nuevo contrato
      </Button>
    ),
    children: (
      <div className="flex gap-3">
        <input
          className="h-9 px-3 rounded-md border border-border text-sm bg-background focus:outline-none focus:ring-1 focus:ring-ring"
          placeholder="Buscar por razón social..."
        />
        <select className="h-9 px-3 rounded-md border border-border text-sm bg-background focus:outline-none focus:ring-1 focus:ring-ring">
          <option value="">Todos los estados</option>
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
        </select>
      </div>
    ),
  },
};
