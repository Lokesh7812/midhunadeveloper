# Midhuna Architectural Portfolio

A premium, modern React + Vite portfolio website built for Midhuna, showcasing structural civil excellence, bespoke interior design, and master-level architecture.

## Run & Operate

- `pnpm run dev` — Run the hot-reloading development server (default port 3000)
- `pnpm run build` — Build production assets into the static `dist/` directory
- `pnpm run typecheck` — Full TypeScript typechecking
- `pnpm run serve` — Locally preview the production static build

## Tech Stack

- React 19, TypeScript 5.9, Vite 7
- **Styling**: TailwindCSS v4 with `@tailwindcss/vite`
- **Animations**: Framer Motion
- **Icons**: Lucide React, React Icons
- **Utility Libraries**: shadcn/ui components (Radix UI primitives), class-variance-authority, clsx, tailwind-merge
- **Navigation**: Wouter (lightweight React router)

## Where things live

- `src/` — React frontend codebase
  - `components/` — Reusable Radix UI & custom UI components (shadcn/ui layout)
  - `pages/` — Page components (`home`, `about`, `services`, `portfolio`, `process`, `contact`)
  - `lib/` — Shared utilities and data models
  - `index.css` — Modern HSL color palette and typography stylesheets
- `public/` — Public static assets (favicons, logos)
- `attached_assets/` — Premium architectural project showcases and high-resolution design images

## Gotchas

- When launching `pnpm run dev` or `pnpm run build`, you can set the `PORT` and `BASE_PATH` environment variables (e.g. `PORT=3000`). If they are not specified, they automatically fall back to port `3000` and path `/`.
