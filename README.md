# The San Francisco Compact

Marketing site for The San Francisco Compact, an agreement between the companies
building AI and the city's public schools. Member companies send practitioners
into classrooms for a three day course where students build something of their
own and learn to work with AI while doing it.

Live at <https://aryamanagrawal.github.io/compact/>

## Editing content

Everything the site says lives in `src/data/compact.ts`: the mission, the four
moves, the class compact rules, the day by day course outline, the member
company commitments, the audience table, and every statistic with its source.
Change it there and all four pages follow.

Copy rules, from the brand guide, apply to every string in that file:

- No em dashes anywhere, including button labels and table cells.
- Oxford comma in every list of three or more.
- Every statistic carries a visible source link.
- No fear language, no charity language, and no grade numbers.

## Design system

`src/styles/tokens.css` holds every colour and face behind a semantic token.
Nothing else in the codebase names a raw hex value or a font family, so swapping
brand systems is an edit to that one file plus the `@fontsource` imports in
`src/layouts/Base.astro`. The original brand guide palette sits in that file,
commented, beside the live "Fog and Bay" one.

## Commands

```sh
pnpm install
pnpm dev        # http://localhost:4321/compact
pnpm build
pnpm preview
pnpm typecheck  # astro check
```

## Deploy

Pushing to `main` builds the site and publishes it to GitHub Pages via
`.github/workflows/deploy.yml`.

## Structure

|                          |                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------- |
| `src/data/compact.ts`    | Single source of truth for all copy and statistics                              |
| `src/styles/tokens.css`  | Semantic design tokens, both brand systems                                      |
| `src/layouts/Base.astro` | Head, fonts, schema.org, nav and footer                                         |
| `src/components/`        | Nav, Footer, Wordmark, SectionHead, PageHeader, Moves, SectorWall, ClassCompact |
| `src/pages/`             | `index`, `course`, `join`, `about`                                              |
