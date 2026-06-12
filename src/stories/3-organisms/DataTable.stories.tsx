import type { Meta, StoryObj } from '@storybook/react';
import { DataTable } from '@/components/organisms/DataTable';
import { StatusBadge } from '@/components/molecules/StatusBadge';
import { ActionIcon } from '@/components/molecules/ActionIcon';
import { Eye, Edit, Trash2 } from 'lucide-react';
import type { ColumnDef } from '@tanstack/react-table';

// ── Mock data ──────────────────────────────────────────────────────────────────

type Empleado = {
  id: string;
  nombre: string;
  cuil: string;
  empresa: string;
  estado: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  estadoLabel: string;
  fecha: string;
};

const empleados: Empleado[] = [
  {
    id: 'EMP-001',
    nombre: 'Gómez, Juan Carlos',
    cuil: '20-12345678-5',
    empresa: 'Acero SA',
    estado: 'info',
    estadoLabel: 'Activo',
    fecha: '2024-03-15',
  },
  {
    id: 'EMP-002',
    nombre: 'Fernández, María Laura',
    cuil: '27-98765432-1',
    empresa: 'Constructora Norte',
    estado: 'success',
    estadoLabel: 'Finalizado',
    fecha: '2024-01-20',
  },
  {
    id: 'EMP-003',
    nombre: 'Martínez, Roberto',
    cuil: '20-55443322-9',
    empresa: 'Logística Sur SRL',
    estado: 'warning',
    estadoLabel: 'Pendiente',
    fecha: '2024-04-02',
  },
  {
    id: 'EMP-004',
    nombre: 'López, Ana María',
    cuil: '27-11223344-0',
    empresa: 'Petroquímica Delta',
    estado: 'error',
    estadoLabel: 'Cancelado',
    fecha: '2024-02-11',
  },
  {
    id: 'EMP-005',
    nombre: 'Rodríguez, Carlos',
    cuil: '20-77665544-3',
    empresa: 'Transporte Unido',
    estado: 'neutral',
    estadoLabel: 'Sin estado',
    fecha: '2024-05-30',
  },
  {
    id: 'EMP-006',
    nombre: 'García, Elena',
    cuil: '27-33221100-8',
    empresa: 'Minera Regional',
    estado: 'info',
    estadoLabel: 'En revisión',
    fecha: '2024-06-01',
  },
];

// ── Column definitions ─────────────────────────────────────────────────────────

const columns: ColumnDef<Empleado, unknown>[] = [
  {
    accessorKey: 'id',
    header: 'ID',
    enableSorting: true,
  },
  {
    accessorKey: 'nombre',
    header: 'Trabajador',
    enableSorting: true,
    cell: ({ row }) => (
      <div>
        <div className="font-medium text-text-primary">{row.original.nombre}</div>
        <div className="text-xs text-text-secondary">{row.original.cuil}</div>
      </div>
    ),
  },
  {
    accessorKey: 'empresa',
    header: 'Empresa',
    enableSorting: true,
  },
  {
    accessorKey: 'fecha',
    header: 'Fecha',
    enableSorting: true,
    cell: ({ row }) =>
      new Date(row.original.fecha).toLocaleDateString('es-AR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
  },
  {
    accessorKey: 'estadoLabel',
    header: 'Estado',
    enableSorting: false,
    cell: ({ row }) => (
      <StatusBadge variant={row.original.estado} size="sm">
        {row.original.estadoLabel}
      </StatusBadge>
    ),
  },
  {
    id: 'actions',
    header: 'Acciones',
    enableSorting: false,
    cell: ({ row }) => (
      <div className="flex gap-1.5">
        <ActionIcon icon={Eye} tooltip={`Ver ${row.original.id}`} />
        <ActionIcon icon={Edit} tooltip="Editar" />
        <ActionIcon icon={Trash2} variant="danger" tooltip="Eliminar" />
      </div>
    ),
  },
];

// ── Meta ───────────────────────────────────────────────────────────────────────

const meta: Meta<typeof DataTable> = {
  title: '3-organisms/DataTable',
  component: DataTable,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof DataTable>;

export const Default: Story = {
  render: () => (
    <DataTable<Empleado> columns={columns} data={empleados} />
  ),
};

export const Loading: Story = {
  render: () => (
    <DataTable<Empleado> columns={columns} data={[]} isLoading />
  ),
};

export const Empty: Story = {
  render: () => (
    <DataTable<Empleado>
      columns={columns}
      data={[]}
      emptyMessage="No se encontraron empleados"
    />
  ),
};

export const WithRowClick: Story = {
  render: () => (
    <DataTable<Empleado>
      columns={columns}
      data={empleados}
      onRowClick={(row) => alert(`Clicked: ${row.nombre}`)}
    />
  ),
};

export const SmallPageSize: Story = {
  render: () => (
    <DataTable<Empleado> columns={columns} data={empleados} pageSize={3} />
  ),
};
