import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const isProd = process.env.NODE_ENV === 'production';

export default defineConfig({
  output: 'static',
  outDir: './wp-plugin/dist',
  build: {
    format: 'directory',
    assets: 'assets',
    assetsPrefix: isProd ? '/wp-content/plugins/ifmsa-custom-pages/dist' : undefined,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
