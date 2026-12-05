import { describe, expect, it } from 'vitest';
import { profile } from './data';
import { buildProfileYamlHtml } from './profile-yaml';

describe('buildProfileYamlHtml', () => {
  it('produces one line per YAML line, in valid YAML shape once tags are stripped', () => {
    const html = buildProfileYamlHtml(profile);
    const text = html.replace(/<[^>]+>/g, '');
    expect(text).toContain('  location: Nijmegen, NL');
    expect(text).not.toContain('roles:');
    expect(text).toContain('company: vanhees.tech');
    expect(text).toContain('  name: Dimitri van Hees');
    expect(text).toContain('focus: [ai, apis]');
    expect(text).not.toContain('now:');
    expect(text).not.toMatch(/\n\s*\n/);
    expect(html.match(/class="yaml-line"/g)?.length).toBe(text.trimEnd().split('\n').length);
  });

  it('escapes HTML in values', () => {
    const html = buildProfileYamlHtml({ ...profile, name: '<b>x</b>' });
    expect(html).toContain('&lt;b&gt;x&lt;/b&gt;');
  });
});
