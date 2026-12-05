# vanhees.tech: website

Site of vanhees.tech, the one-person company of Dimitri van Hees, about APIs and AI. Static HTML, no client-side JavaScript, with
machine-readable versions of the same content: `llms.txt`, `llms-full.txt`,
JSON-LD and a small static JSON API with an OpenAPI 3.2 description.

## Stack, and why

- **Astro, static output.** It's a content site: pages are rendered at build time
  and ship as plain HTML and CSS. Astro lets the same data feed pages, text files
  and JSON endpoints without extra tooling, and adds no runtime JavaScript unless
  a component asks for it. None do.
- **TypeScript 6** for now: typescript-eslint and `astro check` don't support
  TypeScript 7 yet.
- **Content as JSON, validated with zod** (`src/data/*.json`, schemas in
  `src/lib/schemas.ts`). Invalid content fails the build, not the page. The
  generators in `src/lib/` are plain TypeScript functions, so they are covered by
  Vitest without a browser.
- **No webfonts.** System sans and system monospace stacks: fast, no layout
  shift, nothing to license.
- **One token file** (`src/styles/tokens.css`) holds every colour, font stack,
  radius and shadow. The site is dark only, regardless of
  `prefers-color-scheme`. `src/styles/tokens.test.ts` checks WCAG AA contrast for
  every text and background pair.

## Local development

Requires Node 22+ and pnpm.

```sh
pnpm install
pnpm dev        # http://127.0.0.1:3500
pnpm dev:lan    # also on the LAN: http://gru:3500
pnpm test       # Vitest: contrast, dates, generators, OpenAPI vs. served JSON
pnpm lint       # ESLint
pnpm typecheck  # astro check (TypeScript strictest)
pnpm check      # all of the above plus the build
pnpm build      # static site in dist/
pnpm preview    # serve dist/ on http://127.0.0.1:3500
```

Port 3500 is this project's block in `~/dev/PORTS.md`. Stop a running server
with `fuser -k 3500/tcp`.

Copy `.env.example` to `.env` to set:

| Variable    | Purpose                                                                                                                                                     |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL`  | Public URL. Defaults to `https://vanhees.tech`; override it for a preview elsewhere. Used for canonical URLs, JSON-LD ids and absolute links in `llms.txt`. |
| `BASE_PATH` | `/` for a root deploy, `/<repo>` for a GitHub Pages project site. All internal links go through `href()` in `src/lib/paths.ts`, which applies it.           |

## Structure

```
src/
  data/         profile, copy, references, talks, articles (JSON)
  lib/          schemas, data loading, dates, paths, JSON-LD, llms.txt, OpenAPI
  styles/       tokens.css (all visual values), global.css
  components/   Logo, ImageFrame, TalkItem, ArticleItem, ReferenceItem, ...
  layouts/      Base.astro (head, JSON-LD Person, header, footer)
  content/blog/ blog posts: <id>/en.md, <id>/nl.md, images and diagrams
  components/pages/  Home and Work pages, per language
  pages/        routes: /, /work, /blog and the same under /nl/, /styleguide, 404;
                /talks redirects to the talks on the home page
                llms.txt, llms-full.txt, robots.txt, api/*.json
```

`/styleguide` shows all tokens, the heading hierarchy and every component.

## Languages

The site is in English at `/` and Dutch at `/nl/`; the switch in the header
leads to the same page in the other language.

- Page texts: `src/data/copy.json` (English) and `src/data/copy.nl.json`
  (Dutch), validated by the same schema, so a missing key fails the build.
- Data stays English in its own file. Dutch text for talks, references and the
  profile lives in `src/data/translations.nl.json`, keyed by id; a field that is
  absent keeps the English. The build fails when a reference has no Dutch
  summary, a talk description has no Dutch version, or an id is unknown.
- A page that exists in both languages is a component in
  `src/components/pages/` with a `language` prop, plus two one-line routes
  (`src/pages/work.astro`, `src/pages/nl/work.astro`). It passes
  `translatedPath` to `Base`, which sets hreflang and the switch targets.
- `llms.txt`, JSON-LD and the JSON API stay English.

## Adding a talk

Add an object to `src/data/talks.json`, newest on top. All talks are in
`/api/talks.json` and `llms.txt`; the home page shows upcoming talks and those
with `"isHighlight": true`. Keep the highlights to a handful: international,
titled, with public slides, and only the latest version of a repeated talk.
The full list for people is the README of github.com/dvh/slideshows.

```json
{
  "id": "example-conf-2027",
  "event": "Example Conf 2027",
  "scope": "international",
  "date": "2027-03-14",
  "location": "Berlin",
  "track": "API track",
  "titles": ["Talk title"],
  "description": "Optional one-line description.",
  "links": [
    { "label": "Slides", "url": "https://dvh.github.io/slideshows/<name>", "kind": "slides" }
  ],
  "todos": []
}
```

- `date` is `YYYY`, `YYYY-MM` or `YYYY-MM-DD`: give only the precision you know.
- A talk is labelled **Upcoming** when its exact day is today or later
  (Europe/Amsterdam), evaluated at build time. The deploy workflow rebuilds
  daily so the label drops off after the event.
- `todos` are shown on the page as visible TODO markers and never published in
  JSON-LD, `llms.txt` or the API.
- A talk becomes a JSON-LD `Event` only when it has exactly one title, a date
  and a location.

## Adding a blog post or article

Every piece of writing has an entry in `src/data/articles.json`, sorted by date,
newest first; undated ones go last. That entry holds the facts: English title,
URL of the original, language, publisher, date and co-authors.

```json
{
  "id": "example-post",
  "title": "English title",
  "url": "https://developer.overheid.nl/blog/...",
  "language": "nl",
  "publisher": "developer.overheid.nl",
  "date": "2027-01-15",
  "coAuthors": ["Name as shown on the original"]
}
```

An entry without a copy on this site is listed under "Elsewhere" and links out.
Set `"isTitleConfirmed": false` when the title is a guess, which keeps it out
of the JSON-LD headline.

To publish a copy on the blog, add a folder with the same id:

```
src/content/blog/example-post/
  nl.md          the original text, verbatim, with  isOriginal: true
  en.md          the translation, with               isOriginal: false
  image.png      images next to the text, linked as ./image.png
```

Each file starts with:

```md
---
title: 'Title in this language'
isOriginal: true
---
```

- Only copy posts Dimitri (co-)authored. The original stays the source: the
  page names where it was first published and links to it, and the copy in the
  original language sets its canonical URL to the original.
- The translation is labelled "Translated from Dutch by AI" (or "Door AI
  vertaald uit het Engels"). Keep the Markdown structure, links and code of the
  original; only the language changes.
- The build fails when a folder has no matching id in `articles.json`, when a
  language is missing, or when `isOriginal` does not match the article's
  language (`src/lib/blog.ts`).
- English pages are at `/blog/<id>/`, Dutch ones at `/nl/blog/<id>/`.

**Diagrams.** The originals on developer.overheid.nl draw Mermaid diagrams in
the browser. This site ships no client-side JavaScript, so diagrams are
pre-rendered SVGs: `diagram-1.nl.mmd` is the source, `diagram-1.nl.svg` the
image the Markdown links to. After changing a `.mmd`, render it again with any
Mermaid renderer (theme `neutral`, `htmlLabels: false`, so the SVG has no HTML
inside) and save it under the same name. Write the alt text in the Markdown.

Run `pnpm check` afterwards: the schemas reject malformed entries.

## Deploy

### GitHub Pages

`.github/workflows/deploy.yml` tests, builds and deploys on every push to `main`,
daily, and on demand.

1. Settings > Pages > Source: **GitHub Actions**.
2. Settings > Secrets and variables > Actions > Variables: set `SITE_URL` and
   `BASE_PATH` (`/<repo>` for a project site, `/` with a custom domain).

### AWS (S3 + CloudFront)

Build with `BASE_PATH=/`, then upload and invalidate:

```sh
SITE_URL=https://example.org BASE_PATH=/ pnpm build
aws s3 sync dist/ s3://<bucket>/ --delete
aws cloudfront create-invalidation --distribution-id <id> --paths '/*'
```

Use a private bucket with CloudFront Origin Access Control. Pages are built as
`/work/index.html`; CloudFront does not resolve directory indexes on its own,
so add a small CloudFront Function that appends `index.html` to URIs ending in
`/` (or without an extension), and point the 404 error response at `/404.html`.
Schedule a daily rebuild if you want the Upcoming label to stay accurate.

## Machine-readable outputs

| Path                                    | What                                                                                                                                |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `/llms.txt`                             | Summary and links, following the llms.txt convention                                                                                |
| `/llms-full.txt`                        | All site content as one Markdown file, including the English text of every blog post                                                |
| `/api/talks.json`, `/api/articles.json` | Talks and articles as JSON                                                                                                          |
| `/api/openapi.json`                     | OpenAPI 3.2 description; component schemas are generated from the same zod schemas that validate the content                        |
| JSON-LD                                 | `Person` on every page, `Event` for the home page talks, `BlogPosting` on the blog (`isBasedOn` / `translationOfWork` the original) |
