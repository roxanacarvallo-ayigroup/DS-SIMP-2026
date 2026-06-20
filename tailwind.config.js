/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        // === BRAND ===
        brand: {
          primary: "hsl(var(--brand-primary))",
          secondary: "hsl(var(--brand-secondary))",
          highlight: "hsl(var(--brand-highlight))",
          "text-on": "hsl(var(--brand-text-on))",
        },
        // === SIDEBAR ===
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-foreground))",
          border: "hsl(var(--sidebar-border))",
        },
        // === SEMANTIC STATUS ===
        status: {
          success: {
            DEFAULT: "hsl(var(--status-success))",
            bg: "hsl(var(--status-success-bg))",
            text: "hsl(var(--status-success-text))",
            border: "hsl(var(--status-success-border))",
          },
          warning: {
            DEFAULT: "hsl(var(--status-warning))",
            bg: "hsl(var(--status-warning-bg))",
            text: "hsl(var(--status-warning-text))",
            border: "hsl(var(--status-warning-border))",
          },
          error: {
            DEFAULT: "hsl(var(--status-error))",
            bg: "hsl(var(--status-error-bg))",
            text: "hsl(var(--status-error-text))",
            border: "hsl(var(--status-error-border))",
          },
          info: {
            DEFAULT: "hsl(var(--status-info))",
            bg: "hsl(var(--status-info-bg))",
            text: "hsl(var(--status-info-text))",
            border: "hsl(var(--status-info-border))",
          },
          neutral: {
            DEFAULT: "hsl(var(--status-neutral))",
            bg: "hsl(var(--status-neutral-bg))",
            text: "hsl(var(--status-neutral-text))",
            border: "hsl(var(--status-neutral-border))",
          },
        },
        // === BACKGROUNDS ===
        background: {
          DEFAULT: "hsl(var(--background))",
          alt: "hsl(var(--background-alt))",
          surface: "hsl(var(--background-surface))",
        },
        foreground: "hsl(var(--foreground))",
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        // === COMPONENT BASE (shadcn compat) ===
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        // === TEXT HIERARCHY ===
        text: {
          primary: "hsl(var(--text-primary))",
          secondary: "hsl(var(--text-secondary))",
          tertiary: "hsl(var(--text-tertiary))",
          "on-brand": "hsl(var(--brand-text-on))",
        },
        // === DOMAIN: SINIESTROS ===
        siniestro: {
          pendiente: {
            bg: "hsl(var(--siniestro-pendiente-bg))",
            text: "hsl(var(--siniestro-pendiente-text))",
            border: "hsl(var(--siniestro-pendiente-border))",
          },
          abierto: {
            bg: "hsl(var(--siniestro-abierto-bg))",
            text: "hsl(var(--siniestro-abierto-text))",
            border: "hsl(var(--siniestro-abierto-border))",
          },
          finalizado: {
            bg: "hsl(var(--siniestro-finalizado-bg))",
            text: "hsl(var(--siniestro-finalizado-text))",
            border: "hsl(var(--siniestro-finalizado-border))",
          },
          cancelado: {
            bg: "hsl(var(--siniestro-cancelado-bg))",
            text: "hsl(var(--siniestro-cancelado-text))",
            border: "hsl(var(--siniestro-cancelado-border))",
          },
        },
        // === DOMAIN: VISITAS ===
        visita: {
          pendiente: {
            bg: "hsl(var(--visita-pendiente-bg))",
            text: "hsl(var(--visita-pendiente-text))",
            border: "hsl(var(--visita-pendiente-border))",
          },
          proceso: {
            bg: "hsl(var(--visita-proceso-bg))",
            text: "hsl(var(--visita-proceso-text))",
            border: "hsl(var(--visita-proceso-border))",
          },
          realizada: {
            bg: "hsl(var(--visita-realizada-bg))",
            text: "hsl(var(--visita-realizada-text))",
            border: "hsl(var(--visita-realizada-border))",
          },
          revision: {
            bg: "hsl(var(--visita-revision-bg))",
            text: "hsl(var(--visita-revision-text))",
            border: "hsl(var(--visita-revision-border))",
          },
          cancelada: {
            bg: "hsl(var(--visita-cancelada-bg))",
            text: "hsl(var(--visita-cancelada-text))",
            border: "hsl(var(--visita-cancelada-border))",
          },
        },
        // === DOMAIN: SRT ===
        srt: {
          pendiente: {
            bg: "hsl(var(--srt-pendiente-bg))",
            text: "hsl(var(--srt-pendiente-text))",
            border: "hsl(var(--srt-pendiente-border))",
          },
          cargado: {
            bg: "hsl(var(--srt-cargado-bg))",
            text: "hsl(var(--srt-cargado-text))",
            border: "hsl(var(--srt-cargado-border))",
          },
          exportado: {
            bg: "hsl(var(--srt-exportado-bg))",
            text: "hsl(var(--srt-exportado-text))",
            border: "hsl(var(--srt-exportado-border))",
          },
        },
        // shadcn compat extras
        card: {
          DEFAULT: "hsl(var(--background-surface))",
          foreground: "hsl(var(--foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--background-surface))",
          foreground: "hsl(var(--foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--brand-primary))",
          foreground: "hsl(var(--brand-text-on))",
        },
        secondary: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--status-error))",
          foreground: "hsl(0 0% 100%)",
        },
        accent: {
          DEFAULT: "hsl(var(--brand-highlight))",
          foreground: "hsl(var(--brand-primary))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
