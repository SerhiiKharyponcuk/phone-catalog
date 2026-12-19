import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: ['index.html', 'lesson.html', 'guide.html'],
    },
  },
});
