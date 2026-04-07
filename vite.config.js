import { defineConfig } from 'vite';
import { resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

// GitHub Pages — «project site»: https://<user>.github.io/<repo>/
// Має збігатися з назвою репозиторія: repo `riel-ai` → base `/riel-ai/`
// Для кореневого сайту username.github.io задайте: const GH_PAGES_BASE = '/';
const GH_PAGES_BASE = '/riel-ai/';

export default defineConfig(({ command }) => ({
  root: __dirname,
  publicDir: 'public',
  base: command === 'build' ? GH_PAGES_BASE : '/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        project: resolve(__dirname, 'project.html'),
        infrastructure: resolve(__dirname, 'infrastructure.html'),
        buyers: resolve(__dirname, 'buyers.html'),
        contacts: resolve(__dirname, 'contacts.html'),
        familyStyle: resolve(__dirname, 'family-style.html'),
      },
    },
  },
}));
