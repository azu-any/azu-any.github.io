# azuanymila.me

My personal portfolio built with Next.js and deployed as a static site on Cloudflare Workers.

Live at [azuanymila.me](https://azuanymila.me).

![Hero section of azuanymila.me](docs/preview-hero.webp)

![Featured work section of azuanymila.me](docs/preview-work.webp)

## Stack

- Next.js 15 (App Router, `output: "export"`)
- TypeScript
- Tailwind CSS
- Lucide icons

## Highlights

- Bilingual support (English / Spanish) with a toggle in the navbar
- Light and dark mode (follows system preference by default, saved in `localStorage`)
- Scroll-synced Featured Work preview and a separate `/projects` page for additional projects
- Accessible semantic landmarks, keyboard navigation, descriptive alt text, and `prefers-reduced-motion` support
- All portfolio content and image paths live in `src/data/portfolio.ts` and `src/data/translations.ts`, with images organized by folder under `public/images/`

## Running locally

```bash
npm install
npm run dev
```

## Static export & Cloudflare Workers

```bash
npm run typecheck
npm run build
```

The static build is exported to `out/` and served via `wrangler.jsonc` (`npm run build` → `npx wrangler deploy`).
