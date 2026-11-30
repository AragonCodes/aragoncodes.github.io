import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

const root = import.meta.dirname

// Two static entry pages: English at "/", German at "/de/".
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        en: resolve(root, 'index.html'),
        de: resolve(root, 'de/index.html'),
      },
    },
  },
})
