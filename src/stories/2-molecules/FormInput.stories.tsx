import type { Meta, StoryObj } from '@storybook/react';
import { FormInput } from '@/components/molecules/FormInput';
import { Search, User } from 'lucide-react';

const meta: Meta<typeof FormInput> = {
  title: '2-molecules/FormInput',
  component: FormInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof FormInput>;

export const Default: Story = {
  args: {
    id: 'default',
    placeholder: 'Escribí algo...',
  },
};

export const WithLabel: Story = {
  args: {
    id: 'with-label',
    label: 'Nombre del empleado',
    placeholder: 'Ej: Juan Pérez',
  },
};

export const WithHelpText: Story = {
  args: {
    id: 'with-help',
    label: 'CUIL',
    placeholder: '20-12345678-5',
    helpText: 'Ingresá el CUIL sin guiones',
  },
};

export const WithError: Story = {
  args: {
    id: 'with-error',
    label: 'Email',
    placeholder: 'usuario@empresa.com',
    value: 'texto-invalido',
    error: 'El formato de email no es válido',
  },
};

export const WithStartIcon: Story = {
  args: {
    id: 'search',
    placeholder: 'Buscar siniestro...',
    startIcon: Search,
  },
};

export const WithEndIcon: Story = {
  args: {
    id: 'user-end',
    label: 'Usuario',
    placeholder: 'Nombre de usuario',
    endIcon: User,
  },
};

export const Disabled: Story = {
  args: {
    id: 'disabled',
    label: 'Campo deshabilitado',
    value: 'No editable',
    disabled: true,
  },
};

export const AllStates: Story = {
  render: () => (
    <div className="w-[360px] space-y-4">
      <FormInput id="s1" label="Normal" placeholder="Escribí algo..." />
      <FormInput
        id="s2"
        label="Con ícono de búsqueda"
        placeholder="Buscar..."
        startIcon={Search}
      />
      <FormInput
        id="s3"
        label="Con error"
        placeholder="usuario@ejemplo.com"
        error="Este campo es obligatorio"
      />
      <FormInput
        id="s4"
        label="Deshabilitado"
        value="No editable"
        disabled
      />
    </div>
  ),
};
