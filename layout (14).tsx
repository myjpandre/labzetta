@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --color-primary: #0f172a;
  --color-secondary: #14b8a6;
  --color-accent: #38bdf8;
  --color-bg: #f8fafc;
  --color-card: #ffffff;
  --radius: 16px;
}

.dark {
  --color-bg: #0b1220;
  --color-card: #111827;
}

html,
body {
  height: 100%;
}

body {
  background-color: var(--color-bg);
  color: var(--color-primary);
  font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11';
  -webkit-font-smoothing: antialiased;
}

.dark body {
  color: #e2e8f0;
}

* {
  scrollbar-width: thin;
  scrollbar-color: #cbd5e1 transparent;
}

::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-thumb {
  background-color: #cbd5e1;
  border-radius: 999px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

/* Skeleton loading shimmer */
.skeleton {
  background: linear-gradient(90deg, #eef2f6 25%, #f6f8fa 37%, #eef2f6 63%);
  background-size: 1000px 100%;
}

.dark .skeleton {
  background: linear-gradient(90deg, #1a2436 25%, #212e45 37%, #1a2436 63%);
  background-size: 1000px 100%;
}

/* Focus visibility for accessibility */
:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
  border-radius: 6px;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
  }
}
