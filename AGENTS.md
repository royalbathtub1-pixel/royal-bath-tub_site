# AGENTS.md

## Project Context

This is a **TanStack Start** application (React 19, plain JavaScript — no TypeScript) with file-based routes, server routes, and server-side rendering by default. Keep changes focused on the user's request and preserve the conventions below.

## Key Files

- `src/routes/__root.jsx`: the HTML document (`<html>`, `<head>` via `HeadContent`, `<Scripts />`) and root providers. There is **no `index.html`**.
- `src/routes/*.jsx`: file-based routes (`src/routes/_site/*.jsx` for storefront pages). `src/routes/api/*.js`: server routes (raw HTTP endpoints). `src/routeTree.gen.ts` is generated on every dev/build run — never edit or commit it.
- `src/start.js`: the TanStack Start instance.
- `src/server.js`: the server entry point (`main` in `wrangler.jsonc`).
- `src/components/ui/`: shadcn/ui kit (JSX). `src/index.css` + `tailwind.config.js`: design tokens.
- `vite.config.js`: `tanstackStart({ srcDirectory: "src" })` and `react()`.

## Working Notes

- `npm run dev` runs the TanStack dev server (Vite).
- `npm run build` emits `dist/client` (static assets) and `dist/server` (the server bundle). Never commit them.
- `npm run lint` runs ESLint across the project. Write JavaScript/JSX only — no `.ts`/`.tsx` files (the generated `src/routeTree.gen.ts` is the sole exception and is never hand-edited).
