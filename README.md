# ryancanfield.me

Personal site for Ryan Canfield – Seattle-based software engineering leader.

## Tech stack

- **Framework:** React 19, TanStack Start, TanStack Router
- **Build:** Vite 7
- **State:** Zustand (client), React Query (server)
- **Animations:** Motion
- **CMS:** Sanity
- **Storage:** Local Storage, Netlify Blobs
- **Linting:** ESLint, TypeScript

## Netlify

- **TanStack Start API routes** – serverless API (user state, achievements, GitHub contributions, theme picker)
- **Forms** – contact form submission
- **Identity** – authentication (GoTrue)
- **Blobs** – achievement storage

## Development

```bash
pnpm install
cp .env.example .env
pnpm dev
```

The three `VITE_SANITY_*` values in `.env.example` are public read-only
configuration for the production dataset. Tokens are not required to run or
build the site.

### Scripts

| Command                | Description                                      |
| ---------------------- | ------------------------------------------------ |
| `pnpm dev`             | Start the Vite development server                |
| `pnpm build`           | Type-check and build the production application  |
| `pnpm preview`         | Preview the production build                     |
| `pnpm lint`            | Run ESLint                                        |
| `pnpm type-check`      | Run TypeScript without emitting files            |
| `pnpm test:unit`       | Run the Vitest unit suite                         |
| `pnpm test`            | Run Playwright end-to-end tests                   |
| `pnpm storybook`       | Start Storybook                                   |
| `pnpm build-storybook` | Build Storybook                                   |
| `pnpm deploy-sanity`   | Deploy the Sanity schema explicitly               |
| `pnpm seed-sanity`     | Seed Sanity content (requires a write token)      |

## Environment

| Variable                  | Required for build | Purpose                                      |
| ------------------------- | ------------------ | -------------------------------------------- |
| `VITE_SANITY_PROJECT_ID`  | Yes                | Public Sanity project identifier             |
| `VITE_SANITY_DATASET`     | Yes                | Public Sanity dataset name                   |
| `VITE_SANITY_API_VERSION` | Yes                | Sanity API version                           |
| `GITHUB_USERNAME`         | No                 | Contributions API username override          |
| `SANITY_API_TOKEN`        | Maintenance only   | Write access for content scripts             |
| `SANITY_DEPLOY_TOKEN`     | Schema deploy only | Token used by `pnpm deploy-sanity`            |

Never commit token values. Configure secrets only in the environment that runs
the relevant maintenance command.

## Deployment

Netlify runs `pnpm build` and publishes `dist/client`. Configure the three
public `VITE_SANITY_*` variables from `.env.example` in every Netlify deploy
context. TanStack Start API routes are bundled by the Netlify Vite plugin; the
repository does not use a separate legacy functions directory.

Schema deployment is deliberately separate from frontend deployment. After a
reviewed change under `sanity/schemaTypes/`, run `pnpm deploy-sanity` with
`SANITY_DEPLOY_TOKEN` configured in a trusted environment.

The contact form is registered in the static and server-rendered document
shells for Netlify Forms. Enable form detection for the Netlify site and verify
the `contact` form appears after the next deploy.

GitHub Actions verifies install, type-check, lint, unit tests, and the production
build. Playwright is excluded because its content-dependent scenarios should
not gate changes against a live mutable dataset.

Social metadata currently uses the existing SVG guild logo. Some social
crawlers do not render SVG previews; add a reviewed raster social card later
when an approved branded asset is available.
