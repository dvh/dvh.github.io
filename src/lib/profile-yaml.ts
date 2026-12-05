import type { Profile } from './schemas';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const token = (kind: 'key' | 'string' | 'punctuation' | 'comment', text: string): string =>
  `<span class="token-${kind}">${escapeHtml(text)}</span>`;

const pair = (indent: number, key: string, value?: string): string =>
  `${'  '.repeat(indent)}${token('key', key)}${token('punctuation', ':')}${value ? ` ${token('string', value)}` : ''}`;

/**
 * The profile as highlighted YAML, as one HTML string for a <pre>. Roles and
 * ventures stay out: the hero already names them, and the panel would outgrow
 * the text next to it. Built as a
 * string because template formatting would otherwise add whitespace inside <pre>.
 * Each line is a span carrying its index in --line, for a staggered reveal. The
 * newline sits between the spans, so a cursor after a line stays on that line.
 */
export function buildProfileYamlHtml(profile: Profile): string {
  return [
    token('comment', `# ${profile.company.name}`),
    pair(0, 'company', profile.company.name),
    pair(0, 'type', 'sole proprietorship'),
    pair(0, 'person'),
    pair(1, 'name', profile.name),
    pair(1, 'location', `${profile.location.city}, ${profile.location.countryCode}`),
    pair(1, 'experience'),
    pair(2, 'apis', `${profile.experience.apisYears} years`),
    pair(2, 'governmentApis', `${profile.experience.governmentApisYears} years`),
    pair(0, 'focus', '[ai, apis]'),
  ]
    .map((line, index) => `<span class="yaml-line" style="--line: ${index}">${line}</span>`)
    .join('\n');
}
