# Belize Class Club

Public site of the Belize Class Club condominium, served by GitHub Pages at https://www.belizeclassclub.com.br.

Static [Astro](https://astro.build) site with Tailwind 4. One page for now: hero, about, amenities, house rules and contact.

## Develop

Requires Node 22.23+ (`.nvmrc` pins 24).

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # type-check
npm run build    # static output in dist/
```

## Where things live

- `src/data/site.ts`: all visitor-facing content (PT-BR): address, stats, amenities, rules, contact.
- `src/styles/global.css`: design tokens (complete colors mapped with `@theme inline`) and component styles in `@layer components`.
- `src/components/`: one component per page section.
- `src/scripts/site.ts`: scroll reveals, counters, header state, carousel drag. Everything has a final state under `prefers-reduced-motion` and without JS.
- `public/brand/`: logo pieces used as CSS masks, cut from the white logo PNG until a vector logo exists.

## Deploy

Every push to `main` builds and deploys through `.github/workflows/deploy.yml` (Pages source: GitHub Actions). The custom domain is set in the repository's Pages settings; the root `CNAME` file is kept only as a record of it.
