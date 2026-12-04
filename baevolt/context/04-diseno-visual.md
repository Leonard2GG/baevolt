# 04 · Diseño visual (Tailwind + Framer Motion)

## Tokens en `@theme` (`src/index.css`)
```css
@import "tailwindcss";

@theme {
  --color-accent: #0F766E;
  --color-accent-hover: #0D5F59;
  --color-ink: #1E293B;
  --color-ink-soft: #475569;
  --color-bg-soft: #F8FAFC;
  --radius-card: 1rem;
  --shadow-card: 0 8px 24px rgba(15,23,42,.06);
  --ease-smooth: cubic-bezier(.16,1,.3,1);
}