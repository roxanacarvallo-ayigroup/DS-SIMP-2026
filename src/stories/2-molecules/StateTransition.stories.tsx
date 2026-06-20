import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { StateTransition } from '@/components/molecules/StateTransition';

const meta = {
  title: '2-molecules/StateTransition',
  component: StateTransition,
  parameters: { layout: 'centered' },
  tags: ['ai-generated'],
  args: { to: '' },
} satisfies Meta<typeof StateTransition>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    from: 'Pendiente',
    to: 'Abierto',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Pendiente')).toBeVisible();
    await expect(canvas.getByText('Abierto')).toBeVisible();
  },
};

export const InitialState: Story = {
  args: {
    to: 'Pendiente',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Pendiente')).toBeVisible();
  },
};

export const FullFlow: Story = {
  render: () => (
    <div className="space-y-2 p-4">
      <StateTransition to="Pendiente" />
      <StateTransition from="Pendiente" to="Abierto" />
      <StateTransition from="Abierto" to="Finalizado" />
    </div>
  ),
};
