# DiPaolo Forestry

One-page site for Tony DiPaolo, licensed forester in Snow Hill, Maryland. Built with [Astro](https://astro.build) as plain HTML and CSS.

```
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # writes the site to build/
```

## Where things are

- `src/facts.js`: phone, email, license number, and the gaps still to fill (WhatsApp, memberships, awards)
- `src/content.js`: all the wording
- `src/pages/index.astro`: the page layout
- `src/components/loblolly.js`: draws a loblolly pine at any age
- `src/components/stand.js`: arranges them into the four stand pictures
- `scripts/badge.mjs`: draws Tony's badge; run `npm run badge` to rebuild it. The print-ready files are in `brand/`.
- `src/components/counties.json`: county outlines from the US Census Bureau, through the `us-atlas` package

Netlify builds from `main` using `netlify.toml`.
