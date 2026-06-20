import type { Meta, StoryObj } from '@storybook/react';
import { BulkActionBar } from '@/components/organisms/BulkActionBar';
import { Button } from '@/components/ui/button';
import { UserPlus, Download, Trash2, Send, Archive } from 'lucide-react';

const meta: Meta<typeof BulkActionBar> = {
  title: '3-organisms/BulkActionBar',
  component: BulkActionBar,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof BulkActionBar>;

export const Default: Story = {
  args: {
    selectedCount: 3,
    onClearSelection: () => {},
    actions: (
      <>
        <Button variant="outline" size="sm">
          <UserPlus size={14} />
          Asignar
        </Button>
        <Button variant="outline" size="sm">
          <Download size={14} />
          Exportar
        </Button>
      </>
    ),
  },
};

export const SingleItem: Story = {
  args: {
    selectedCount: 1,
    onClearSelection: () => {},
    actions: (
      <>
        <Button variant="outline" size="sm">
          <UserPlus size={14} />
          Asignar
        </Button>
        <Button variant="outline" size="sm">
          <Download size={14} />
          Exportar
        </Button>
      </>
    ),
  },
};

export const WithManyActions: Story = {
  args: {
    selectedCount: 12,
    onClearSelection: () => {},
    actions: (
      <>
        <Button variant="outline" size="sm">
          <UserPlus size={14} />
          Asignar
        </Button>
        <Button variant="outline" size="sm">
          <Download size={14} />
          Exportar
        </Button>
        <Button variant="outline" size="sm">
          <Send size={14} />
          Notificar
        </Button>
        <Button variant="outline" size="sm">
          <Archive size={14} />
          Archivar
        </Button>
        <Button variant="outline" size="sm">
          <Trash2 size={14} />
          Eliminar
        </Button>
      </>
    ),
  },
};

export const Hidden: Story = {
  args: {
    selectedCount: 0,
    onClearSelection: () => {},
    actions: (
      <Button variant="outline" size="sm">
        <Download size={14} />
        Exportar
      </Button>
    ),
  },
};
