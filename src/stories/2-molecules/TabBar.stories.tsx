import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { TabBar } from '@/components/molecules/TabBar';

const meta: Meta<typeof TabBar> = {
  title: '2-molecules/TabBar',
  component: TabBar,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof TabBar>;

export const Default: Story = {
  render: (args) => {
    const [active, setActive] = useState(args.items[0].id);
    return <TabBar {...args} activeTab={active} onTabChange={setActive} />;
  },
  args: {
    items: [
      { id: 'dashboard', label: 'Dashboard' },
      { id: 'siniestros', label: 'Siniestros' },
      { id: 'visitas', label: 'Visitas' },
    ],
    activeTab: 'dashboard',
  },
};

export const WithCounts: Story = {
  render: (args) => {
    const [active, setActive] = useState(args.items[0].id);
    return <TabBar {...args} activeTab={active} onTabChange={setActive} />;
  },
  args: {
    items: [
      { id: 'todos', label: 'Todos', count: 128 },
      { id: 'pendiente', label: 'Pendiente', count: 34 },
      { id: 'abierto', label: 'Abierto', count: 67 },
      { id: 'finalizado', label: 'Cerrado', count: 20 },
      { id: 'cancelado', label: 'Cancelado', count: 7 },
    ],
    activeTab: 'todos',
  },
};

export const ManyTabs: Story = {
  render: (args) => {
    const [active, setActive] = useState(args.items[0].id);
    return <TabBar {...args} activeTab={active} onTabChange={setActive} />;
  },
  args: {
    items: [
      { id: 'todos', label: 'Todos', count: 243 },
      { id: 'pendiente', label: 'Pendiente', count: 34 },
      { id: 'abierto', label: 'Abierto', count: 67 },
      { id: 'en-proceso', label: 'En proceso', count: 89 },
      { id: 'finalizado', label: 'Finalizado', count: 20 },
      { id: 'cancelado', label: 'Cancelado', count: 7 },
      { id: 'archivado', label: 'Archivado', count: 26 },
    ],
    activeTab: 'todos',
  },
};
