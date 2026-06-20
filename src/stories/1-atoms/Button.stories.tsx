import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, Download } from 'lucide-react';

const meta: Meta<typeof Button> = {
  title: '1-atoms/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs', 'ai-generated'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outline', 'ghost', 'danger', 'secondary'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'icon'],
    },
    disabled: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    children: 'Botón primario',
    variant: 'default',
    size: 'md',
  },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: /botón primario/i });
    await expect(button).toBeVisible();
    await expect(button).not.toBeDisabled();
  },
};

// Proves Tailwind CSS variables are loaded: bg-brand-primary resolves to rgb(26,32,35)
export const CssCheck: Story = {
  args: { children: 'CSS Check', variant: 'default' },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: /css check/i });
    await expect(getComputedStyle(button).backgroundColor).toBe('rgb(26, 32, 35)');
  },
};

export const Outline: Story = {
  args: {
    children: 'Outline',
    variant: 'outline',
  },
};

export const Ghost: Story = {
  args: {
    children: 'Ghost',
    variant: 'ghost',
  },
};

export const Danger: Story = {
  args: {
    children: 'Eliminar',
    variant: 'danger',
  },
};

export const Secondary: Story = {
  args: {
    children: 'Secundario',
    variant: 'secondary',
  },
};

export const IconButton: Story = {
  args: {
    size: 'icon',
    variant: 'default',
    children: <Plus size={16} />,
  },
};

export const WithLeadingIcon: Story = {
  args: {
    children: (
      <>
        <Plus size={16} />
        Agregar
      </>
    ),
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3 items-center">
      <Button variant="default">Primario</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="secondary">Secondary</Button>
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3 items-center">
      <Button size="sm">Pequeño</Button>
      <Button size="md">Mediano</Button>
      <Button size="lg">Grande</Button>
      <Button size="icon"><Plus size={16} /></Button>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3 items-center">
      <Button><Plus size={16} /> Nuevo expediente</Button>
      <Button variant="outline"><Download size={16} /> Exportar</Button>
      <Button variant="danger"><Trash2 size={16} /> Eliminar</Button>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3 items-center">
      <Button disabled>Primario</Button>
      <Button variant="outline" disabled>Outline</Button>
      <Button variant="danger" disabled>Danger</Button>
    </div>
  ),
};
