// @ts-check
import { existsSync } from 'node:fs';
import { defineConfig } from 'astro/config';

// Astro does not load .env into process.env for the config itself. Variables
// already set (CI, inline) win: loadEnvFile does not override them.
if (existsSync('.env')) process.loadEnvFile('.env');

// SITE_URL and BASE_PATH come from the environment so the same build works on
// GitHub Pages (project site under /<repo>/) and on S3 + CloudFront (root).
// SITE_URL defaults to the production domain; override it for previews elsewhere.
const site = process.env.SITE_URL || 'https://vanhees.tech';
const base = process.env.BASE_PATH || '/';
const basePrefix = base.replace(/\/$/, '');

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Local by default; `pnpm dev:lan` also listens on the LAN, reachable as http://gru:3500.
  server: { port: 3500, host: '127.0.0.1', allowedHosts: ['gru'] },
  devToolbar: { enabled: false },
  // /writing was the list of articles before the blog replaced it.
  // Code colours come from tokens.css through Shiki's CSS variables.
  markdown: { shikiConfig: { theme: 'css-variables' } },
  // /talks became the talk highlights on the home page; all slides live on GitHub.
  redirects: {
    '/writing': `${basePrefix}/blog/`,
    '/talks': `${basePrefix}/#talks`,
    '/nl/talks': `${basePrefix}/nl/#talks`,
  },
});
