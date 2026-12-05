# Photos

Every image the site wants. Until a file exists, the page shows a hatched
placeholder with the same aspect ratio, so nothing shifts when the photo arrives.

Put the files in `public/photos/`. To switch a placeholder to the real photo, add
`src`, `alt`, `width` and `height` to the `ImageFrame` at the place listed below,
for example in `src/pages/index.astro`:

```astro
<ImageFrame
  ratio="1:1"
  filename="portrait.jpg"
  src="/photos/portrait.jpg"
  alt="Dimitri van Hees, ..."
  width={1200}
  height={1200}
/>
```

`ImageFrame` applies the base path itself, so the same `src` works on GitHub
Pages and on a root deploy. Write the alt text yourself: describe what is in the
photo, not what it is for.

| File           | What it should show                                                                                                | Where it is used                                                         | Aspect ratio | Minimum size   |
| -------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------ | -------------- |
| `portrait.jpg` | Head and shoulders, looking at the camera or slightly past it. Plain or dark background works best with the theme. | Home page, hero, above the profile block (`src/pages/index.astro`)       | 1:1          | 1200 × 1200 px |
| `speaking.jpg` | Me on stage or at a lectern, ideally with a slide visible. Landscape.                                              | Talks page, header (`src/pages/talks.astro`)                             | 16:9         | 1920 × 1080 px |
| `og-image.png` | Social sharing card: "vanhees.tech" and "APIs and AI", or a crop of the portrait. Not used on the page itself.     | `og:image` meta tag in `src/layouts/Base.astro` (not wired up yet, TODO) | 1.91:1       | 1200 × 630 px  |

Notes

- JPEG for photos, quality around 80. The build does not resize yet; if you
  supply large originals, I can add Astro's image pipeline so it generates
  responsive sizes and AVIF/WebP.
- Colour or black and white both work. The dark theme is near-black
  (`#0d0d0c`), so photos with a dark or neutral background sit best.
