import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts', 'src/middleware.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  clean: true,
  sourcemap: true,
  external: [
    'astro',
    '@astrojs/starlight',
    'astro:middleware',
    'virtual:starlight-i18n-one-directory-config'
  ],
  treeshake: true,
  minify: false
});
