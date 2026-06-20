import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ListPageTemplate } from '@/components/layout/ListPageTemplate';
import { DetailPageTemplate } from '@/components/layout/DetailPageTemplate';
import { PageHeader } from '@/components/molecules/PageHeader';
import { TabBar } from '@/components/molecules/TabBar';
import { BulkActionBar } from '@/components/organisms/BulkActionBar';
import { DataTable, type ColumnDef } from '@/components/organisms/DataTable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Home,
  FileText,
  Users,
  Building2,
  ClipboardList,
  Settings,
  Bell,
  User,
  BarChart2,
  Trash2,
  Download,
} from 'lucide-react';

type SiniestroRow = {
  id: string;
  cliente: string;
  estado: string;
  fecha: string;
};

const mockData: SiniestroRow[] = Array.from({ length: 8 }).map((_, i) => ({
  id: `SIN-2024-${String(i + 1).padStart(5, '0')}`,
  cliente: ['HORIZONTE', 'IAPSER', 'APPC', 'SANCOR'][i % 4],
  estado: ['Pendiente', 'Abierto', 'Cerrado', 'Cancelado'][i % 4],
  fecha: `${String((i % 28) + 1).padStart(2, '0')}/06/2024`,
}));

const mockColumns: ColumnDef<SiniestroRow>[] = [
  { accessorKey: 'id', header: 'Expediente' },
  { accessorKey: 'cliente', header: 'Cliente' },
  { accessorKey: 'estado', header: 'Estado' },
  { accessorKey: 'fecha', header: 'Fecha' },
];

const meta: Meta = {
  title: '4-Layouts/AppLayout',
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj;

const sidebarItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'siniestros', label: 'Siniestros', icon: FileText, active: true, badge: 12 },
  { id: 'visitas', label: 'Visitas', icon: Users },
  {
    id: 'establecimientos',
    label: 'Establecimientos',
    icon: Building2,
    children: [
      { id: 'lista', label: 'Lista', icon: Building2 },
      { id: 'mapa', label: 'Mapa', icon: Building2 },
    ],
  },
  { id: 'contratos', label: 'Contratos', icon: ClipboardList },
  { id: 'presentaciones', label: 'Presentaciones', icon: BarChart2 },
  { id: 'config', label: 'Configuración', icon: Settings },
];

const sharedHeaderUserMenu = (
  <div className="flex items-center gap-2">
    <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center">
      <User size={14} className="text-text-secondary" />
    </div>
    <div className="flex flex-col leading-none">
      <span className="text-xs font-medium text-text-primary">Ana García</span>
      <span className="text-[10px] text-text-tertiary uppercase">BackOffice</span>
    </div>
  </div>
);

const sharedHeaderActions = (
  <button className="p-2 text-text-secondary hover:text-text-primary relative">
    <Bell size={18} />
    <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-400 rounded-full" />
  </button>
);

const sharedLogo = (
  <div className="w-8 h-8 rounded-md bg-white/20 flex items-center justify-center text-white font-bold text-sm">
    MP
  </div>
);

const tabItems = [
  { id: 'todos', label: 'Todos', count: 148 },
  { id: 'pendientes', label: 'Pendientes', count: 34 },
  { id: 'en-proceso', label: 'En proceso', count: 21 },
  { id: 'cerrados', label: 'Cerrados', count: 93 },
];

export const WithListTemplate: Story = {
  name: 'Con ListPageTemplate',
  render: () => {
    const [activeTab, setActiveTab] = useState('todos');
    const [selectedRows, setSelectedRows] = useState<SiniestroRow[]>([]);
    const [selectionKey, setSelectionKey] = useState(0);
    const [activeItem, setActiveItem] = useState('siniestros');

    const items = sidebarItems.map((item) => ({ ...item, active: item.id === activeItem }));

    return (
      <AppLayout
        sidebarItems={items}
        onSidebarItemClick={(item) => setActiveItem(item.id)}
        sidebarLogo={sharedLogo}
        headerTitle="MPRE 2026"
        headerActions={sharedHeaderActions}
        headerUserMenu={sharedHeaderUserMenu}
      >
        <ListPageTemplate
          header={
            <PageHeader
              title="Siniestros"
              subtitle="Gestión de expedientes de siniestros laborales"
              actions={<Button>Nuevo siniestro</Button>}
              filters={
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-text-secondary">Cliente</label>
                    <Input placeholder="Razón social..." />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-text-secondary">Estado</label>
                    <Input placeholder="Todos..." />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-text-secondary">Fecha</label>
                    <Input type="date" />
                  </div>
                </div>
              }
            />
          }
          tabs={
            <TabBar items={tabItems} activeTab={activeTab} onTabChange={setActiveTab} />
          }
          bulkBar={
            <BulkActionBar
              selectedCount={selectedRows.length}
              onClearSelection={() => setSelectionKey((k) => k + 1)}
              actions={
                <>
                  <Button variant="outline" size="sm">
                    <Download size={14} />
                    Exportar
                  </Button>
                  <Button variant="danger" size="sm">
                    <Trash2 size={14} />
                    Eliminar
                  </Button>
                </>
              }
            />
          }
        >
          <DataTable
            columns={mockColumns}
            data={mockData}
            selectable
            selectionKey={selectionKey}
            onSelectionChange={setSelectedRows}
          />
        </ListPageTemplate>
      </AppLayout>
    );
  },
};

export const WithDetailTemplate: Story = {
  name: 'Con DetailPageTemplate',
  render: () => {
    const [activeItem, setActiveItem] = useState('siniestros');

    const items = sidebarItems.map((item) => ({ ...item, active: item.id === activeItem }));

    return (
      <AppLayout
        sidebarItems={items}
        onSidebarItemClick={(item) => setActiveItem(item.id)}
        sidebarLogo={sharedLogo}
        headerTitle="MPRE 2026"
        headerActions={sharedHeaderActions}
        headerUserMenu={sharedHeaderUserMenu}
      >
        <DetailPageTemplate
          header={
            <PageHeader
              title="Expediente SIN-2024-00123"
              subtitle="Siniestro laboral"
              actions={
                <Button variant="outline" size="sm">
                  <Download size={14} className="mr-1.5" />
                  Descargar PDF
                </Button>
              }
            />
          }
          footer={
            <>
              <Button variant="outline">Cancelar</Button>
              <Button>Guardar cambios</Button>
            </>
          }
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="bg-background-surface rounded-lg border border-border p-6 flex flex-col gap-4">
              <h2 className="text-sm font-semibold text-text-primary uppercase tracking-wider">Datos del siniestro</h2>
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                <div>
                  <span className="text-text-tertiary block">Número</span>
                  <span className="text-text-primary font-medium">SIN-2024-00123</span>
                </div>
                <div>
                  <span className="text-text-tertiary block">Fecha del siniestro</span>
                  <span className="text-text-primary font-medium">03/06/2024</span>
                </div>
                <div>
                  <span className="text-text-tertiary block">Tipo</span>
                  <span className="text-text-primary font-medium">Laboral</span>
                </div>
                <div>
                  <span className="text-text-tertiary block">Estado</span>
                  <span className="text-text-primary font-medium">En proceso</span>
                </div>
              </div>
            </div>

            <div className="bg-background-surface rounded-lg border border-border p-6 flex flex-col gap-4">
              <h2 className="text-sm font-semibold text-text-primary uppercase tracking-wider">Datos del asegurado</h2>
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                <div>
                  <span className="text-text-tertiary block">Nombre</span>
                  <span className="text-text-primary font-medium">Juan Pérez</span>
                </div>
                <div>
                  <span className="text-text-tertiary block">CUIL</span>
                  <span className="text-text-primary font-medium">20-12345678-9</span>
                </div>
                <div>
                  <span className="text-text-tertiary block">Establecimiento</span>
                  <span className="text-text-primary font-medium">Empresa SA</span>
                </div>
                <div>
                  <span className="text-text-tertiary block">Provincia</span>
                  <span className="text-text-primary font-medium">Buenos Aires</span>
                </div>
              </div>
            </div>

            <div className="bg-background-surface rounded-lg border border-border p-6 flex flex-col gap-4 md:col-span-2">
              <h2 className="text-sm font-semibold text-text-primary uppercase tracking-wider">Descripción del hecho</h2>
              <p className="text-sm text-text-secondary leading-relaxed">
                El trabajador sufrió un accidente en su lugar de trabajo al resbalar en un piso mojado sin señalización,
                resultando en una fractura de tobillo derecho. El hecho ocurrió durante el horario laboral habitual.
                Se presentó la documentación médica correspondiente y se inició el proceso de evaluación.
              </p>
            </div>
          </div>
        </DetailPageTemplate>
      </AppLayout>
    );
  },
};

export const CollapsedSidebar: Story = {
  name: 'App Layout (sidebar colapsado)',
  render: () => {
    const [activeItem, setActiveItem] = useState('siniestros');

    const items = sidebarItems.map((item) => ({ ...item, active: item.id === activeItem }));

    return (
      <AppLayout
        sidebarItems={items}
        onSidebarItemClick={(item) => setActiveItem(item.id)}
        sidebarLogo={sharedLogo}
        headerTitle="MPRE 2026"
        headerActions={sharedHeaderActions}
        headerUserMenu={sharedHeaderUserMenu}
        defaultCollapsed
      >
        <div className="bg-background-surface rounded-lg border border-border p-6">
          <p className="text-sm text-text-secondary">
            El sidebar arranca colapsado. Hacé clic en el botón del pie del sidebar para expandirlo.
          </p>
        </div>
      </AppLayout>
    );
  },
};

export const HeaderOnly: Story = {
  name: 'AppHeader aislado',
  parameters: { layout: 'padded' },
  render: () => (
    <AppLayout
      sidebarItems={sidebarItems}
      headerTitle="MPRE 2026"
      headerActions={sharedHeaderActions}
      headerUserMenu={sharedHeaderUserMenu}
    >
      <div className="bg-background-surface rounded-lg border border-border p-6">
        <p className="text-sm text-text-secondary">Contenido de ejemplo.</p>
      </div>
    </AppLayout>
  ),
};
