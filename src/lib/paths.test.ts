import { describe, expect, it } from 'vitest';
import { absoluteUrl, joinBase } from './paths';

describe('joinBase', () => {
  it('joins root and project bases without double slashes', () => {
    expect(joinBase('/', '/talks/')).toBe('/talks/');
    expect(joinBase('/', '/')).toBe('/');
    expect(joinBase('/website', '/talks/')).toBe('/website/talks/');
    expect(joinBase('/website/', 'api/talks.json')).toBe('/website/api/talks.json');
  });
});

describe('absoluteUrl', () => {
  it('is undefined without a site, so callers omit the field', () => {
    expect(absoluteUrl('/talks/', undefined)).toBeUndefined();
  });

  it('resolves against the site origin', () => {
    expect(absoluteUrl('/talks/', 'https://example.org')).toBe('https://example.org/talks/');
  });
});
