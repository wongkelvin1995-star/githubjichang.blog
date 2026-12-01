import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://githubjichang.blog',
  trailingSlash: 'always',
  output: 'static',
  build: { format: 'directory' },
  server: { port: 4327, host: true },
  preview: { port: 4327, host: true }
});
