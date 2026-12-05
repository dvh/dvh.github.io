import type { Reference } from './schemas';

/**
 * Names of the ventures that still run or are being built, in the order of
 * references.json. What "Founder" in the roles points to.
 */
export function listCurrentVentures(references: readonly Reference[]): string[] {
  return references
    .filter((reference) => reference.group === 'ventures' && reference.status !== 'discontinued')
    .map((reference) => reference.title);
}
