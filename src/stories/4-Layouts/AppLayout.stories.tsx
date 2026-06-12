import type { Meta, StoryObj } from '@storybook/react';
import { AppHeader } from '@/components/layout/AppHeader';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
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
} from 'lucide-react';
import { useState } from 'react';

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

function LayoutShell({ collapsed = false }: { collapsed?: boolean }) {
  const [active, setActive] = useState('siniestros');

  const items = sidebarItems.map((item) => ({
    ...item,
    active: item.id === active,
  }));

  return (
    <div className="flex h-screen overflow-hidden bg-background-alt">
      {/* Sidebar */}
      <Sidebar
        items={items}
        collapsed={collapsed}
        onItemClick={(item) => setActive(item.id)}
        logo={
          <div className="w-8 h-8 rounded-md bg-white/20 flex items-center justify-center text-white font-bold text-sm">
            MP
          </div>
        }
      />

      {/* Main */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <AppHeader
          title="MPRE 2026"
          actions={
            <button className="p-2 text-white/70 hover:text-white relative">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-400 rounded-full" />
            </button>
          }
          userMenu={
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                <User size={14} className="text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xs font-medium text-white">Ana García</span>
                <span className="text-[10px] text-white/60 uppercase">BackOffice</span>
              </div>
            </div>
          }
        />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-5xl space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-text-primary">Siniestros</h1>
              <p className="text-sm text-text-secondary mt-1">
                Módulo activo: <strong className="text-brand-primary">{active}</strong>
              </p>
            </div>

            <div className="flex gap-3">
              <Button>Nuevo siniestro</Button>
              <Button variant="outline">Exportar</Button>
            </div>

            {/* Mock content card */}
            <div className="bg-background-surface rounded-lg border border-border p-6">
              <p className="text-sm text-text-secondary">
                Seleccioná un ítem del menú para navegar. El header y sidebar cambian
                de color según el tema seleccionado en el toolbar de Storybook.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export const Default: Story = {
  name: 'App Layout (sidebar expandido)',
  render: () => <LayoutShell />,
};

export const CollapsedSidebar: Story = {
  name: 'App Layout (sidebar colapsado)',
  render: () => <LayoutShell collapsed />,
};

export const HeaderOnly: Story = {
  name: 'AppHeader aislado',
  parameters: { layout: 'padded' },
  render: () => (
    <AppHeader
      title="MPRE 2026"
      actions={
        <button className="p-2 text-white/70 hover:text-white">
          <Bell size={18} />
        </button>
      }
      userMenu={
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
            <User size={14} className="text-white" />
          </div>
          <span className="text-xs font-medium text-white">Ana García</span>
        </div>
      }
    />
  ),
};

export const SidebarOnly: Story = {
  name: 'Sidebar aislado',
  parameters: { layout: 'padded' },
  render: () => (
    <div className="h-[600px] w-fit">
      <Sidebar
        items={sidebarItems.map((i) => ({
          ...i,
          active: i.id === 'siniestros',
        }))}
        logo={
          <div className="w-8 h-8 rounded-md bg-white/20 flex items-center justify-center text-white font-bold text-sm">
            MP
          </div>
        }
      />
    </div>
  ),
};
