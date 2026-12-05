import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const css = readFileSync(fileURLToPath(new URL('./tokens.css', import.meta.url)), 'utf8');

function extractColors(block: string): Map<string, string> {
  const colors = new Map<string, string>();
  for (const match of block.matchAll(/--(color-[a-z-]+):\s*(#[0-9a-f]{6})\s*;/gi)) {
    const [, name, value] = match;
    if (name && value) colors.set(name, value);
  }
  return colors;
}

function relativeLuminance(hex: string): number {
  const channels = [1, 3, 5].map((offset) => parseInt(hex.slice(offset, offset + 2), 16) / 255);
  const [red, green, blue] = channels.map((channel) =>
    channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * (red ?? 0) + 0.7152 * (green ?? 0) + 0.0722 * (blue ?? 0);
}

function contrastRatio(foreground: string, background: string): number {
  const lighter = Math.max(relativeLuminance(foreground), relativeLuminance(background));
  const darker = Math.min(relativeLuminance(foreground), relativeLuminance(background));
  return (lighter + 0.05) / (darker + 0.05);
}

// The site is dark only. Should a light block come back, its palette is checked too.
const LIGHT_MEDIA = '@media (prefers-color-scheme: light)';
const lightStart = css.indexOf(LIGHT_MEDIA);
const hasLightTheme = lightStart !== -1;
const darkBlock = hasLightTheme ? css.slice(0, lightStart) : css;
const dark = extractColors(darkBlock);
const themes: [string, Map<string, string>][] = [['dark', dark]];
if (hasLightTheme) {
  themes.push(['light', new Map([...dark, ...extractColors(css.slice(lightStart))])]);
}

const TEXT_MINIMUM = 4.5;
const NON_TEXT_MINIMUM = 3;

// [foreground, background, minimum]
const PAIRS: readonly (readonly [string, string, number])[] = [
  ['color-text', 'color-bg', TEXT_MINIMUM],
  ['color-text', 'color-surface', TEXT_MINIMUM],
  ['color-text-muted', 'color-bg', TEXT_MINIMUM],
  ['color-text-muted', 'color-surface', TEXT_MINIMUM],
  ['color-primary', 'color-bg', TEXT_MINIMUM],
  ['color-primary', 'color-surface', TEXT_MINIMUM],
  ['color-primary-contrast', 'color-primary', TEXT_MINIMUM],
  ['color-accent', 'color-bg', TEXT_MINIMUM],
  ['color-accent', 'color-surface', TEXT_MINIMUM],
  ['color-success', 'color-bg', TEXT_MINIMUM],
  ['color-warning', 'color-bg', TEXT_MINIMUM],
  ['color-warning', 'color-surface', TEXT_MINIMUM],
  ['color-danger', 'color-bg', TEXT_MINIMUM],
  ['color-info', 'color-bg', TEXT_MINIMUM],
  ['color-code-text', 'color-code-bg', TEXT_MINIMUM],
  ['color-code-key', 'color-code-bg', TEXT_MINIMUM],
  ['color-code-punctuation', 'color-code-bg', TEXT_MINIMUM],
  ['color-code-success', 'color-code-bg', TEXT_MINIMUM],
  ['color-focus', 'color-bg', NON_TEXT_MINIMUM],
  ['color-focus', 'color-surface', NON_TEXT_MINIMUM],
];

describe.each(themes)('%s theme contrast (WCAG 2.2 AA)', (_themeName, colors) => {
  it.each(PAIRS)('%s on %s', (foreground, background, minimum) => {
    const foregroundValue = colors.get(foreground);
    const backgroundValue = colors.get(background);
    expect(foregroundValue, `missing --${foreground}`).toBeDefined();
    expect(backgroundValue, `missing --${background}`).toBeDefined();
    const ratio = contrastRatio(foregroundValue ?? '', backgroundValue ?? '');
    expect(ratio, `${foreground} on ${background}: ${ratio.toFixed(2)}`).toBeGreaterThanOrEqual(
      minimum,
    );
  });
});
