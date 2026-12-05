import { describe, expect, it } from 'vitest';
import { buildSitemapXml } from './sitemap';

describe('buildSitemapXml', () => {
  it('lists every url with its language alternates', () => {
    const xml = buildSitemapXml([
      {
        url: 'https://x.test/',
        alternates: [
          { language: 'en', url: 'https://x.test/' },
          { language: 'nl', url: 'https://x.test/nl/' },
        ],
      },
      { url: 'https://x.test/blog/a/' },
    ]);
    expect(xml).toContain('<loc>https://x.test/</loc>');
    expect(xml).toContain('<xhtml:link rel="alternate" hreflang="nl" href="https://x.test/nl/"/>');
    expect(xml).toContain('<loc>https://x.test/blog/a/</loc>');
    expect(xml.match(/<url>/g)).toHaveLength(2);
  });

  it('escapes XML in urls', () => {
    expect(buildSitemapXml([{ url: 'https://x.test/?a=1&b=2' }])).toContain('a=1&amp;b=2');
  });
});
