# Portfolio Website

My own personal portfolio built with React, Vite, Tailwind CSS v4, and Cloudflare Workers static assets..

## Quick Start

```bash
npm install
npm run dev
npm run build

```

## Project Structure

```text
salmontree1-portfolio/
├── README.md
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── wrangler.jsonc
├── .oxlintrc.json
└── src/
    ├── App.css
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── components/
    │   ├── Dock.tsx
    │   └── TypewriterHandle.tsx
    └── data/
        └── dossier.ts

```

| Path | Role |
| --- | --- |
| `src/data/dossier.ts` | Typed single source of truth for portfolio copy, links, and project entries; verify whether any private or redacted fields exist before publishing |
| `src/components/Dock.tsx` | Fixed bottom navigation dock and theme switcher with pointer-gated hover magnification and touch/scroll/cancel cleanup |
| `src/components/TypewriterHandle.tsx` | Isolated handle typing effect with reduced-motion fallback and timer cleanup |
| `vite.config.ts` | Vite dev/build configuration (confirm exact aliases, defines, and plugins against your local file) |
