import { defineConfig } from 'astro/config';

// Il deploy su GitHub Pages imposta SITE_URL e BASE_PATH (vedi .github/workflows/deploy.yml).
// In locale i valori predefiniti funzionano senza configurazione.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
