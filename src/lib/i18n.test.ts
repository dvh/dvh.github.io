import { describe, expect, it } from 'vitest';
import { localizedPath, parseLocalizedPath } from './i18n';

describe('localizedPath', () => {
  it('keeps English at the root and puts Dutch under /nl/', () => {
    expect(localizedPath('/work/', 'en')).toBe('/work/');
    expect(localizedPath('/work/', 'nl')).toBe('/nl/work/');
    expect(localizedPath('/', 'nl')).toBe('/nl/');
  });
});

describe('parseLocalizedPath', () => {
  it('splits the language prefix off', () => {
    expect(parseLocalizedPath('/nl/blog/a-post/')).toEqual({
      language: 'nl',
      path: '/blog/a-post/',
    });
    expect(parseLocalizedPath('/nl')).toEqual({ language: 'nl', path: '/' });
    expect(parseLocalizedPath('/talks/')).toEqual({ language: 'en', path: '/talks/' });
  });

  it('does not mistake other two-letter segments for a language', () => {
    expect(parseLocalizedPath('/en/')).toEqual({ language: 'en', path: '/en/' });
    expect(parseLocalizedPath('/de/x')).toEqual({ language: 'en', path: '/de/x' });
  });
});
