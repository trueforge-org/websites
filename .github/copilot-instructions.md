# Copilot Instructions for `trueforge-org/website`

This repository holds six Astro + Starlight sites: `trueforge`, `truecharts`, `containerforge`, `manicmeads`, `gamingforge` and `bodyforge`. Code they share is in `shared/`.

## Development commands

Run all commands from the repository root:

- `npm install`
- `npm run check:<site>` and `npm run build:<site>`, for example `npm run check:truecharts`
- `npm run dev:<site>`

`check`, `build` and `dev` without a suffix are for `trueforge` only. Check and build every site a
change touches, and all six after a change in `shared/` or in the root configuration. Build one site
at a time: each build uses a lot of memory.

## Content conventions

- Documentation content lives in `<site>/src/content/docs/`.
- `containerforge/src/content/docs/containers/` and `truecharts/src/content/docs/charts/` are written
  by automation. Do not edit them by hand.
- News authors are defined in `<site>/src/content/docs/news/authors.ts`.
- News posts must include `title`, `slug` (starting with `news/`), `date`, and `authors` in frontmatter.
