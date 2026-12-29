# DiPaolo Forestry

One-page site for Tony DiPaolo, licensed forester in Snow Hill, Maryland. Built with [Astro](https://astro.build) as plain HTML and CSS, in English (`/`), Portuguese (`/pt/`) and Spanish (`/es/`).

```
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # writes the site to build/
```

## Where things are

- `src/facts.js`: phone, email, license number, and the gaps still to fill (WhatsApp, memberships, awards)
- `src/i18n/`: all the wording, one file per language. Change all three together.
- `src/components/Page.astro`: the page layout
- `src/components/stand.js`: draws the pine-stand pictures
- `src/components/counties.json`: county outlines from the US Census Bureau, through the `us-atlas` package

Netlify builds from `main` using `netlify.toml`.
