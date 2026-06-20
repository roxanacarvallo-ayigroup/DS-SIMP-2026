# ds-mpre-2026

Design System para los productos MPRE. Construido sobre React 19, TypeScript, Tailwind CSS y Radix UI. Soporta múltiples temas de marca y expone componentes atómicos, moleculares y organismos listos para consumir.

---

## Stack

| Capa | Tecnología |
|------|------------|
| UI | React 19 + TypeScript 5 |
| Estilos | Tailwind CSS 3 + CSS custom properties |
| Variantes | Class Variance Authority (CVA) |
| Primitivas accesibles | Radix UI |
| Tablas | TanStack Table v8 |
| Iconos | Lucide React |
| Documentación | Storybook 10 |
| Build | Vite 6 |

---

## Comandos

```bash
# Instalar dependencias
npm install

# Dev preview (puerto 5174)
npm run dev

# Storybook
npm run storybook

# Build de librería
npm run build
```

---

## Temas

El sistema soporta dos temas intercambiables vía clase en el `<html>`:

| Tema | Clase | Color primario |
|------|-------|----------------|
| BO | `theme-bo` (default) | `#1269d1` |
| SIMP | `theme-simp` | `#49800b` |

Los tokens de status (success, warning, error, info, neutral) son invariantes entre temas.

### Colores de dominio

Además de los tokens base, el sistema incluye colores semánticos por dominio:

- **Siniestros**: `pendiente`, `abierto`, `finalizado`, `cancelado`
- **Visitas**: `pendiente`, `proceso`, `realizada`, `revision`, `cancelada`
- **SRT**: `pendiente`, `cargado`, `exportado`

---

## Estructura

```
src/
├── components/
│   ├── ui/           # Átomos base (Button, Badge, Input, Table…)
│   ├── molecules/    # Compuestos simples (StatusBadge, FormInput, PageHeader…)
│   ├── organisms/    # Componentes complejos (DataTable, Drawer, ConfirmModal)
│   └── layout/       # Estructura de app (AppHeader, Sidebar)
├── stories/          # Storybook — tokens, átomos, moléculas, organismos, layouts
├── lib/
│   └── utils.ts      # cn() helper
├── index.css         # Tailwind + design tokens
└── index.ts          # Exports públicos
```

---

## Componentes

### Átomos (`ui/`)

| Componente | Descripción |
|------------|-------------|
| `Button` | 5 variantes (default, outline, ghost, danger, secondary), 4 tamaños |
| `Badge` | Variantes semánticas de estado |
| `Input` | Input base accesible |
| `Select` | Dropdown Radix |
| `Label` | Label accesible |
| `Table` | Estructura de tabla semántica |
| `Skeleton` | Placeholder de carga |
| `Separator`, `Tooltip`, `Sheet` | Utilidades de UI |

### Moléculas (`molecules/`)

| Componente | Descripción |
|------------|-------------|
| `StatusBadge` | Badge con color semántico e ícono opcional |
| `ActionIcon` | Botón ícono con tooltip integrado |
| `FormInput` | Input con label, help text, ícono y estado de error |
| `FormSelect` | Select con label y validación |
| `FormTextarea` | Textarea con label |
| `PageHeader` | Título de página con slot de acciones |
| `Spinner` | Indicador de carga (3 tamaños) |
| `EmptyState` | Estado vacío con acción opcional |

### Organismos (`organisms/`)

| Componente | Descripción |
|------------|-------------|
| `DataTable` | Tabla con sorting, paginación, skeleton y estado vacío (TanStack) |
| `Drawer` | Panel lateral con 3 tamaños (sm/md/lg), header, content y footer |
| `ConfirmModal` | Modal de confirmación con 4 variantes (warning, danger, info, success) |

### Layout (`layout/`)

| Componente | Descripción |
|------------|-------------|
| `AppHeader` | Barra de navegación superior con slots para logo, título y acciones |
| `Sidebar` | Navegación lateral colapsable con submenús y badges |

---

## Uso

Todos los componentes se exportan desde el entry point principal:

```ts
import { Button, DataTable, StatusBadge, Drawer } from 'ds-mpre-2026'
```

---

## Documentación

La documentación interactiva corre en Storybook con autodocs habilitado, revisión de accesibilidad (a11y) y coverage de tests:

```bash
npm run storybook
# → http://localhost:6006
```

Las stories cubren tokens de diseño, todos los átomos, moléculas, organismos y layouts con ejemplos interactivos.
