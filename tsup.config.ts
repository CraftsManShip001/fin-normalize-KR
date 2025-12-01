import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom'],
  banner: {
    js: '/* fin-normalize-kr - Korean Financial Data Normalization Library */',
  },
  outExtension({ format }) {
    return {
      js: format === 'cjs' ? '.cjs' : '.esm.js',
    };
  },
});