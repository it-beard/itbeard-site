# itbeard.com

Open-source repository of ITBeard's personal website: https://itbeard.com

Built with **React + Vite**. All page texts live in Markdown files with both languages (Belarusian and English) side by side.

## Structure

```
content/          # page texts, one .md file per page, both languages in each file
src/
  components/     # header/nav, footer, layout, cards, icons
  pages/          # route components
  data/           # language-independent data: site.js (URLs, images, wallets, redirects),
                  # books.js and bookProfiles.js (the home library)
  lib/            # markdown content loader, language context, library search
  **/*.test.*     # tests live next to what they test
public/           # static assets (images, PDFs, sitemap, llms.txt)
translations/     # standalone translations, not part of the site
```

## Editing texts / translations

Open a file in `content/`:

- Frontmatter values are localized in place: `title: { be: Кантакты, en: Contacts }`
- Page body is split by `<!-- be -->` and `<!-- en -->` markers; each language block
  uses regular Markdown with `# Section {#id}` and `## Card {#id}` headings.

## Visit statistics and the cookie question

Visits are counted by Google Analytics; the counter id is `ANALYTICS_ID` in `src/data/site.js`
(empty — nothing is counted and nothing is asked).

- The Google tag keeps cookies in the browser. In the EU, the rest of the EEA (Iceland, Liechtenstein,
  Norway) and the UK that needs consent: there a bar at the bottom asks first, with two equal buttons,
  and the tag is not on the page until the visitor allows it. Elsewhere the statistics start at once.
- The site has no backend, so where a visitor is it tells by the time zone of the device
  (`consentNeeded` in `src/lib/consent.js`, with the list of zones). No zone or UTC — it asks.
  It is an approximation.
- The answer is kept in `localStorage` (`siteAnalytics`). «Cookie settings» in the footer reopens the
  bar for anyone; switching the statistics off removes Google's cookies and reloads the page.
- Only on `itbeard.com` itself: a local run, the tests and previews count nothing and show no bar.
- `index.html` has no Google snippet: the CSP forbids inline scripts, so `src/lib/analytics.js` runs
  the same lines and adds the tag. The Google addresses it needs are allowed in `vite.config.js`;
  with Google Signals or advertising features on, more would have to be added there.

## Run locally

```
npm install
npm run dev
```

## Build

```
npm test         # vitest
npm run build    # output in dist/
```

Deployed to GitHub Pages automatically on push to `main` — see [.github/DEPLOYMENT.md](.github/DEPLOYMENT.md).
