import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const games = ['colors', 'animals', 'shapes', 'drawing'];

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        ...Object.fromEntries(
          games.map((game) => [game, resolve(__dirname, `src/games/${game}/index.html`)])
        )
      }
    }
  }
});
