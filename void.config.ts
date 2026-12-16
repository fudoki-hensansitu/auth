import { defineConfig } from 'void/config';

export default defineConfig({
  worker: {
    compatibility_date: '2026-11-09',
  },
  cloudflare: {
    name: 'platform',
    routes: [{ pattern: 'platform.fudoki.dev', custom_domain: true }],
    workers_dev: false,
    preview_urls: true,
  },
});
