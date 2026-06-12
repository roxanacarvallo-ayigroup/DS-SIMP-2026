import type { Meta, StoryObj } from '@storybook/react';
import { ActionIcon } from '@/components/molecules/ActionIcon';
import { Eye, Edit, Trash2, Download, Plus } from 'lucide-react';

const meta: Meta<typeof ActionIcon> = {
  title: '2-molecules/ActionIcon',
  component: ActionIcon,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'danger'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof ActionIcon>;

export const Default: Story = {
  args: {
    icon: Eye,
    variant: 'default',
    tooltip: 'Ver detalle',
  },
};

export const Danger: Story = {
  args: {
    icon: Trash2,
    variant: 'danger',
    tooltip: 'Eliminar',
  },
};

export const WithTooltip: Story = {
  render: () => (
    <div className="flex gap-2">
      <ActionIcon icon={Eye} tooltip="Ver detalle" />
      <ActionIcon icon={Edit} tooltip="Editar" />
      <ActionIcon icon={Download} tooltip="Descargar" />
      <ActionIcon icon={Trash2} variant="danger" tooltip="Eliminar" />
    </div>
  ),
};

export const TableRowActions: Story = {
  name: 'In Table Row Context',
  render: () => (
    <div className="bg-background-surface border border-border rounded-lg p-4">
      <table className="w-full">
        <thead>
          <tr className="bg-brand-primary text-brand-text-on">
            <th className="px-4 py-3 text-xs font-semibold text-left uppercase tracking-wider">
              Siniestro
            </th>
            <th className="px-4 py-3 text-xs font-semibold text-left uppercase tracking-wider">
              Trabajador
            </th>
            <th className="px-4 py-3 text-xs font-semibold text-left uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody>
          {['SIN-001', 'SIN-002', 'SIN-003'].map((sin) => (
            <tr key={sin} className="border-b border-border hover:bg-background-alt">
              <td className="px-4 py-3 text-sm">{sin}</td>
              <td className="px-4 py-3 text-sm">Trabajador Ejemplo</td>
              <td className="px-4 py-3">
                <div className="flex gap-1.5">
                  <ActionIcon icon={Eye} tooltip="Ver" />
                  <ActionIcon icon={Edit} tooltip="Editar" />
                  <ActionIcon icon={Trash2} variant="danger" tooltip="Eliminar" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    icon: Plus,
    disabled: true,
    tooltip: 'No disponible',
  },
};
