import { defineConfig } from 'astro/config';

// Netlify already publishes the "build" folder for this project, so keep that name.
export default defineConfig({
  site: 'https://tdforestry.netlify.app',
  outDir: './build',
  devToolbar: { enabled: false },
});
