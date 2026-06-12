import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: '0-Tokens/Typography',
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj;

export const Headings: Story = {
  render: () => (
    <div className="space-y-4 p-4">
      <h1 className="text-4xl font-bold text-text-primary">H1 — Título principal (2.25rem)</h1>
      <h2 className="text-3xl font-bold text-text-primary">H2 — Sección (1.875rem)</h2>
      <h3 className="text-2xl font-bold text-text-primary">H3 — Sub-sección (1.5rem)</h3>
      <h4 className="text-xl font-semibold text-text-primary">H4 — Encabezado de tarjeta (1.25rem)</h4>
      <h5 className="text-lg font-semibold text-text-primary">H5 — Etiqueta de grupo (1.125rem)</h5>
      <h6 className="text-base font-semibold text-text-primary">H6 — Sublabel (1rem)</h6>
    </div>
  ),
};

export const BodyText: Story = {
  render: () => (
    <div className="space-y-4 p-4 max-w-prose">
      <p className="text-base text-text-primary">
        Texto primario — body base. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Se usa para contenido principal de la interfaz.
      </p>
      <p className="text-sm text-text-primary">
        Texto primario pequeño (text-sm). Filas de tabla, celdas de datos, contenido de tarjetas.
      </p>
      <p className="text-sm text-text-secondary">
        Texto secundario — etiquetas, ayuda contextual, información de soporte.
      </p>
      <p className="text-xs text-text-tertiary">
        Texto terciario — timestamps, metadatos, texto de apoyo muy discreto.
      </p>
      <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
        Label tipo header de tabla — uppercase tracking-wider
      </p>
      <p className="text-sm font-medium text-brand-primary">
        Enlace / texto de marca — text-brand-primary (cambia con tema)
      </p>
    </div>
  ),
};
