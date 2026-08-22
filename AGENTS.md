# AGENTS.md

## Cursor Cloud specific instructions

This is `ryancanfield.me-2026`, a personal portfolio SPA (TanStack Start + Vite 7 + React 19, Sanity CMS content, Netlify for deploy/functions/blobs). Standard commands live in `README.md` and `package.json` scripts — use those. Notes below are the non-obvious bits.

### Toolchain
- Node 22.x and pnpm (`.tool-versions` pins `pnpm 10.17.0`; a newer pnpm 10.x also installs cleanly). Dependencies install with a plain `pnpm install` — the update script already runs this on startup.
- pnpm reports "Ignored build scripts" (esbuild, sharp, @swc/core, etc.). This is expected and does not need `pnpm approve-builds`; Vite/esbuild work fine because the platform-specific binaries ship as separate packages. Do not run the interactive `pnpm approve-builds`.

### Required env: `.env` (gitignored, not created by the update script)
- Sanity content (all page copy, projects, articles, themes, achievements metadata) only renders when the Sanity client env vars are set. There is no static fallback copy, so without them the site loads but is mostly blank.
- The Sanity project is public read-only (no token needed), and the IDs are already hardcoded in `sanity/sanity.config.ts`. If `.env` is missing, recreate it at the repo root:
  ```
  VITE_SANITY_PROJECT_ID=8tzt6p0y
  VITE_SANITY_DATASET=production
  VITE_SANITY_API_VERSION=2024-01-01
  ```

### Running the app (`pnpm dev`, port 3000)
- `pnpm dev` serves over **HTTPS** at `https://localhost:3000/` using a locally generated mkcert certificate (written to `./certs`). In a browser this triggers a "Your connection is not private" warning — bypass via Advanced → Proceed. mkcert works inside the Cloud VM.
- mkcert/HTTPS is intentionally disabled when `PLAYWRIGHT_TEST`, `VITEST`, or `NETLIFY` env vars are set, so those run over plain HTTP.
- Netlify Blobs-backed API routes (`/api/get-achievements`, user-state persistence) fail under plain `pnpm dev` and fall back to localStorage-persisted Zustand state — this is expected, not a bug. Use `netlify dev` (Netlify Dev proxy on port 8888) if you specifically need Blobs/functions. Note: the README mentions `pnpm dev:live`, but that script does not exist — use `netlify dev`.

### Tests / checks
- `pnpm lint`, `pnpm type-check`, and `pnpm test:unit` (vitest) all pass with just `pnpm install`. Vitest prints a benign "close timed out / something prevents Vite server from exiting" message after tests pass — ignore it.
- `pnpm test` (Playwright e2e) auto-starts the dev server via `dev:test` (HTTP on 3000) but requires browsers first: run `pnpm exec playwright install chromium` (one-off; not in the update script).
