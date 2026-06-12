import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: '0-Tokens/Colors',
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj;

type Swatch = { name: string; className: string; textClass: string };

function ColorSwatch({ name, className, textClass }: Swatch) {
  return (
    <div className="flex flex-col gap-1">
      <div className={`h-12 w-full rounded-md border border-border ${className}`} />
      <span className={`text-xs font-medium ${textClass}`}>{name}</span>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider border-b border-border pb-1">
        {title}
      </h3>
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">{children}</div>
    </div>
  );
}

export const AllColors: Story = {
  name: 'All Colors',
  render: () => (
    <div className="space-y-8 p-4">
      <div>
        <h2 className="text-xl font-bold text-text-primary mb-1">Paleta de Colores</h2>
        <p className="text-sm text-text-secondary mb-6">
          Usá el toolbar "Tema" para alternar entre BO (Azul) y SIMP (Verde). Los colores
          de marca cambian — los de estado se mantienen invariantes.
        </p>
      </div>

      <Section title="Brand (cambia con el tema)">
        <ColorSwatch
          name="brand-primary"
          className="bg-brand-primary"
          textClass="text-text-secondary"
        />
        <ColorSwatch
          name="brand-secondary"
          className="bg-brand-secondary"
          textClass="text-text-secondary"
        />
        <ColorSwatch
          name="brand-highlight"
          className="bg-brand-highlight"
          textClass="text-text-secondary"
        />
        <ColorSwatch
          name="sidebar"
          className="bg-sidebar"
          textClass="text-text-secondary"
        />
        <ColorSwatch
          name="sidebar-accent"
          className="bg-sidebar-accent"
          textClass="text-text-secondary"
        />
      </Section>

      <Section title="Status (invariante)">
        <ColorSwatch
          name="success-bg"
          className="bg-status-success-bg border-status-success-border"
          textClass="text-status-success-text"
        />
        <ColorSwatch
          name="warning-bg"
          className="bg-status-warning-bg border-status-warning-border"
          textClass="text-status-warning-text"
        />
        <ColorSwatch
          name="error-bg"
          className="bg-status-error-bg border-status-error-border"
          textClass="text-status-error-text"
        />
        <ColorSwatch
          name="info-bg"
          className="bg-status-info-bg border-status-info-border"
          textClass="text-status-info-text"
        />
        <ColorSwatch
          name="neutral-bg"
          className="bg-status-neutral-bg border-status-neutral-border"
          textClass="text-status-neutral-text"
        />
      </Section>

      <Section title="Backgrounds">
        <ColorSwatch
          name="background"
          className="bg-background"
          textClass="text-text-secondary"
        />
        <ColorSwatch
          name="background-alt"
          className="bg-background-alt"
          textClass="text-text-secondary"
        />
        <ColorSwatch
          name="background-surface"
          className="bg-background-surface"
          textClass="text-text-secondary"
        />
        <ColorSwatch
          name="muted"
          className="bg-muted"
          textClass="text-text-secondary"
        />
      </Section>

      <Section title="Siniestros">
        <ColorSwatch
          name="pendiente"
          className="bg-siniestro-pendiente-bg border-siniestro-pendiente-border"
          textClass="text-siniestro-pendiente-text"
        />
        <ColorSwatch
          name="abierto"
          className="bg-siniestro-abierto-bg border-siniestro-abierto-border"
          textClass="text-siniestro-abierto-text"
        />
        <ColorSwatch
          name="finalizado"
          className="bg-siniestro-finalizado-bg border-siniestro-finalizado-border"
          textClass="text-siniestro-finalizado-text"
        />
        <ColorSwatch
          name="cancelado"
          className="bg-siniestro-cancelado-bg border-siniestro-cancelado-border"
          textClass="text-siniestro-cancelado-text"
        />
      </Section>

      <Section title="Visitas">
        <ColorSwatch
          name="pendiente"
          className="bg-visita-pendiente-bg border-visita-pendiente-border"
          textClass="text-visita-pendiente-text"
        />
        <ColorSwatch
          name="en proceso"
          className="bg-visita-proceso-bg border-visita-proceso-border"
          textClass="text-visita-proceso-text"
        />
        <ColorSwatch
          name="realizada"
          className="bg-visita-realizada-bg border-visita-realizada-border"
          textClass="text-visita-realizada-text"
        />
        <ColorSwatch
          name="revision"
          className="bg-visita-revision-bg border-visita-revision-border"
          textClass="text-visita-revision-text"
        />
        <ColorSwatch
          name="cancelada"
          className="bg-visita-cancelada-bg border-visita-cancelada-border"
          textClass="text-visita-cancelada-text"
        />
      </Section>

      <Section title="SRT">
        <ColorSwatch
          name="pendiente"
          className="bg-srt-pendiente-bg border-srt-pendiente-border"
          textClass="text-srt-pendiente-text"
        />
        <ColorSwatch
          name="cargado"
          className="bg-srt-cargado-bg border-srt-cargado-border"
          textClass="text-srt-cargado-text"
        />
        <ColorSwatch
          name="exportado"
          className="bg-srt-exportado-bg border-srt-exportado-border"
          textClass="text-srt-exportado-text"
        />
      </Section>
    </div>
  ),
};
