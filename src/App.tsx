import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/molecules/StatusBadge';
import { ActionIcon } from '@/components/molecules/ActionIcon';
import { FormInput } from '@/components/molecules/FormInput';
import { FormSelect } from '@/components/molecules/FormSelect';
import { PageHeader } from '@/components/molecules/PageHeader';
import { Spinner } from '@/components/molecules/Spinner';
import { Drawer } from '@/components/organisms/Drawer';
import { ConfirmModal } from '@/components/organisms/ConfirmModal';
import { AppHeader } from '@/components/layout/AppHeader';
import { Eye, Edit, Trash2, Plus, Search, Bell, User } from 'lucide-react';

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [theme, setTheme] = useState<'bo' | 'simp'>('bo');

  return (
    <div data-theme={theme === 'simp' ? 'simp' : undefined} className="min-h-screen bg-background-alt">
      {/* Header */}
      <AppHeader
        title="DS MPRE 2026 — Dev Preview"
        actions={
          <button
            onClick={() => setTheme((t) => (t === 'bo' ? 'simp' : 'bo'))}
            className="text-xs text-text-secondary hover:text-text-primary border border-border px-3 py-1 rounded-md"
          >
            Tema: {theme.toUpperCase()}
          </button>
        }
        userMenu={
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center">
              <User size={14} className="text-text-secondary" />
            </div>
            <span className="text-xs font-medium text-text-primary">Dev</span>
          </div>
        }
      />

      {/* Content */}
      <main className="p-8 space-y-8 max-w-4xl mx-auto">
        <PageHeader
          title="Componentes DS MPRE 2026"
          subtitle="Vista de desarrollo — abrí Storybook para la documentación completa"
          actions={
            <Button onClick={() => setDrawerOpen(true)}>
              <Plus size={14} />
              Abrir Drawer
            </Button>
          }
        />

        {/* Buttons */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-text-secondary uppercase tracking-wider">Buttons</h2>
          <div className="flex flex-wrap gap-3">
            <Button>Primario</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="secondary">Secondary</Button>
          </div>
        </section>

        {/* Status Badges */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-text-secondary uppercase tracking-wider">Status Badges</h2>
          <div className="flex flex-wrap gap-3">
            <StatusBadge variant="success">Finalizado</StatusBadge>
            <StatusBadge variant="error">Cancelado</StatusBadge>
            <StatusBadge variant="warning">Pendiente</StatusBadge>
            <StatusBadge variant="info">Abierto</StatusBadge>
            <StatusBadge variant="neutral">Sin estado</StatusBadge>
          </div>
        </section>

        {/* Form fields */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-text-secondary uppercase tracking-wider">Form Fields</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
            <FormInput
              id="search"
              label="Buscar trabajador"
              placeholder="Nombre o CUIL..."
              startIcon={Search}
            />
            <FormSelect
              id="estado"
              label="Estado del siniestro"
              options={[
                { value: 'pendiente', label: 'Pendiente' },
                { value: 'abierto', label: 'Abierto' },
                { value: 'finalizado', label: 'Finalizado' },
              ]}
            />
          </div>
        </section>

        {/* Action Icons */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-text-secondary uppercase tracking-wider">Action Icons</h2>
          <div className="flex gap-2">
            <ActionIcon icon={Eye} tooltip="Ver" />
            <ActionIcon icon={Edit} tooltip="Editar" />
            <ActionIcon icon={Trash2} variant="danger" tooltip="Eliminar" />
          </div>
        </section>

        {/* Spinners */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-text-secondary uppercase tracking-wider">Spinners</h2>
          <div className="flex gap-6 items-center">
            <Spinner size="sm" />
            <Spinner size="md" />
            <Spinner size="lg" />
          </div>
        </section>

        {/* Modals */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-text-secondary uppercase tracking-wider">Organisms</h2>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setModalOpen(true)}>
              Abrir ConfirmModal
            </Button>
          </div>
        </section>
      </main>

      {/* Drawer */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Detalle del expediente"
        subtitle="SIN-2024-00123"
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => setDrawerOpen(false)}>
              Cerrar
            </Button>
            <Button>Guardar</Button>
          </div>
        }
      >
        <div className="p-6">
          <p className="text-sm text-text-secondary">Contenido del panel lateral.</p>
        </div>
      </Drawer>

      {/* ConfirmModal */}
      <ConfirmModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={() => setModalOpen(false)}
        title="¿Confirmar acción?"
        description="Esta acción modificará el estado del expediente."
        confirmLabel="Confirmar"
        variant="warning"
      />
    </div>
  );
}
