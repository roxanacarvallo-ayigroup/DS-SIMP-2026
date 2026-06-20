import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Timeline, TimelineEvent } from '@/components/organisms/Timeline';
import { StateTransition } from '@/components/molecules/StateTransition';
import {
  CheckCircle2,
  XCircle,
  Clock,
  FileText,
  AlertTriangle,
} from 'lucide-react';

const meta = {
  title: '3-organisms/Timeline',
  component: Timeline,
  parameters: { layout: 'padded' },
  tags: ['ai-generated'],
  args: { children: null },
} satisfies Meta<typeof Timeline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="max-w-md">
      <Timeline>
        <TimelineEvent
          icon={<CheckCircle2 size={18} />}
          iconVariant="success"
          title="Siniestro finalizado"
          timestamp="15/06/2025 · 10:42 · María López"
          isLast={false}
        >
          <StateTransition from="Abierto" to="Finalizado" />
        </TimelineEvent>
        <TimelineEvent
          icon={<FileText size={18} />}
          iconVariant="info"
          title="Formulario SRT cargado"
          timestamp="12/06/2025 · 14:30 · Juan Pérez"
          isLast={false}
        />
        <TimelineEvent
          icon={<Clock size={18} />}
          iconVariant="neutral"
          title="Siniestro creado"
          timestamp="10/06/2025 · 09:15 · Sistema"
          isLast
        >
          <StateTransition to="Pendiente" />
        </TimelineEvent>
      </Timeline>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Siniestro finalizado')).toBeVisible();
    await expect(canvas.getByText('Siniestro creado')).toBeVisible();
  },
};

export const WithAllVariants: Story = {
  render: () => (
    <div className="max-w-md">
      <Timeline>
        <TimelineEvent
          icon={<CheckCircle2 size={18} />}
          iconVariant="success"
          title="Evento success"
          timestamp="15/06/2025"
        />
        <TimelineEvent
          icon={<XCircle size={18} />}
          iconVariant="error"
          title="Evento error"
          timestamp="14/06/2025"
        />
        <TimelineEvent
          icon={<AlertTriangle size={18} />}
          iconVariant="warning"
          title="Evento warning"
          timestamp="13/06/2025"
        />
        <TimelineEvent
          icon={<FileText size={18} />}
          iconVariant="info"
          title="Evento info"
          timestamp="12/06/2025"
        />
        <TimelineEvent
          icon={<Clock size={18} />}
          iconVariant="neutral"
          title="Evento neutral"
          timestamp="10/06/2025"
          isLast
        />
      </Timeline>
    </div>
  ),
};
