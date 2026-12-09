import path from 'node:path';
import { defineConfig, transformWithOxc, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const srcDir = path.resolve(import.meta.dirname, 'src') + path.sep;

// Create React App let .js files contain JSX, and most of src/ relies on it.
// Vite picks the parser from the file extension, so parse src/**/*.js as JSX
// before the other plugins see them.
const jsxInJs = (): Plugin => ({
  name: '01cloud:jsx-in-js',
  enforce: 'pre',
  async transform(code, id) {
    const file = id.split('?')[0];
    if (!file.startsWith(srcDir) || !file.endsWith('.js')) {
      return null;
    }
    return transformWithOxc(code, file, {
      lang: 'jsx',
      jsx: { runtime: 'automatic' },
    });
  },
});

export default defineConfig({
  plugins: [jsxInJs(), react()],
  define: {
    // webpack 4 (CRA) provided Node's `global`; some dependencies still use it
    // (e.g. @use-it/event-listener via react-clear-cache).
    global: 'globalThis',
  },
  optimizeDeps: {
    rolldownOptions: {
      // The dependency scanner also reads src/ files; let it parse JSX in .js.
      moduleTypes: { '.js': 'jsx' },
    },
  },
  server: {
    port: 3000,
  },
  preview: {
    port: 3000,
  },
  build: {
    // The Dockerfile and nginx image copy the bundle from build/.
    outDir: 'build',
    sourcemap: false,
  },
});
