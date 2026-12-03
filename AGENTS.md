# AGENTS.md: editing this site

This is a Next.js App Router site. All page copy lives in content files, so
most edits are content edits. Change content files first; touch components only
when the layout itself has to change.

## Content (change these first)

| What | File |
| --- | --- |
| Site name, tagline, nav, header button, contact details, social links, footer | `content/site.json` |
| Home: hero, features, testimonial, call to action | `content/pages/home.json` |
| About: intro, story, values, team | `content/pages/about.json` |
| Services: list, process steps, call to action | `content/pages/services.json` |
| Contact: intro, labels, email button, note | `content/pages/contact.json` |
| Images | `public/images/` |

- **Copy:** edit the string in the JSON file. Keep the keys and the shape
  (arrays stay arrays); components read the fields by name.
- **SEO:** each page file has `seo.title` and `seo.description`.
- **Nav:** edit `nav` in `content/site.json` (`label`, `href`). A new nav item
  must point at a page that exists.
- **Images:** add a PNG, JPEG or WebP under `public/images/` (under 5 MB), then
  set its path (`/images/name.png`), `alt` text and, where present, `width` and
  `height` in the content file. Always write real alt text. No SVG in content.
- **Lists:** add or remove items in arrays such as `features.items`,
  `services`, `team.members` or `process.steps`, copying an existing item's shape.
- Content files are JSON only (not MDX, not HTML) and must stay valid JSON.

## Design

- **Tokens:** colors, fonts, radii, content width and section spacing are CSS
  variables at the top of `app/globals.css`. Change the look there first. They
  map to Tailwind utilities (`bg-brand`, `text-ink`, `text-muted`, `bg-surface`,
  `border-line`, `rounded-card`, `rounded-button`, `font-display`,
  `max-w-content`, `py-section`).
- Components use those utilities, never raw hex colors. Keep it that way.
- Fonts are system font stacks. Don't add `next/font/google` or other
  build-time downloads: preview checks run without network access.
- **Layout:** shared pieces are in `components/` (header, footer, buttons,
  section heading, page hero, CTA band) and `components/sections/` (home
  sections). Pages are `app/**/page.tsx` and import their JSON directly.
- A new page: add `content/pages/<name>.json` and `app/<name>/page.tsx`
  (copy an existing page), then add it to `nav` if it should be linked.
- Components render on the server and read JSON imports only: no
  `process.env`, no `fs`, no server actions, no fetches.

## Don't touch

- `package.json` (dependencies, scripts), `pnpm-lock.yaml`,
  `pnpm-workspace.yaml`
- `next.config.ts`, `tsconfig.json`, `biome.json`
- `.github/`, `.excelsior/`, `.gitignore`, this file
- No `.env` files and no secrets anywhere in the repo.

If a request truly needs one of these, say so in your summary instead of
changing it.

## Check your work

`pnpm lint` and `pnpm build` must pass. `pnpm typecheck` catches a JSON field
that a component expects but the content file no longer has.

## Production releases

Release mode A keeps production releases on request. Vercel Git builds run only
on `ecs/*` branches so Site Studio can preview changes. A push to `main` runs
CI and skips the Vercel build.

To request a production release, send the project maintainer the target site and the merged commit SHA.
An approved maintainer checks out that commit and runs `vercel deploy --prod`
from the project root linked to that site.
