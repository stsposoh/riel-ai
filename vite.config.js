import { defineConfig } from 'vite';
import { resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  root: __dirname,
  publicDir: 'public',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        project: resolve(__dirname, 'project.html'),
        infrastructure: resolve(__dirname, 'infrastructure.html'),
        buyers: resolve(__dirname, 'buyers.html'),
        contacts: resolve(__dirname, 'contacts.html'),
      },
    },
  },
});
