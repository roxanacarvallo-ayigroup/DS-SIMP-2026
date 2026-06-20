import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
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

export const WithFilters: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/filtrar por/i)).toBeVisible();
    await expect(canvas.getByRole('button', { name: /buscar/i })).toBeVisible();
  },
  args: {
    title: 'Contratos',
    actions: (
      <Button size="sm">
        <Plus size={14} />
        Nuevo contrato
      </Button>
    ),
    onSearch: () => alert('Buscar'),
    onClear: () => alert('Limpiar'),
    filters: (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-text-secondary">Cliente</label>
          <input
            className="h-9 px-3 rounded-md border border-border text-sm bg-background focus:outline-none focus:ring-1 focus:ring-ring"
            placeholder="Razón social..."
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-text-secondary">CUIT</label>
          <input
            className="h-9 px-3 rounded-md border border-border text-sm bg-background focus:outline-none focus:ring-1 focus:ring-ring"
            placeholder="20-12345678-9"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-text-secondary">Estado</label>
          <select className="h-9 px-3 rounded-md border border-border text-sm bg-background focus:outline-none focus:ring-1 focus:ring-ring">
            <option value="">Todos</option>
            <option value="activo">Activo</option>
            <option value="inactivo">Inactivo</option>
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-text-secondary">Póliza</label>
          <input
            className="h-9 px-3 rounded-md border border-border text-sm bg-background focus:outline-none focus:ring-1 focus:ring-ring"
            placeholder="Nro póliza..."
          />
        </div>
      </div>
    ),
  },
};
