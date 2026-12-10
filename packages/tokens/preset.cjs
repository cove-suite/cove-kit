/** Cove Tailwind preset (Tailwind 3): maps the @cove-suite/tokens CSS variables to the colour names Cove Chat uses.
 *  tailwind.config.js:  presets: [require('@cove-suite/tokens/preset')]  (or import it in an ESM config). */
module.exports = {
  darkMode: ['class'],
  theme: {
    extend: {
      boxShadow: { bubble: 'var(--bubble-shadow)' },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        field: "hsl(var(--input) / var(--field-edge-alpha, 0.45))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        link: "hsl(var(--link))",
        tick: "hsl(var(--tick))",
        "message-own": { DEFAULT: "hsl(var(--message-own))", foreground: "hsl(var(--message-own-foreground))", border: "hsl(var(--message-own-border))" },
        "message-incoming": { DEFAULT: "hsl(var(--message-incoming))", foreground: "hsl(var(--message-incoming-foreground))", border: "hsl(var(--message-incoming-border))" },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",
          foreground: "hsl(var(--warning-foreground))",
        },
        overlay: {
          DEFAULT: "hsl(var(--overlay))",
          foreground: "hsl(var(--overlay-foreground))",
        },
        draft: "hsl(var(--draft))",
        "accent-brand": { DEFAULT: "hsl(var(--accent-brand))", foreground: "hsl(var(--accent-brand-foreground))" },
        hover: { DEFAULT: "var(--hover)", chat: "var(--hover-chat)", card: "var(--hover-card)", popover: "var(--hover-popover)" },
        selected: { DEFAULT: "var(--selected)", card: "var(--selected-card)", popover: "var(--selected-popover)" },
        mention: {
          DEFAULT: "hsl(var(--mention-background))",
          foreground: "hsl(var(--mention-foreground))",
          border: "hsl(var(--mention-border))",
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "SF Pro Text", "Vazirmatn", "ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "Noto Sans", "sans-serif"],
      },
    },
  },
}
