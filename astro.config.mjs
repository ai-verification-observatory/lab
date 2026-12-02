import { defineConfig } from 'astro/config';

// Static output: every page is built from the snapshot in src/data and needs no server.
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
