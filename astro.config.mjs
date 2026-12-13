import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// The slide page behind `npm run ppt` only exists while the deck is being built, never on the website.
const slides = {
  name: 'ppt-slides',
  hooks: { 'astro:config:setup': ({ injectRoute }) => injectRoute({ pattern: '/slides', entrypoint: './ppt/slides.astro' }) },
};

export default defineConfig({
  integrations: process.env.PPT ? [slides] : [],
  output: 'static',
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
