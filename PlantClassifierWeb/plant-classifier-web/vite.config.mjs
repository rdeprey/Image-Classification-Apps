import { defineConfig } from 'vite';

export default defineConfig({
  // This app still uses React 16.9, which predates react/jsx-runtime.
  oxc: { jsx: { runtime: 'classic' } },
  optimizeDeps: { rolldownOptions: { transform: { jsx: 'react' } } },
  build: {
    // Keep the output directory used by Firebase Hosting.
    outDir: 'build',
  },
  test: {
    environment: 'jsdom',
  },
});
