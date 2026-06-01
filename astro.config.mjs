import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://arossoneri99.github.io',
  base: '/muathAlyahya-portfolio',
  vite: {
    plugins: [tailwindcss()],
  },
});