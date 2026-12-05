/** Joins a base path ("/" or "/repo" or "/repo/") with a site path ("/talks"). */
export function joinBase(base: string, path: string): string {
  const trimmedBase = base.replace(/\/+$/, '');
  const trimmedPath = path.replace(/^\/+/, '');
  return `${trimmedBase}/${trimmedPath}`;
}

/** Internal link that respects the configured base path. Always use this for internal hrefs. */
export function href(path: string): string {
  return joinBase(import.meta.env.BASE_URL, path);
}

/**
 * Absolute URL for a site path, or undefined when SITE_URL is not configured.
 * Callers omit the field instead of emitting a relative or placeholder value.
 */
export function absoluteUrl(
  path: string,
  site: string | URL | undefined = import.meta.env.SITE,
): string | undefined {
  if (!site) return undefined;
  // href() is root-relative and already contains the base path, so resolve it
  // against the origin of SITE_URL.
  return new URL(href(path), site).toString();
}

/** Absolute when possible, root-relative otherwise. For text outputs such as llms.txt. */
export function bestUrl(path: string): string {
  return absoluteUrl(path) ?? href(path);
}
