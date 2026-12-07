import {defineConfig} from 'vite';
import {fileURLToPath} from 'node:url';

export default defineConfig({
  base: './',
  build: {
    rolldownOptions: {
      input: fileURLToPath(new URL('./react.html', import.meta.url))
    }
  }
});
