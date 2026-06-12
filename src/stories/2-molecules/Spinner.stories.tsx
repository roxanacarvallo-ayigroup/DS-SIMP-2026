import type { Meta, StoryObj } from '@storybook/react';
import { Spinner } from '@/components/molecules/Spinner';

const meta: Meta<typeof Spinner> = {
  title: '2-molecules/Spinner',
  component: Spinner,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Spinner>;

export const Small: Story = {
  args: { size: 'sm' },
};

export const Medium: Story = {
  args: { size: 'md' },
};

export const Large: Story = {
  args: { size: 'lg' },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex gap-8 items-center">
      <div className="flex flex-col items-center gap-2">
        <Spinner size="sm" />
        <span className="text-xs text-text-secondary">sm</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner size="md" />
        <span className="text-xs text-text-secondary">md</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner size="lg" />
        <span className="text-xs text-text-secondary">lg</span>
      </div>
    </div>
  ),
};

export const InButton: Story = {
  render: () => (
    <button
      disabled
      className="h-9 px-4 rounded-md bg-brand-primary text-brand-text-on text-sm font-semibold inline-flex items-center gap-2 opacity-70 cursor-not-allowed"
    >
      <Spinner size="sm" />
      Guardando...
    </button>
  ),
};
