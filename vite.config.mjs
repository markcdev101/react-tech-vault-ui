import { defineConfig, transformWithOxc } from 'vite';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/react-tech-vault-ui/' : '/',
  server: { port: 3000 },
  build: { outDir: 'build' },
  // The existing React components use JSX in .js files.
  plugins: [{
    name: 'source-jsx',
    enforce: 'pre',
    transform(code, id) {
      if (id.includes('/src/') && id.endsWith('.js')) {
        return transformWithOxc(code, id, { lang: 'jsx', jsx: { runtime: 'automatic' } });
      }
    },
  }],
  optimizeDeps: { rolldownOptions: { moduleTypes: { '.js': 'jsx' } } },
  test: { environment: 'jsdom', setupFiles: ['./src/setupTests.js'] },
}));
