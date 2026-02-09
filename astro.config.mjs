import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import glsl from 'vite-plugin-glsl';

export default defineConfig({
  // TODO: Uncomment and replace with your GitHub username before deployment
  // site: 'https://<USERNAME>.github.io',
  output: 'static',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss(), glsl()],
  },
});
