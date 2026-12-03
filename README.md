# site-template-nextjs

The starter site for Excelsior Creative Suite's Site Studio. Site Studio
generates each new client website from this template repository. It's a small
marketing site (home, about, services, contact, shared header and footer) built
with the Next.js App Router, TypeScript and Tailwind. All page copy lives in
JSON files under `content/`, images live in `public/images/`, and the design
tokens are CSS variables in `app/globals.css`. This means Site Studio's editor
can change copy in content mode and the look in design mode without touching
code or config. `AGENTS.md` tells the editor agent where things are and what it
must not touch. The site has no database, no auth and no environment variables.

## Local development

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm lint         # Biome
pnpm typecheck    # route types + tsc
pnpm build        # production build
```

Requires Node 20.9 or newer and pnpm 10 (`corepack enable` picks up the
pinned version from `package.json`).

## Where things are

- `content/site.json`: site name, nav, contact details, footer
- `content/pages/*.json`: copy for each page
- `public/images/`: images (the ones in the template are placeholders)
- `app/globals.css`: design tokens (colors, fonts, radii, spacing)
- `components/`: header, footer and page sections
- `app/`: routes, one `page.tsx` per page

## Stack

- Package manager: pnpm 10
- Language: TypeScript
- App framework: Next.js (App Router)
- Styling: Tailwind CSS v4, tokens in `app/globals.css`
- Content: JSON files in the repo (no CMS; use the Payload stack when a client
  needs a CMS)
- Database: none
- Lint/format: Biome
- Hosting: ECS Site Studio publishes sites from this template. Merging to `main`
  automatically deploys to production on Vercel. Site Studio sites are exempt
  from build-optimization Mode A (release on request). See [production releases](AGENTS.md#production-releases).
- Observability, E2E and Graphify: added per client site, not in the template
  (see `.excelsior/stack.json`)
