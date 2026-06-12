import type { Meta, StoryObj } from '@storybook/react';
import { ConfirmModal, type ConfirmModalVariant } from '@/components/organisms/ConfirmModal';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const meta: Meta<typeof ConfirmModal> = {
  title: '3-organisms/ConfirmModal',
  component: ConfirmModal,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ConfirmModal>;

function ModalDemo({
  variant = 'warning',
  title,
  description,
  confirmLabel,
  withLoading = false,
}: {
  variant?: ConfirmModalVariant;
  title: string;
  description?: string;
  confirmLabel?: string;
  withLoading?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleConfirm = () => {
    if (withLoading) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setOpen(false);
      }, 2000);
    } else {
      setOpen(false);
    }
  };

  return (
    <>
      <Button
        variant={variant === 'danger' ? 'danger' : 'default'}
        onClick={() => setOpen(true)}
      >
        Abrir ({variant})
      </Button>
      <ConfirmModal
        open={open}
        onClose={() => !loading && setOpen(false)}
        onConfirm={handleConfirm}
        title={title}
        description={description}
        variant={variant}
        confirmLabel={confirmLabel ?? 'Confirmar'}
        isLoading={loading}
      />
    </>
  );
}

export const Warning: Story = {
  render: () => (
    <ModalDemo
      variant="warning"
      title="¿Confirmar cambio de estado?"
      description="El siniestro pasará a estado Abierto. Esta acción puede revertirse."
      confirmLabel="Sí, confirmar"
    />
  ),
};

export const Danger: Story = {
  render: () => (
    <ModalDemo
      variant="danger"
      title="¿Eliminar expediente?"
      description="Esta acción es irreversible. Todos los datos del expediente serán eliminados permanentemente."
      confirmLabel="Eliminar"
    />
  ),
};

export const Info: Story = {
  render: () => (
    <ModalDemo
      variant="info"
      title="¿Generar informe SRT?"
      description="Se generará el informe para el período seleccionado. Podés descargarlo desde la bandeja de exportaciones."
      confirmLabel="Generar informe"
    />
  ),
};

export const Success: Story = {
  render: () => (
    <ModalDemo
      variant="success"
      title="¿Aprobar visita?"
      description="La visita pasará a estado Presentada y quedará registrada en el sistema."
      confirmLabel="Aprobar"
    />
  ),
};

export const WithLoading: Story = {
  render: () => (
    <ModalDemo
      variant="warning"
      title="¿Confirmar acción?"
      description="El proceso puede tardar algunos segundos."
      confirmLabel="Confirmar"
      withLoading
    />
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <ModalDemo
        variant="warning"
        title="Warning"
        description="Acción con consecuencias moderadas."
      />
      <ModalDemo
        variant="danger"
        title="Danger"
        description="Acción destructiva e irreversible."
        confirmLabel="Eliminar"
      />
      <ModalDemo
        variant="info"
        title="Info"
        description="Confirmación informativa."
        confirmLabel="Continuar"
      />
      <ModalDemo
        variant="success"
        title="Success"
        description="Confirmación de acción positiva."
        confirmLabel="Aprobar"
      />
    </div>
  ),
};
